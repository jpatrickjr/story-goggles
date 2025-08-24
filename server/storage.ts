import type { AnalysisResult } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Usage counters
  getCounter(toolType: 'article' | 'social'): Promise<number>;
  incrementCounter(toolType: 'article' | 'social'): Promise<number>;
  
  // Analysis results
  saveAnalysisResult(result: Omit<AnalysisResult, 'id'>): Promise<AnalysisResult>;
  getAnalysisResult(id: string): Promise<AnalysisResult | undefined>;
  
  // Suggestions
  saveSuggestion(suggestion: { name?: string; email: string; idea: string }): Promise<{ id: string; submittedAt: Date }>;
  getAllSuggestions(): Promise<Array<{ id: string; name?: string; email: string; idea: string; submittedAt: Date }>>;
}

export class MemStorage implements IStorage {
  private counters: Map<string, number>;
  private analysisResults: Map<string, AnalysisResult>;
  private suggestions: Map<string, { id: string; name?: string; email: string; idea: string; submittedAt: Date }>;

  constructor() {
    this.counters = new Map();
    this.analysisResults = new Map();
    this.suggestions = new Map();
    
    // Initialize counters
    this.counters.set('article', 0); // Reset to start fresh
    this.counters.set('social', 0);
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

  async saveSuggestion(suggestion: { name?: string; email: string; idea: string }): Promise<{ id: string; submittedAt: Date }> {
    const id = randomUUID();
    const submittedAt = new Date();
    const fullSuggestion = { ...suggestion, id, submittedAt };
    this.suggestions.set(id, fullSuggestion);
    return { id, submittedAt };
  }

  async getAllSuggestions(): Promise<Array<{ id: string; name?: string; email: string; idea: string; submittedAt: Date }>> {
    return Array.from(this.suggestions.values()).sort((a, b) => b.submittedAt.getTime() - a.submittedAt.getTime());
  }
}

export const storage = new MemStorage();
