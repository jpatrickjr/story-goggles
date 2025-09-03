import type { AnalysisResult } from "@shared/schema";
import { randomUUID } from "crypto";
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { usageCounters, suggestions } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Usage counters
  getCounter(toolType: 'article' | 'social' | 'trending'): Promise<number>;
  incrementCounter(toolType: 'article' | 'social' | 'trending'): Promise<number>;
  
  // Analysis results
  saveAnalysisResult(result: Omit<AnalysisResult, 'id'>): Promise<AnalysisResult>;
  getAnalysisResult(id: string): Promise<AnalysisResult | undefined>;
  
  // Suggestions
  saveSuggestion(suggestion: { name?: string; email: string; idea: string }): Promise<{ id: string; submittedAt: Date }>;
  getAllSuggestions(): Promise<Array<{ id: string; name?: string; email: string; idea: string; submittedAt: Date }>>;
}

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);

export class MemStorage implements IStorage {
  private analysisResults: Map<string, AnalysisResult>;

  constructor() {
    this.analysisResults = new Map();
    this.initializeCounters();
  }

  private async initializeCounters() {
    try {
      // Ensure counters exist in database
      const existingCounters = await db.select().from(usageCounters);
      
      const articleExists = existingCounters.find(c => c.toolType === 'article');
      const socialExists = existingCounters.find(c => c.toolType === 'social');
      const trendingExists = existingCounters.find(c => c.toolType === 'trending');
      
      if (!articleExists) {
        await db.insert(usageCounters).values({ toolType: 'article', count: 0 });
      }
      if (!socialExists) {
        await db.insert(usageCounters).values({ toolType: 'social', count: 0 });
      }
      if (!trendingExists) {
        await db.insert(usageCounters).values({ toolType: 'trending', count: 0 });
      }
    } catch (error) {
      console.log('Database not available, using in-memory storage');
    }
  }

  async getCounter(toolType: 'article' | 'social' | 'trending'): Promise<number> {
    try {
      const result = await db.select().from(usageCounters).where(eq(usageCounters.toolType, toolType));
      return result[0]?.count || 0;
    } catch (error) {
      console.log('Database not available for counter lookup');
      return 0;
    }
  }

  async incrementCounter(toolType: 'article' | 'social' | 'trending'): Promise<number> {
    try {
      // Get current count from database
      const current = await this.getCounter(toolType);
      const updated = current + 1;
      
      // Update counter in database
      await db.update(usageCounters)
        .set({ count: updated, lastUpdated: new Date() })
        .where(eq(usageCounters.toolType, toolType));
      
      return updated;
    } catch (error) {
      console.log('Database not available for counter increment');
      return 1; // Fallback to 1
    }
  }

  async saveAnalysisResult(result: Omit<AnalysisResult, 'id'>): Promise<AnalysisResult> {
    const id = randomUUID();
    const fullResult: AnalysisResult = { ...result, id };
    this.analysisResults.set(id, fullResult);
    return fullResult;
  }

  async getAnalysisResult(id: string): Promise<AnalysisResult | undefined> {
    return this.analysisResults.get(id);
  }

  async saveSuggestion(suggestion: { name?: string; email: string; idea: string }): Promise<{ id: string; submittedAt: Date }> {
    try {
      const submittedAt = new Date();
      const result = await db.insert(suggestions).values({
        name: suggestion.name || null,
        email: suggestion.email,
        idea: suggestion.idea,
        submittedAt
      }).returning({ id: suggestions.id });
      
      return { id: result[0].id, submittedAt };
    } catch (error) {
      console.log('Database not available for suggestion save, using fallback');
      const id = randomUUID();
      const submittedAt = new Date();
      return { id, submittedAt };
    }
  }

  async getAllSuggestions(): Promise<Array<{ id: string; name?: string; email: string; idea: string; submittedAt: Date }>> {
    try {
      const result = await db.select().from(suggestions).orderBy(suggestions.submittedAt);
      return result.map(row => ({
        id: row.id,
        name: row.name || undefined,
        email: row.email,
        idea: row.idea,
        submittedAt: row.submittedAt!
      })).reverse(); // Most recent first
    } catch (error) {
      console.log('Database not available for suggestions lookup');
      return [];
    }
  }
}

export const storage = new MemStorage();
