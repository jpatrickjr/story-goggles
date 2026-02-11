import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
import { analyzeArticleSchema, analyzeSocialSchema, suggestionSchema, searchFrameworksSchema, searchGlossarySchema, submitQuizSchema, coachExplainSchema, expandUrlSchema } from "@shared/schema";
import { analysisService } from "./services/analysis-service";
import { emailService } from "./services/email-service";
import { trendingService } from "./services/trending-service";
import { urlExpansionService } from "./services/url-expansion-service";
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

      if (validatedData.imageBase64) {
        const maxBase64Length = 14 * 1024 * 1024;
        if (validatedData.imageBase64.length > maxBase64Length) {
          return res.status(400).json({ error: "Image too large. Please upload an image under 10MB." });
        }
      }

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
        const message = error instanceof Error ? error.message : "Failed to analyze social post";
        const isScrapeError = message.includes('Failed to scrape') || message.includes('Unable to extract');
        res.status(isScrapeError ? 422 : 500).json({ error: message });
      }
    }
  });

  // Expand URL
  app.post("/api/expand-url", async (req, res) => {
    try {
      const validatedData = expandUrlSchema.parse(req.body);
      const result = await urlExpansionService.expandUrl(validatedData.url);
      res.json(result);
    } catch (error) {
      console.error("URL expansion error:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          error: "Invalid request data",
          details: error.errors 
        });
      } else {
        res.status(500).json({ 
          error: error instanceof Error ? error.message : "Failed to expand URL"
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

  // Help Center Routes
  
  // Frameworks
  app.get("/api/help/frameworks", async (req, res) => {
    try {
      const params = searchFrameworksSchema.parse(req.query);
      const frameworks = await storage.getFrameworks(params);
      res.json(frameworks);
    } catch (error) {
      console.error("Error fetching frameworks:", error);
      res.status(500).json({ error: "Failed to fetch frameworks" });
    }
  });

  app.get("/api/help/frameworks/:slug", async (req, res) => {
    try {
      const framework = await storage.getFramework(req.params.slug);
      if (!framework) {
        return res.status(404).json({ error: "Framework not found" });
      }
      res.json(framework);
    } catch (error) {
      console.error("Error fetching framework:", error);
      res.status(500).json({ error: "Failed to fetch framework" });
    }
  });

  // Glossary
  app.get("/api/help/glossary", async (req, res) => {
    try {
      const params = searchGlossarySchema.parse(req.query);
      const terms = await storage.getGlossaryTerms(params);
      res.json(terms);
    } catch (error) {
      console.error("Error fetching glossary terms:", error);
      res.status(500).json({ error: "Failed to fetch glossary terms" });
    }
  });

  app.get("/api/help/glossary/:term", async (req, res) => {
    try {
      const term = await storage.getGlossaryTerm(req.params.term);
      if (!term) {
        return res.status(404).json({ error: "Glossary term not found" });
      }
      res.json(term);
    } catch (error) {
      console.error("Error fetching glossary term:", error);
      res.status(500).json({ error: "Failed to fetch glossary term" });
    }
  });

  // Playbooks
  app.get("/api/help/playbooks", async (req, res) => {
    try {
      const playbooks = await storage.getPlaybooks();
      res.json(playbooks);
    } catch (error) {
      console.error("Error fetching playbooks:", error);
      res.status(500).json({ error: "Failed to fetch playbooks" });
    }
  });

  app.get("/api/help/playbooks/:slug", async (req, res) => {
    try {
      const playbook = await storage.getPlaybook(req.params.slug);
      if (!playbook) {
        return res.status(404).json({ error: "Playbook not found" });
      }
      res.json(playbook);
    } catch (error) {
      console.error("Error fetching playbook:", error);
      res.status(500).json({ error: "Failed to fetch playbook" });
    }
  });

  // Quizzes
  app.get("/api/help/quizzes", async (req, res) => {
    try {
      const quizzes = await storage.getQuizzes();
      // Don't include questions in the list view for performance
      const quizzesList = quizzes.map(({ questions, ...quiz }) => quiz);
      res.json(quizzesList);
    } catch (error) {
      console.error("Error fetching quizzes:", error);
      res.status(500).json({ error: "Failed to fetch quizzes" });
    }
  });

  app.get("/api/help/quizzes/:slug", async (req, res) => {
    try {
      const quiz = await storage.getQuiz(req.params.slug);
      if (!quiz) {
        return res.status(404).json({ error: "Quiz not found" });
      }
      res.json(quiz);
    } catch (error) {
      console.error("Error fetching quiz:", error);
      res.status(500).json({ error: "Failed to fetch quiz" });
    }
  });

  app.post("/api/help/quizzes/:slug/submit", async (req, res) => {
    try {
      const submission = submitQuizSchema.parse(req.body);
      const userId = req.headers['x-user-id'] as string || 'anonymous';
      
      const quiz = await storage.getQuiz(req.params.slug);
      if (!quiz) {
        return res.status(404).json({ error: "Quiz not found" });
      }

      const progress = await storage.submitQuiz(userId, quiz.id, submission);
      
      // Calculate percentage and determine if passed
      const percentage = Math.round((progress.score / progress.totalQuestions) * 100);
      const passed = percentage >= 70; // 70% to pass
      
      res.json({
        score: progress.score,
        totalQuestions: progress.totalQuestions,
        percentage,
        passed,
        badge: passed ? quiz.badge : null,
        timeSpent: progress.timeSpentMinutes
      });
    } catch (error) {
      console.error("Error submitting quiz:", error);
      res.status(500).json({ error: "Failed to submit quiz" });
    }
  });

  // User Progress
  app.get("/api/help/progress", async (req, res) => {
    try {
      const userId = req.headers['x-user-id'] as string || 'anonymous';
      const progress = await storage.getUserProgress(userId);
      res.json(progress);
    } catch (error) {
      console.error("Error fetching user progress:", error);
      res.status(500).json({ error: "Failed to fetch user progress" });
    }
  });

  // AI Coach (mock implementation)
  app.post("/api/help/coach/explain", async (req, res) => {
    try {
      const { text } = coachExplainSchema.parse(req.body);
      
      // Mock AI explanation - this could be replaced with actual OpenAI integration
      const mockExplanation = await mockExplain(text);
      
      res.json({ explanation: mockExplanation });
    } catch (error) {
      console.error("Error generating explanation:", error);
      res.status(500).json({ error: "Failed to generate explanation" });
    }
  });

  // Search across all Help Center content
  app.get("/api/help/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.json({ frameworks: [], glossary: [], playbooks: [] });
      }

      const [frameworks, glossary] = await Promise.all([
        storage.getFrameworks({ search: query }),
        storage.getGlossaryTerms({ search: query })
      ]);

      res.json({
        frameworks: frameworks.slice(0, 5), // Limit results
        glossary: glossary.slice(0, 10),
        playbooks: [] // Could add playbook search later
      });
    } catch (error) {
      console.error("Error performing search:", error);
      res.status(500).json({ error: "Failed to perform search" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

// Mock AI explanation function
async function mockExplain(text: string): Promise<string> {
  // Simple mock responses for common terms
  const responses: Record<string, string> = {
    "sentiment": "Sentiment analysis measures the emotional tone of social media mentions, typically ranging from negative to positive. It helps brands understand how people feel about their products, services, or company overall.",
    "share of voice": "Share of Voice (SOV) represents your brand's percentage of total conversation within your category. If there are 1,000 mentions about smartphones and your brand gets 200, your SOV is 20%.",
    "engagement rate": "Engagement rate measures how actively your audience interacts with your content through likes, comments, shares, and clicks. It's calculated as total engagements divided by reach or impressions.",
    "influencer": "An influencer is someone with a significant social media following who can impact opinions and purchasing decisions. They create content that resonates with their audience and can amplify brand messages.",
    "crisis management": "Crisis management in social listening involves monitoring for negative spikes, identifying key narratives, and responding quickly to protect brand reputation. Early detection and swift response are crucial.",
    "baseline": "A baseline represents your normal level of mentions, sentiment, and engagement during typical periods. It's essential for detecting unusual activity, trends, or potential crises.",
    "reach": "Reach measures the total number of unique users who could potentially see your content. It's different from impressions, which count total views including multiple views by the same person."
  };

  // Look for exact matches or partial matches
  const lowerText = text.toLowerCase();
  for (const [term, explanation] of Object.entries(responses)) {
    if (lowerText.includes(term)) {
      return explanation;
    }
  }

  // Generic response for unmatched queries
  return `I'd be happy to explain "${text}" in the context of social listening. This term relates to monitoring and analyzing social media conversations to gain insights about brand perception, customer sentiment, and market trends. For more detailed information, please check our glossary or specific framework guides.`;
}
