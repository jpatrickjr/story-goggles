import type { AnalysisResult, KeywordMatch } from "@shared/schema";
import { openAIService } from "./openai-service";
import { scraperService } from "./scraper-service";
import { storage } from "../storage";

export class AnalysisService {
  async analyzeArticle(url: string, keywords: string[]): Promise<AnalysisResult> {
    // Scrape the article
    const article = await scraperService.scrapeArticle(url);
    
    // Analyze keywords
    const keywordMatches = await openAIService.analyzeKeywordRelevance(article.content, keywords);
    
    // Generate summary
    const summary = await openAIService.summarizeText(article.content, 100);
    
    // Identify breakout boxes
    const breakoutBoxes = await openAIService.identifyBreakoutBoxes(article.content, keywordMatches);
    
    // Increment counter
    await storage.incrementCounter('article');
    
    // Create result
    const result: Omit<AnalysisResult, 'id'> = {
      type: 'article',
      sourceUrl: url,
      metadata: {
        source: article.source,
        headline: article.headline,
        date: article.date || undefined,
      },
      summary,
      keywordMatches,
      breakoutBoxes,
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

    if (url) {
      // Scrape social post from URL
      const socialPost = await scraperService.scrapeSocialPost(url);
      content = socialPost.content;
      platform = socialPost.platform;
      date = socialPost.date;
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
      
      // Create result for image analysis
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
    
    // Create result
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
    };
    
    // Save and return result
    return await storage.saveAnalysisResult(result);
  }

  async getUsageCounters(): Promise<{ article: number; social: number }> {
    const articleCount = await storage.getCounter('article');
    const socialCount = await storage.getCounter('social');
    
    return {
      article: articleCount,
      social: socialCount
    };
  }
}

export const analysisService = new AnalysisService();
