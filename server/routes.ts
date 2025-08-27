import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { analyzeArticleSchema, analyzeSocialSchema, suggestionSchema } from "@shared/schema";
import { analysisService } from "./services/analysis-service";
import { emailService } from "./services/email-service";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Redirect www subdomain to apex domain
  app.use((req, res, next) => {
    if (req.hostname === "www.storygoggles.com") {
      return res.redirect(301, "https://storygoggles.com" + req.originalUrl);
    }
    next();
  });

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
