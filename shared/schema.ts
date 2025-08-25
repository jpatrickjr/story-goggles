import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, json } from "drizzle-orm/pg-core";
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
