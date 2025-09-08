import type { AnalysisResult, Framework, GlossaryTerm, Playbook, Quiz, Progress, SearchFrameworksRequest, SearchGlossaryRequest, SubmitQuizRequest } from "@shared/schema";
import { randomUUID } from "crypto";
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { usageCounters, suggestions, frameworks, glossaryTerms, playbooks, quizzes, progress } from "@shared/schema";
import { eq, like, ilike, sql as sqlOp, and, or } from "drizzle-orm";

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

  // Help Center - Frameworks
  getFrameworks(params?: SearchFrameworksRequest): Promise<Framework[]>;
  getFramework(slug: string): Promise<Framework | undefined>;
  
  // Help Center - Glossary
  getGlossaryTerms(params?: SearchGlossaryRequest): Promise<GlossaryTerm[]>;
  getGlossaryTerm(term: string): Promise<GlossaryTerm | undefined>;
  
  // Help Center - Playbooks
  getPlaybooks(): Promise<Playbook[]>;
  getPlaybook(slug: string): Promise<Playbook | undefined>;
  
  // Help Center - Quizzes
  getQuizzes(): Promise<Quiz[]>;
  getQuiz(slug: string): Promise<Quiz | undefined>;
  submitQuiz(userId: string, quizId: string, submission: SubmitQuizRequest): Promise<Progress>;
  getUserProgress(userId: string): Promise<Progress[]>;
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

  // Help Center - Frameworks
  async getFrameworks(params?: SearchFrameworksRequest): Promise<Framework[]> {
    try {
      let query = db.select().from(frameworks);
      
      if (params?.search || params?.category || params?.tag) {
        const conditions = [];
        
        if (params.search) {
          conditions.push(
            or(
              ilike(frameworks.name, `%${params.search}%`),
              ilike(frameworks.whenToUse, `%${params.search}%`),
              ilike(frameworks.structure, `%${params.search}%`)
            )
          );
        }
        
        if (params.category) {
          conditions.push(eq(frameworks.category, params.category));
        }
        
        if (params.tag) {
          conditions.push(sqlOp`${frameworks.tags} @> ${JSON.stringify([params.tag])}`);
        }
        
        if (conditions.length > 0) {
          query = query.where(and(...conditions));
        }
      }
      
      return await query.orderBy(frameworks.name);
    } catch (error) {
      console.log('Database not available for frameworks lookup');
      return [];
    }
  }

  async getFramework(slug: string): Promise<Framework | undefined> {
    try {
      const result = await db.select().from(frameworks).where(eq(frameworks.slug, slug));
      return result[0] || undefined;
    } catch (error) {
      console.log('Database not available for framework lookup');
      return undefined;
    }
  }

  // Help Center - Glossary
  async getGlossaryTerms(params?: SearchGlossaryRequest): Promise<GlossaryTerm[]> {
    try {
      let query = db.select().from(glossaryTerms);
      
      if (params?.search || params?.category) {
        const conditions = [];
        
        if (params.search) {
          conditions.push(
            or(
              ilike(glossaryTerms.term, `%${params.search}%`),
              ilike(glossaryTerms.definition, `%${params.search}%`),
              ilike(glossaryTerms.example, `%${params.search}%`)
            )
          );
        }
        
        if (params.category) {
          conditions.push(eq(glossaryTerms.category, params.category));
        }
        
        if (conditions.length > 0) {
          query = query.where(and(...conditions));
        }
      }
      
      return await query.orderBy(glossaryTerms.term);
    } catch (error) {
      console.log('Database not available for glossary lookup');
      return [];
    }
  }

  async getGlossaryTerm(term: string): Promise<GlossaryTerm | undefined> {
    try {
      const result = await db.select().from(glossaryTerms).where(eq(glossaryTerms.term, term));
      return result[0] || undefined;
    } catch (error) {
      console.log('Database not available for glossary term lookup');
      return undefined;
    }
  }

  // Help Center - Playbooks
  async getPlaybooks(): Promise<Playbook[]> {
    try {
      return await db.select().from(playbooks).orderBy(playbooks.title);
    } catch (error) {
      console.log('Database not available for playbooks lookup');
      return [];
    }
  }

  async getPlaybook(slug: string): Promise<Playbook | undefined> {
    try {
      const result = await db.select().from(playbooks).where(eq(playbooks.slug, slug));
      return result[0] || undefined;
    } catch (error) {
      console.log('Database not available for playbook lookup');
      return undefined;
    }
  }

  // Help Center - Quizzes
  async getQuizzes(): Promise<Quiz[]> {
    try {
      return await db.select().from(quizzes).orderBy(quizzes.title);
    } catch (error) {
      console.log('Database not available for quizzes lookup');
      return [];
    }
  }

  async getQuiz(slug: string): Promise<Quiz | undefined> {
    try {
      const result = await db.select().from(quizzes).where(eq(quizzes.slug, slug));
      return result[0] || undefined;
    } catch (error) {
      console.log('Database not available for quiz lookup');
      return undefined;
    }
  }

  async submitQuiz(userId: string, quizId: string, submission: SubmitQuizRequest): Promise<Progress> {
    try {
      const quiz = await this.getQuiz(quizId);
      if (!quiz) {
        throw new Error('Quiz not found');
      }

      // Calculate score
      let correctAnswers = 0;
      submission.answers.forEach((answer, index) => {
        if (quiz.questions[index] && quiz.questions[index].answerIndex === answer) {
          correctAnswers++;
        }
      });

      const score = correctAnswers;
      const totalQuestions = quiz.questions.length;
      const completed = true;

      const result = await db.insert(progress).values({
        userId,
        quizId: quiz.id,
        score,
        totalQuestions,
        completed,
        timeSpentMinutes: submission.timeSpentMinutes || null
      }).returning();

      return result[0];
    } catch (error) {
      console.log('Database not available for quiz submission');
      throw error;
    }
  }

  async getUserProgress(userId: string): Promise<Progress[]> {
    try {
      return await db.select().from(progress)
        .where(eq(progress.userId, userId))
        .orderBy(progress.completedAt);
    } catch (error) {
      console.log('Database not available for progress lookup');
      return [];
    }
  }
}

export const storage = new MemStorage();
