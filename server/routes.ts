import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
import { analyzeArticleSchema, analyzeSocialSchema, suggestionSchema } from "@shared/schema";
import { analysisService } from "./services/analysis-service";
import { emailService } from "./services/email-service";
import { trendingService } from "./services/trending-service";
import { storage } from "./storage";
import multer from 'multer';

export async function registerRoutes(app: Express): Promise<Server> {
  // Configure multer for file uploads
  const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: 10 * 1024 * 1024, // 10MB limit
    },
    fileFilter: (req, file, cb) => {
      const allowedTypes = ['.txt', '.docx', '.pdf'];
      const ext = path.extname(file.originalname).toLowerCase();
      if (allowedTypes.includes(ext)) {
        cb(null, true);
      } else {
        cb(new Error('Invalid file type. Only .txt, .docx, and .pdf files are allowed.'));
      }
    }
  });

  // Redirect apex domain to www subdomain
  app.use((req, res, next) => {
    // Respect proxy headers from Replit
    const host = req.get('X-Forwarded-Host') || req.hostname;
    const proto = req.get('X-Forwarded-Proto') || 'https';
    
    // Redirect root domain to www (but leave other hosts alone, e.g., localhost)
    if (host === "storygoggles.com") {
      const canonicalHost = "www.storygoggles.com";
      const path = req.path || "/";
      const queryString = req.url.includes('?') ? req.url.substring(req.url.indexOf('?')) : '';
      const redirectUrl = `${proto}://${canonicalHost}${path}${queryString}`;
      return res.redirect(301, redirectUrl);
    }
    next();
  });

  // Serve static files from public directory
  app.use(express.static(path.resolve(__dirname, "../client/public")));

  // Get usage counters
  app.get("/api/counters", async (req, res) => {
    try {
      const counters = await analysisService.getUsageCounters();
      res.json(counters);
    } catch (error) {
      console.error("Error fetching counters:", error);
      res.status(500).json({ error: "Failed to fetch usage counters" });
    }
  });

  // Trending Analysis endpoints
  
  // Analyze trending articles from text
  app.post("/api/trending/analyze-text", async (req, res) => {
    try {
      const { text, lineType = 'mixed' } = req.body;
      
      if (!text) {
        return res.status(400).json({ error: "Text content is required" });
      }
      
      const result = await trendingService.analyzeText(text, lineType);
      
      // Increment trending counter
      await analysisService.incrementTrendingCounter();
      
      res.json(result);
    } catch (error) {
      console.error("Trending text analysis error:", error);
      res.status(500).json({ 
        error: error instanceof Error ? error.message : "Analysis failed"
      });
    }
  });
  
  // Analyze trending articles from file upload
  app.post("/api/trending/analyze-file", upload.single('file'), async (req, res) => {
    try {
      const file = req.file;
      const { lineType = 'mixed' } = req.body;
      
      if (!file) {
        return res.status(400).json({ error: "File is required" });
      }
      
      const result = await trendingService.analyzeFile(file.buffer, file.originalname, lineType);
      
      // Increment trending counter
      await analysisService.incrementTrendingCounter();
      
      res.json(result);
    } catch (error) {
      console.error("Trending file analysis error:", error);
      res.status(500).json({ 
        error: error instanceof Error ? error.message : "File analysis failed"
      });
    }
  });
  
  // Export trending results as CSV
  app.get("/api/trending/export-csv/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const csvContent = await trendingService.exportCSV(sessionId);
      
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename=trending_articles.csv');
      res.send(csvContent);
    } catch (error) {
      console.error("CSV export error:", error);
      res.status(500).json({ 
        error: error instanceof Error ? error.message : "Export failed"
      });
    }
  });

  // Analyze article
  app.post("/api/analyze/article", async (req, res) => {
    try {
      const validatedData = analyzeArticleSchema.parse(req.body);
      const result = await analysisService.analyzeArticle(
        validatedData.url,
        validatedData.manualContent,
        validatedData.keywords,
        validatedData.specialEnabled,
        validatedData.specialTerms
      );
      res.json(result);
    } catch (error) {
      console.error("Article analysis error:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          error: "Invalid request data",
          details: error.errors 
        });
      } else {
        res.status(500).json({ 
          error: error instanceof Error ? error.message : "Failed to analyze article"
        });
      }
    }
  });

  // Analyze social post
  app.post("/api/analyze/social", async (req, res) => {
    try {
      const validatedData = analyzeSocialSchema.parse(req.body);
      const result = await analysisService.analyzeSocialPost(
        validatedData.url,
        validatedData.imageBase64,
        validatedData.keywords
      );
      res.json(result);
    } catch (error) {
      console.error("Social post analysis error:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          error: "Invalid request data",
          details: error.errors 
        });
      } else {
        res.status(500).json({ 
          error: error instanceof Error ? error.message : "Failed to analyze social post"
        });
      }
    }
  });

  // Get all suggestions (for admin viewing)
  app.get("/api/suggestions", async (req, res) => {
    try {
      const suggestions = await storage.getAllSuggestions();
      res.json(suggestions);
    } catch (error) {
      console.error("Error fetching suggestions:", error);
      res.status(500).json({ error: "Failed to fetch suggestions" });
    }
  });

  // Submit suggestion
  app.post("/api/suggestions", async (req, res) => {
    try {
      const validatedData = suggestionSchema.parse(req.body);
      
      // Save suggestion
      const result = await storage.saveSuggestion(validatedData);
      
      // Send email (non-blocking)
      emailService.sendSuggestionEmail(validatedData).catch(error => {
        console.error("Failed to send suggestion email:", error);
      });
      
      res.json({
        success: true,
        id: result.id,
        message: "Thanks—your idea was received!"
      });
    } catch (error) {
      console.error("Suggestion submission error:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          error: "Invalid submission data",
          details: error.errors 
        });
      } else {
        res.status(500).json({ 
          error: error instanceof Error ? error.message : "Failed to submit suggestion"
        });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
