import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, json, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const analysisResults = pgTable("analysis_results", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  type: text("type").notNull(), // 'article' or 'social'
  sourceUrl: text("source_url"),
  content: json("content"), // Parsed content
  keywords: json("keywords"), // Array of keywords searched
  matches: json("matches"), // Keyword matches and relevancy
  summary: text("summary"),
  metadata: json("metadata"), // Source, headline, date, etc.
  createdAt: timestamp("created_at").defaultNow(),
});

export const usageCounters = pgTable("usage_counters", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  toolType: text("tool_type").notNull(), // 'article' or 'social'
  count: integer("count").default(0),
  lastUpdated: timestamp("last_updated").defaultNow(),
});

export const suggestions = pgTable("suggestions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name"),
  email: text("email").notNull(),
  idea: text("idea").notNull(),
  submittedAt: timestamp("submitted_at").defaultNow(),
});

// Help Center tables
export const frameworks = pgTable("frameworks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  slug: varchar("slug").notNull().unique(),
  name: text("name").notNull(),
  category: text("category").notNull(), // "Analytical", "Marketing", "Crisis", "Executive", "Narrative"
  whenToUse: text("when_to_use").notNull(),
  structure: text("structure").notNull(), // markdown outline with H2/H3 sections
  exampleUse: text("example_use").notNull(), // short case study
  tags: json("tags").$type<string[]>().default([]),
  createdAt: timestamp("created_at").defaultNow(),
});

export const glossaryTerms = pgTable("glossary_terms", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  term: varchar("term").notNull().unique(),
  definition: text("definition").notNull(),
  example: text("example").notNull(),
  related: json("related").$type<string[]>().default([]),
  aka: json("aka").$type<string[]>().default([]), // also known as
  category: text("category"), // "Metrics", "Platforms", "Analysis", etc.
  createdAt: timestamp("created_at").defaultNow(),
});

export const playbooks = pgTable("playbooks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  slug: varchar("slug").notNull().unique(),
  title: text("title").notNull(),
  objective: text("objective").notNull(),
  stepsMd: text("steps_md").notNull(), // checklist markdown
  templateMd: text("template_md").notNull(), // exportable report template
  frameworkId: varchar("framework_id"),
  category: text("category"), // "Crisis", "Campaign", "Analysis", etc.
  tags: json("tags").$type<string[]>().default([]),
  createdAt: timestamp("created_at").defaultNow(),
});

export const quizzes = pgTable("quizzes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  slug: varchar("slug").notNull().unique(),
  title: text("title").notNull(),
  description: text("description"),
  questions: json("questions").$type<Array<{
    question: string;
    choices: string[];
    answerIndex: number;
    explanation: string;
  }>>().notNull(),
  badge: text("badge"), // "Analyst", "Strategist", etc.
  difficulty: text("difficulty").default("beginner"), // "beginner", "intermediate", "advanced"
  estimatedMinutes: integer("estimated_minutes").default(10),
  createdAt: timestamp("created_at").defaultNow(),
});

export const progress = pgTable("progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(), // anonymous session ID for now
  quizId: varchar("quiz_id").notNull(),
  score: integer("score").notNull(),
  totalQuestions: integer("total_questions").notNull(),
  completed: boolean("completed").default(false),
  timeSpentMinutes: integer("time_spent_minutes"),
  completedAt: timestamp("completed_at").defaultNow(),
});

// Analysis request schemas
export const analyzeArticleSchema = z.object({
  // URL-based analysis
  url: z.string().url().optional(),
  
  // Manual input analysis
  manualContent: z.object({
    headline: z.string().min(1),
    source: z.string().min(1),
    date: z.string().optional(),
    content: z.string().min(10),
  }).optional(),
  
  keywords: z.array(z.string()).min(1),
  specialEnabled: z.boolean().optional(),
  specialTerms: z.array(z.string()).optional(),
}).refine(data => data.url || data.manualContent, {
  message: "Either URL or manual content is required",
});

export const analyzeSocialSchema = z.object({
  url: z.string().url().optional(),
  imageBase64: z.string().optional(),
  keywords: z.array(z.string()).min(1),
}).refine(data => data.url || data.imageBase64, {
  message: "Either URL or image is required",
});

// Response types
export const keywordMatchSchema = z.object({
  keyword: z.string(),
  found: z.boolean(),
  relevancySummary: z.string().optional(),
  mentions: z.number().default(0),
});

export const analysisResultSchema = z.object({
  id: z.string(),
  type: z.enum(['article', 'social']),
  sourceUrl: z.string().optional(),
  metadata: z.object({
    source: z.string().optional(),
    headline: z.string().optional(),
    date: z.string().optional(),
    platform: z.string().optional(),
    publisherScope: z.enum(['city', 'state', 'regional', 'national', 'international']).optional(),
    publisherLocation: z.string().optional(), // e.g., "New York, NY" or "United States"
    ogDescription: z.string().optional(), // Open Graph description for social posts
  }),
  summary: z.string(),
  keywordMatches: z.array(keywordMatchSchema),
  breakoutBoxes: z.array(z.object({
    keyword: z.string(),
    description: z.string(),
    mentions: z.number(),
  })),
  specialBreakouts: z.array(z.object({
    term: z.string(),
    mentions: z.number(),
    snippets: z.array(z.string()),
  })).optional(),
  articlePreview: z.string().optional(), // First ~500 chars of article content for preview
  previewImage: z.string().optional(), // Base64 or URL for social media preview images
  titleValidation: z.object({
    h1Text: z.string().nullable(),
    titleText: z.string().nullable(),
    ogTitle: z.string().nullable(),
    twitterTitle: z.string().nullable(),
  }).optional(), // Title validation data for headline verification
});

export type InsertAnalysisResult = z.infer<typeof analyzeArticleSchema | typeof analyzeSocialSchema>;
export type AnalysisResult = z.infer<typeof analysisResultSchema>;
export type KeywordMatch = z.infer<typeof keywordMatchSchema>;

export type AnalyzeArticleRequest = z.infer<typeof analyzeArticleSchema>;
export type AnalyzeSocialRequest = z.infer<typeof analyzeSocialSchema>;

// Suggestions schema
export const suggestionSchema = z.object({
  name: z.string().optional(),
  email: z.string().email("Please provide a valid email address"),
  idea: z.string().min(8, "Please share at least a couple of sentences"),
});

export type SuggestionRequest = z.infer<typeof suggestionSchema>;

// Help Center schemas
export const createFrameworkSchema = createInsertSchema(frameworks).omit({ id: true, createdAt: true });
export const createGlossaryTermSchema = createInsertSchema(glossaryTerms).omit({ id: true, createdAt: true });
export const createPlaybookSchema = createInsertSchema(playbooks).omit({ id: true, createdAt: true });
export const createQuizSchema = createInsertSchema(quizzes).omit({ id: true, createdAt: true });
export const createProgressSchema = createInsertSchema(progress).omit({ id: true, completedAt: true });

// Help Center response types
export type Framework = typeof frameworks.$inferSelect;
export type GlossaryTerm = typeof glossaryTerms.$inferSelect;
export type Playbook = typeof playbooks.$inferSelect;
export type Quiz = typeof quizzes.$inferSelect;
export type Progress = typeof progress.$inferSelect;

// Help Center insert types
export type InsertFramework = z.infer<typeof createFrameworkSchema>;
export type InsertGlossaryTerm = z.infer<typeof createGlossaryTermSchema>;
export type InsertPlaybook = z.infer<typeof createPlaybookSchema>;
export type InsertQuiz = z.infer<typeof createQuizSchema>;
export type InsertProgress = z.infer<typeof createProgressSchema>;

// Quiz submission schema
export const submitQuizSchema = z.object({
  answers: z.array(z.number()),
  timeSpentMinutes: z.number().optional(),
});

export type SubmitQuizRequest = z.infer<typeof submitQuizSchema>;

// Search schemas
export const searchFrameworksSchema = z.object({
  search: z.string().optional(),
  category: z.string().optional(),
  tag: z.string().optional(),
});

export const searchGlossarySchema = z.object({
  search: z.string().optional(),
  category: z.string().optional(),
});

export type SearchFrameworksRequest = z.infer<typeof searchFrameworksSchema>;
export type SearchGlossaryRequest = z.infer<typeof searchGlossarySchema>;

// Coach request schema
export const coachExplainSchema = z.object({
  text: z.string().min(1, "Please provide text to explain"),
});

export type CoachExplainRequest = z.infer<typeof coachExplainSchema>;

// URL Expansion schema with security validation
export const expandUrlSchema = z.object({
  url: z.string()
    .min(1, "URL is required")
    .max(2000, "URL is too long")
    .refine((url) => {
      try {
        // Basic URL validation
        const parsed = new URL(url.startsWith('http') ? url : `https://${url}`);
        
        // Only allow http/https protocols
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          return false;
        }
        
        // Block localhost patterns
        const hostname = parsed.hostname.toLowerCase();
        const localhostPatterns = [
          'localhost',
          '127.0.0.1',
          '0.0.0.0',
          '::1',
          '0:0:0:0:0:0:0:1'
        ];
        
        if (localhostPatterns.includes(hostname)) {
          return false;
        }
        
        // Block metadata services
        if (hostname.includes('metadata') || hostname === '169.254.169.254') {
          return false;
        }
        
        // Block obviously malicious patterns
        if (hostname.includes('..') || hostname.includes('%')) {
          return false;
        }
        
        return true;
      } catch {
        return false;
      }
    }, "Invalid URL or security validation failed")
});

export type ExpandUrlRequest = z.infer<typeof expandUrlSchema>;
