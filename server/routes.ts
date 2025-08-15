import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertJournalEntrySchema, insertActivitySessionSchema, insertDrawingSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Journal routes
  app.get("/api/journal", async (req, res) => {
    try {
      // For demo purposes, using a mock user ID
      // In production, this would come from authentication
      const userId = "demo-user";
      const entries = await storage.getJournalEntries(userId);
      res.json(entries);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch journal entries" });
    }
  });

  app.post("/api/journal", async (req, res) => {
    try {
      const userId = "demo-user";
      const validatedData = insertJournalEntrySchema.parse({
        ...req.body,
        userId
      });
      
      const entry = await storage.createJournalEntry(validatedData);
      res.json(entry);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid journal entry data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create journal entry" });
      }
    }
  });

  // Activity sessions routes
  app.get("/api/activity-sessions", async (req, res) => {
    try {
      const userId = "demo-user";
      const sessions = await storage.getActivitySessions(userId);
      res.json(sessions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch activity sessions" });
    }
  });

  app.post("/api/activity-sessions", async (req, res) => {
    try {
      const userId = "demo-user";
      const validatedData = insertActivitySessionSchema.parse({
        ...req.body,
        userId
      });
      
      const session = await storage.createActivitySession(validatedData);
      
      // Update user progress
      await storage.updateUserProgress(userId, validatedData.activityType);
      
      res.json(session);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid session data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create activity session" });
      }
    }
  });

  // Drawings routes
  app.get("/api/drawings", async (req, res) => {
    try {
      const userId = "demo-user";
      const drawings = await storage.getDrawings(userId);
      res.json(drawings);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch drawings" });
    }
  });

  app.post("/api/drawings", async (req, res) => {
    try {
      const userId = "demo-user";
      const validatedData = insertDrawingSchema.parse({
        ...req.body,
        userId
      });
      
      const drawing = await storage.createDrawing(validatedData);
      res.json(drawing);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid drawing data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to save drawing" });
      }
    }
  });

  // User progress routes
  app.get("/api/user-progress", async (req, res) => {
    try {
      const userId = "demo-user";
      const progress = await storage.getUserProgress(userId);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user progress" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
