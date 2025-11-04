import { JSDOM } from "jsdom";
import { openAIService } from "./openai-service";

export interface PublicationHeadquarters {
  location: string | null;
  confidence: 'high' | 'medium' | 'low';
}

export class AboutScraperService {
  private static readonly ABOUT_URL_PATTERNS = [
    '/about',
    '/about-us',
    '/about-us/',
    '/company',
    '/company/about',
    '/who-we-are',
    '/our-story',
    '/contact',
    '/contact-us',
    '/masthead',
    '/newsroom',
    '/company/contact'
  ];

  async getPublicationHeadquarters(articleUrl: string): Promise<PublicationHeadquarters> {
    try {
      const baseUrl = this.getBaseUrl(articleUrl);
      const aboutPageContent = await this.findAndScrapeAboutPage(baseUrl);
      
      if (!aboutPageContent) {
        return { location: null, confidence: 'low' };
      }

      const extractedLocation = await this.extractLocationWithAI(aboutPageContent);
      return extractedLocation;
    } catch (error) {
      console.error('About page scraping error:', error);
      return { location: null, confidence: 'low' };
    }
  }

  private getBaseUrl(url: string): string {
    const urlObj = new URL(url);
    return `${urlObj.protocol}//${urlObj.hostname}`;
  }

  private async findAndScrapeAboutPage(baseUrl: string): Promise<string | null> {
    for (const pattern of AboutScraperService.ABOUT_URL_PATTERNS) {
      try {
        const aboutUrl = `${baseUrl}${pattern}`;
        const content = await this.scrapeAboutPage(aboutUrl);
        
        if (content && content.length > 200) {
          return content;
        }
      } catch (error) {
        continue;
      }
    }
    
    return null;
  }

  private async scrapeAboutPage(url: string): Promise<string | null> {
    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        },
        signal: AbortSignal.timeout(5000)
      });

      if (!response.ok) {
        return null;
      }

      const html = await response.text();
      const dom = new JSDOM(html);
      const document = dom.window.document;

      const contentSelectors = [
        'main',
        'article',
        '.about-content',
        '.company-info',
        '.contact-info',
        '[class*="about"]',
        '[class*="contact"]',
        'section',
        '.content'
      ];

      let content = '';
      for (const selector of contentSelectors) {
        const elements = document.querySelectorAll(selector);
        if (elements.length > 0) {
          content = Array.from(elements)
            .map(el => (el as HTMLElement).textContent?.trim())
            .filter(text => text && text.length > 50)
            .join(' ')
            .slice(0, 3000);
          
          if (content.length > 200) {
            break;
          }
        }
      }

      if (!content || content.length < 200) {
        const paragraphs = Array.from(document.querySelectorAll('p'))
          .map(el => (el as HTMLElement).textContent?.trim())
          .filter(text => text && text.length > 30)
          .join(' ')
          .slice(0, 3000);
        
        if (paragraphs.length > content.length) {
          content = paragraphs;
        }
      }

      return content.length > 200 ? content : null;
    } catch (error) {
      return null;
    }
  }

  private async extractLocationWithAI(content: string): Promise<PublicationHeadquarters> {
    try {
      const prompt = `You are analyzing an "About Us" or company information page to extract the publication's headquarters location.

Content from the About page:
${content}

Task: Extract the specific headquarters or main office location of this publication/company.

Return ONLY a JSON object with this exact structure:
{
  "location": "City, State/Country" or null if not found,
  "confidence": "high" | "medium" | "low"
}

Guidelines:
- Look for phrases like "headquartered in", "based in", "located in", "main office", "corporate headquarters"
- Prefer complete addresses with city and state/country (e.g., "New York, NY" or "London, United Kingdom")
- If only a country is mentioned, use that (e.g., "United States")
- Set confidence to "high" if explicitly stated, "medium" if inferred from context, "low" if very uncertain
- Return null for location if no clear headquarters information is found
- Do NOT include street addresses, only city/state/country

Examples of good responses:
{"location": "San Francisco, CA", "confidence": "high"}
{"location": "United Kingdom", "confidence": "medium"}
{"location": null, "confidence": "low"}`;

      const response = await openAIService.chatCompletion(prompt, {
        temperature: 0.3,
        responseFormat: 'json'
      });

      const parsed = JSON.parse(response || "{}");
      
      return {
        location: parsed.location || null,
        confidence: parsed.confidence || 'low'
      };
    } catch (error) {
      console.error('AI extraction error:', error);
      return { location: null, confidence: 'low' };
    }
  }
}

export const aboutScraperService = new AboutScraperService();
