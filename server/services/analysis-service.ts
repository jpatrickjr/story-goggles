import type { AnalysisResult, KeywordMatch } from "@shared/schema";
import { openAIService } from "./openai-service";
import { scraperService } from "./scraper-service";
import { aboutScraperService } from "./about-scraper-service";
import { PublisherClassifier } from "./publisher-classifier";
import { storage } from "../storage";

// Helper functions for Special Breakout
function findMentions(term: string, text: string): { mentions: number; snippets: string[] } {
  if (!term || !text) return { mentions: 0, snippets: [] };
  
  // Escape special regex characters and replace spaces with flexible whitespace pattern
  const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
  const pattern = new RegExp(`\\b${escapedTerm}\\b`, 'gi');
  const mentions = (text.match(pattern) || []).length;
  
  // Split into sentences
  const sentences = text.split(/(?<=[\.\!\?])\s+/).filter(s => s.trim().length > 0);
  
  // Find sentences containing the term (reset regex lastIndex for filter)
  let matchingSentences = sentences.filter(sentence => {
    const testPattern = new RegExp(`\\b${escapedTerm}\\b`, 'gi');
    return testPattern.test(sentence);
  });
  
  // Limit to 6 snippets and truncate long ones
  const snippets = matchingSentences.slice(0, 6).map(sentence => {
    const trimmed = sentence.trim();
    return trimmed.length > 240 ? trimmed.substring(0, 240) + "…" : trimmed;
  });
  
  return { mentions, snippets };
}

function highlightTerm(term: string, text: string): string {
  if (!term || !text) return text;
  // Escape special regex characters and replace spaces with flexible whitespace pattern
  const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
  const pattern = new RegExp(`\\b(${escapedTerm})\\b`, 'gi');
  return text.replace(pattern, '<mark>$1</mark>');
}

export class AnalysisService {
  async analyzeArticle(
    url: string | undefined, 
    manualContent: { headline: string; source: string; date?: string; content: string } | undefined,
    keywords: string[], 
    specialEnabled?: boolean, 
    specialTerms?: string[]
  ): Promise<AnalysisResult> {
    let articleContent: string;
    let metadata: { 
      source: string; 
      headline: string; 
      date?: string;
      publisherScope?: 'city' | 'state' | 'regional' | 'national' | 'international';
      publisherLocation?: string;
    };
    let articlePreview: string | undefined;
    let titleValidation: any;
    
    if (url) {
      // URL-based analysis
      const article = await scraperService.scrapeArticle(url);
      articleContent = article.content;
      
      // Try to get headquarters from About page
      const headquartersInfo = await aboutScraperService.getPublicationHeadquarters(url);
      
      // Use About page location ONLY if:
      // 1. Location is non-null (AI found something)
      // 2. Confidence is HIGH (don't overwrite classifier data with medium/low guesses)
      // Otherwise, preserve the classifier's publisherLocation data
      const publisherLocation = (
        headquartersInfo.location !== null && 
        headquartersInfo.location !== undefined &&
        headquartersInfo.confidence === 'high'
      ) 
        ? headquartersInfo.location 
        : article.publisherLocation; // Fallback to classifier data (includes medium/low AI results)
      
      metadata = {
        source: article.source,
        headline: article.headline,
        date: article.date || undefined,
        publisherScope: article.publisherScope,
        publisherLocation: publisherLocation,
      };
      // Create preview from first 500 characters of content
      articlePreview = article.content.substring(0, 500).trim() + (article.content.length > 500 ? '...' : '');
      
      // Pass through title validation data
      titleValidation = article.titleValidation;
    } else if (manualContent) {
      // Manual content analysis
      articleContent = manualContent.content;
      
      // Try to classify publisher based on source name for manual input
      // This won't scrape About pages but will use known publisher database
      // Normalize source to clean domain format, handling annotations and punctuation
      let sourceDomain = manualContent.source.toLowerCase().trim();
      
      // Try to extract hostname from URL-like patterns
      const urlMatch = sourceDomain.match(/([a-z0-9-]+\.[a-z]{2,})/i);
      if (urlMatch) {
        // Found domain pattern like "wsj.com" in "WSJ.com (Dow Jones)"
        sourceDomain = urlMatch[1];
      } else if (!sourceDomain.includes('.')) {
        // No dot found - convert name to domain (e.g., "Reuters" → "reuters.com")
        // Clean: remove spaces and special chars, but preserve hyphens
        sourceDomain = sourceDomain
          .replace(/\s+/g, '')
          .replace(/[^a-z0-9-]/g, '') + '.com';
      }
      // If it has a dot but no match (edge case), leave it as-is for classifier
      
      const publisherInfo = PublisherClassifier.classifyPublisher(sourceDomain, manualContent.source);
      
      metadata = {
        source: manualContent.source,
        headline: manualContent.headline,
        date: manualContent.date || undefined,
        publisherScope: publisherInfo?.scope,
        publisherLocation: publisherInfo?.location,
      };
      // Don't include preview or validation for manual content since user already has it
      articlePreview = undefined;
      titleValidation = undefined;
    } else {
      throw new Error('Either URL or manual content must be provided');
    }
    
    // Analyze keywords
    const keywordMatches = await openAIService.analyzeKeywordRelevance(articleContent, keywords);
    
    // Generate summary
    const summary = await openAIService.summarizeText(articleContent, 100);
    
    // Identify breakout boxes
    const breakoutBoxes = await openAIService.identifyBreakoutBoxes(articleContent, keywordMatches);
    
    // Process Special Breakouts if enabled
    let specialBreakouts = undefined;
    if (specialEnabled && specialTerms && specialTerms.length > 0) {
      const breakouts = [];
      for (const term of specialTerms) {
        const trimmedTerm = term.trim();
        if (trimmedTerm) {
          const { mentions, snippets } = findMentions(trimmedTerm, articleContent);
          // Include ALL special terms, even those with 0 mentions, so users know they were checked
          const highlightedSnippets = mentions > 0 
            ? snippets.map(snippet => highlightTerm(trimmedTerm, snippet))
            : [];
          breakouts.push({
            term: trimmedTerm,
            mentions,
            snippets: highlightedSnippets,
          });
        }
      }
      if (breakouts.length > 0) {
        specialBreakouts = breakouts;
      }
    }
    
    // Increment counter
    await storage.incrementCounter('article');
    
    // Create result
    const result: Omit<AnalysisResult, 'id'> = {
      type: 'article',
      sourceUrl: url || undefined,
      metadata,
      summary,
      keywordMatches,
      breakoutBoxes,
      specialBreakouts,
      articlePreview,
      titleValidation,
    };
    
    // Save and return result
    return await storage.saveAnalysisResult(result);
  }

  async analyzeSocialPost(
    url: string | undefined,
    imageBase64: string | undefined,
    keywords: string[]
  ): Promise<AnalysisResult> {
    let content: string;
    let platform: string;
    let date: string | null = null;
    let sourceUrl: string | undefined = url;
    let previewImage: string | null = null;
    let ogDescription: string | null = null;

    if (url) {
      // Scrape social post from URL
      const socialPost = await scraperService.scrapeSocialPost(url);
      content = socialPost.content;
      platform = socialPost.platform;
      date = socialPost.date;
      
      // Use scraped preview image and description for URL-based posts
      previewImage = socialPost.previewImage;
      ogDescription = socialPost.ogDescription;
    } else if (imageBase64) {
      // Analyze image
      const imageAnalysis = await openAIService.analyzeImage(imageBase64, keywords);
      content = imageAnalysis.description;
      platform = 'Social Media (Screenshot)';
      
      // Use keyword matches from image analysis
      const keywordMatches = imageAnalysis.keywordMatches;
      
      // Generate 25-word summary
      const summary = await openAIService.summarizeText(content, 25);
      
      // Increment counter
      await storage.incrementCounter('social');
      
      // Create result for image analysis (use uploaded image as preview)
      const result: Omit<AnalysisResult, 'id'> = {
        type: 'social',
        sourceUrl,
        metadata: {
          platform,
          date: date || undefined,
        },
        summary,
        keywordMatches,
        breakoutBoxes: [], // No breakout boxes for social posts
        previewImage: `data:image/jpeg;base64,${imageBase64}`, // Store uploaded image as preview
      };
      
      return await storage.saveAnalysisResult(result);
    } else {
      throw new Error('Either URL or image is required');
    }

    // Analyze keywords for URL-based posts
    const keywordMatches = await openAIService.analyzeKeywordRelevance(content, keywords);
    
    // Generate 25-word summary
    const summary = await openAIService.summarizeText(content, 25);
    
    // Increment counter
    await storage.incrementCounter('social');
    
    // Create result for URL-based posts
    const result: Omit<AnalysisResult, 'id'> = {
      type: 'social',
      sourceUrl,
      metadata: {
        platform,
        date: date || undefined,
        ogDescription: ogDescription || undefined,
      },
      summary,
      keywordMatches,
      breakoutBoxes: [], // No breakout boxes for social posts
      previewImage: previewImage || undefined, // Use scraped preview image
    };
    
    // Save and return result
    return await storage.saveAnalysisResult(result);
  }

  async getUsageCounters(): Promise<{ article: number; social: number; trending: number }> {
    const articleCount = await storage.getCounter('article');
    const socialCount = await storage.getCounter('social');
    const trendingCount = await storage.getCounter('trending');
    
    return {
      article: articleCount,
      social: socialCount,
      trending: trendingCount
    };
  }

  async incrementTrendingCounter() {
    await storage.incrementCounter('trending');
  }
}

export const analysisService = new AnalysisService();
