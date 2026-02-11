import { JSDOM } from "jsdom";
import { PublisherClassifier } from "./publisher-classifier";

export interface ScrapedArticle {
  headline: string;
  content: string;
  source: string;
  date: string | null;
  url: string;
  titleValidation?: {
    h1Text: string | null;
    titleText: string | null;
    ogTitle: string | null;
    twitterTitle: string | null;
  };
  publisherScope?: 'city' | 'state' | 'regional' | 'national' | 'international';
  publisherLocation?: string;
}

export interface ScrapedSocialPost {
  content: string;
  platform: string;
  date: string | null;
  url: string;
  previewImage: string | null; // Open Graph or Twitter Card image URL
  ogDescription: string | null; // Open Graph description for additional context
}

export class ScraperService {
  async scrapeArticle(url: string): Promise<ScrapedArticle> {
    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const html = await response.text();
      const dom = new JSDOM(html);
      const document = dom.window.document;

      // Extract headline from multiple sources for validation
      const h1Text = document.querySelector('h1')?.textContent?.trim() || null;
      const titleText = document.querySelector('title')?.textContent?.trim() || null;
      const ogTitle = document.querySelector('[property="og:title"]')?.getAttribute('content')?.trim() || null;
      const twitterTitle = document.querySelector('meta[name="twitter:title"]')?.getAttribute('content')?.trim() || null;
      
      // Choose best headline (priority: og:title > h1 > twitter:title > title tag)
      const headline = ogTitle || h1Text || twitterTitle || titleText || 'Headline not found';

      // Extract content from article body, paragraphs, and key sections
      const contentSelectors = [
        'article p',
        '.article-content p',
        '.entry-content p',
        '.post-content p',
        '[data-module="ArticleBody"] p',
        'main p',
        '.story-body p',
        'p'
      ];

      let content = '';
      for (const selector of contentSelectors) {
        const elements = document.querySelectorAll(selector);
        if (elements.length > 0) {
          content = Array.from(elements)
            .map(el => (el as HTMLElement).textContent?.trim())
            .filter(text => text && text.length > 30)
            .join(' ')
            .slice(0, 5000); // Limit content length
          break;
        }
      }

      // Also check H1 and H2 tags for keyword analysis
      const h1Elements = Array.from(document.querySelectorAll('h1')).map(el => (el as HTMLElement).textContent);
      const h2Elements = Array.from(document.querySelectorAll('h2')).map(el => (el as HTMLElement).textContent);
      const headerContent = [...h1Elements, ...h2Elements].join(' ');
      
      content = `${headerContent} ${content}`.trim();

      // Extract source
      let source = new URL(url).hostname.replace('www.', '');
      const sourceSelectors = [
        '[property="og:site_name"]',
        '.source',
        '.publication-name',
        '.site-name'
      ];

      for (const selector of sourceSelectors) {
        const sourceElement = document.querySelector(selector);
        if (sourceElement) {
          source = sourceElement.textContent?.trim() || 
                   sourceElement.getAttribute('content') || 
                   source;
          break;
        }
      }

      // Extract date
      let date: string | null = null;
      const dateSelectors = [
        '[property="article:published_time"]',
        '[property="og:article:published_time"]',
        'meta[name="date"]',
        'time[datetime]',
        '.date',
        '.published',
        '.article-date'
      ];

      for (const selector of dateSelectors) {
        const dateElement = document.querySelector(selector);
        if (dateElement) {
          date = dateElement.getAttribute('content') || 
                 dateElement.getAttribute('datetime') || 
                 dateElement.textContent?.trim() || 
                 null;
          if (date) break;
        }
      }

      if (!content || content.length < 100) {
        throw new Error('Unable to extract meaningful content from the article');
      }

      // Classify publisher scope and location
      const publisherInfo = PublisherClassifier.classifyPublisher(new URL(url).hostname, this.capitalizeSource(source));

      return {
        headline: headline.trim(),
        content: content.trim(),
        source: this.capitalizeSource(source),
        date,
        url,
        // Additional validation data
        titleValidation: {
          h1Text,
          titleText,
          ogTitle,
          twitterTitle
        },
        publisherScope: publisherInfo?.scope,
        publisherLocation: publisherInfo?.location
      };

    } catch (error) {
      console.error('Article scraping error:', error);
      throw new Error(`Failed to scrape article: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async scrapeSocialPost(url: string): Promise<ScrapedSocialPost> {
    try {
      // Detect platform from URL
      const platform = this.detectPlatform(url);
      
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const html = await response.text();
      const dom = new JSDOM(html);
      const document = dom.window.document;

      let content = '';
      let date: string | null = null;
      
      // Extract preview image and description from Open Graph or Twitter Card meta tags
      const previewImage = this.extractPreviewImage(document);
      const ogDescription = this.extractOgDescription(document);

      // Platform-specific content extraction
      switch (platform) {
        case 'Twitter/X':
          content = this.extractTwitterContent(document);
          date = this.extractTwitterDate(document);
          break;
        case 'LinkedIn':
          content = this.extractLinkedInContent(document);
          date = this.extractLinkedInDate(document);
          break;
        case 'Facebook':
          content = this.extractFacebookContent(document);
          date = this.extractFacebookDate(document);
          break;
        default:
          // Generic extraction
          content = this.extractGenericSocialContent(document);
          date = this.extractGenericDate(document);
      }

      if (!content || content.trim().length === 0) {
        if (ogDescription) {
          content = ogDescription;
        } else {
          const pageTitle = document.querySelector('title')?.textContent?.trim();
          if (pageTitle) {
            content = pageTitle;
          } else {
            throw new Error('Unable to extract content from the social media post. Try using the screenshot upload option instead.');
          }
        }
      }

      return {
        content: content.trim(),
        platform,
        date,
        url,
        previewImage,
        ogDescription
      };

    } catch (error) {
      console.error('Social post scraping error:', error);
      throw new Error(`Failed to scrape social post: ${error instanceof Error ? error.message : 'Unknown error'}. Try using the screenshot upload option instead.`);
    }
  }

  private extractPreviewImage(document: Document): string | null {
    // Try Open Graph image first
    const ogImage = document.querySelector('[property="og:image"]')?.getAttribute('content');
    if (ogImage) return ogImage;
    
    // Try Twitter Card image
    const twitterImage = document.querySelector('meta[name="twitter:image"]')?.getAttribute('content');
    if (twitterImage) return twitterImage;
    
    // Try Twitter Card image:src
    const twitterImageSrc = document.querySelector('meta[name="twitter:image:src"]')?.getAttribute('content');
    if (twitterImageSrc) return twitterImageSrc;
    
    return null;
  }

  private extractOgDescription(document: Document): string | null {
    // Try Open Graph description first
    const ogDescription = document.querySelector('[property="og:description"]')?.getAttribute('content');
    if (ogDescription) return ogDescription;
    
    // Try Twitter Card description
    const twitterDescription = document.querySelector('meta[name="twitter:description"]')?.getAttribute('content');
    if (twitterDescription) return twitterDescription;
    
    // Try standard meta description
    const metaDescription = document.querySelector('meta[name="description"]')?.getAttribute('content');
    if (metaDescription) return metaDescription;
    
    return null;
  }

  private detectPlatform(url: string): string {
    const hostname = new URL(url).hostname.toLowerCase();
    
    if (hostname.includes('twitter.com') || hostname.includes('x.com')) {
      return 'Twitter/X';
    } else if (hostname.includes('linkedin.com')) {
      return 'LinkedIn';
    } else if (hostname.includes('facebook.com') || hostname.includes('fb.com')) {
      return 'Facebook';
    } else if (hostname.includes('instagram.com')) {
      return 'Instagram';
    }
    
    return 'Social Media';
  }

  private extractTwitterContent(document: Document): string {
    const selectors = [
      '[data-testid="tweetText"]',
      '.tweet-text',
      '[data-text-as-pseudo-element]',
      '.js-tweet-text'
    ];

    for (const selector of selectors) {
      const element = document.querySelector(selector);
      if (element?.textContent) {
        return element.textContent.trim();
      }
    }

    return '';
  }

  private extractTwitterDate(document: Document): string | null {
    const selectors = [
      'time[datetime]',
      '[data-testid="Time"]',
      '.tweet-timestamp'
    ];

    for (const selector of selectors) {
      const element = document.querySelector(selector);
      if (element) {
        return element.getAttribute('datetime') || element.textContent?.trim() || null;
      }
    }

    return null;
  }

  private extractLinkedInContent(document: Document): string {
    const selectors = [
      '.feed-shared-text',
      '[data-test-id="main-feed-activity-card"] .break-words',
      '.activity-content-text'
    ];

    for (const selector of selectors) {
      const element = document.querySelector(selector);
      if (element?.textContent) {
        return element.textContent.trim();
      }
    }

    return '';
  }

  private extractLinkedInDate(document: Document): string | null {
    const selectors = [
      'time',
      '.feed-shared-actor__sub-description',
      '[data-test-id="activity-timestamp"]'
    ];

    for (const selector of selectors) {
      const element = document.querySelector(selector);
      if (element) {
        return element.getAttribute('datetime') || element.textContent?.trim() || null;
      }
    }

    return null;
  }

  private extractFacebookContent(document: Document): string {
    const selectors = [
      '[data-ad-preview="message"]',
      '.userContent',
      '[data-testid="post_message"]'
    ];

    for (const selector of selectors) {
      const element = document.querySelector(selector);
      if (element?.textContent) {
        return element.textContent.trim();
      }
    }

    return '';
  }

  private extractFacebookDate(document: Document): string | null {
    const selectors = [
      'abbr[data-utime]',
      'time',
      '.timestamp'
    ];

    for (const selector of selectors) {
      const element = document.querySelector(selector);
      if (element) {
        return element.getAttribute('data-utime') || 
               element.getAttribute('datetime') || 
               element.textContent?.trim() || null;
      }
    }

    return null;
  }

  private extractGenericSocialContent(document: Document): string {
    // Fallback generic extraction
    const selectors = [
      'main p',
      '.content',
      '.post-content',
      '.message',
      'p'
    ];

    for (const selector of selectors) {
      const elements = document.querySelectorAll(selector);
      if (elements.length > 0) {
        const content = Array.from(elements)
          .map(el => (el as HTMLElement).textContent?.trim())
          .filter(text => text && text.length > 10)
          .join(' ');
        if (content) return content;
      }
    }

    return '';
  }

  private extractGenericDate(document: Document): string | null {
    const selectors = [
      'time[datetime]',
      'meta[property="article:published_time"]',
      '.date',
      '.timestamp'
    ];

    for (const selector of selectors) {
      const element = document.querySelector(selector);
      if (element) {
        return element.getAttribute('datetime') || 
               element.getAttribute('content') || 
               element.textContent?.trim() || null;
      }
    }

    return null;
  }

  private capitalizeSource(source: string): string {
    // Handle common news sources
    const sourceMap: Record<string, string> = {
      'reuters.com': 'Reuters',
      'cnn.com': 'CNN',
      'bbc.com': 'BBC',
      'nytimes.com': 'The New York Times',
      'wsj.com': 'The Wall Street Journal',
      'washingtonpost.com': 'The Washington Post',
      'theguardian.com': 'The Guardian',
      'bloomberg.com': 'Bloomberg',
      'apnews.com': 'Associated Press',
      'npr.org': 'NPR'
    };

    return sourceMap[source.toLowerCase()] || 
           source.split('.')[0].replace(/^\w/, c => c.toUpperCase());
  }
}

export const scraperService = new ScraperService();
