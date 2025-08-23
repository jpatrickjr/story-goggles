import type { AnalysisResult } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Usage counters
  getCounter(toolType: 'article' | 'social'): Promise<number>;
  incrementCounter(toolType: 'article' | 'social'): Promise<number>;
  
  // Analysis results
  saveAnalysisResult(result: Omit<AnalysisResult, 'id'>): Promise<AnalysisResult>;
  getAnalysisResult(id: string): Promise<AnalysisResult | undefined>;
}

export class MemStorage implements IStorage {
  private counters: Map<string, number>;
  private analysisResults: Map<string, AnalysisResult>;

  constructor() {
    this.counters = new Map();
    this.analysisResults = new Map();
    
    // Initialize counters
    this.counters.set('article', 1247); // Starting from design reference
    this.counters.set('social', 892);
  }

  async getCounter(toolType: 'article' | 'social'): Promise<number> {
    return this.counters.get(toolType) || 0;
  }

  async incrementCounter(toolType: 'article' | 'social'): Promise<number> {
    const current = this.counters.get(toolType) || 0;
    const updated = current + 1;
    this.counters.set(toolType, updated);
    return updated;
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
}

export const storage = new MemStorage();
