import { 
  type User, 
  type InsertUser, 
  type JournalEntry, 
  type InsertJournalEntry,
  type ActivitySession,
  type InsertActivitySession,
  type Drawing,
  type InsertDrawing,
  type UserProgress,
  type InsertUserProgress
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Journal entries
  getJournalEntries(userId: string): Promise<JournalEntry[]>;
  createJournalEntry(entry: InsertJournalEntry): Promise<JournalEntry>;
  
  // Activity sessions
  getActivitySessions(userId: string): Promise<ActivitySession[]>;
  createActivitySession(session: InsertActivitySession): Promise<ActivitySession>;
  
  // Drawings
  getDrawings(userId: string): Promise<Drawing[]>;
  createDrawing(drawing: InsertDrawing): Promise<Drawing>;
  
  // User progress
  getUserProgress(userId: string): Promise<UserProgress[]>;
  updateUserProgress(userId: string, activityType: string): Promise<UserProgress>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private journalEntries: Map<string, JournalEntry>;
  private activitySessions: Map<string, ActivitySession>;
  private drawings: Map<string, Drawing>;
  private userProgress: Map<string, UserProgress>;

  constructor() {
    this.users = new Map();
    this.journalEntries = new Map();
    this.activitySessions = new Map();
    this.drawings = new Map();
    this.userProgress = new Map();
    
    // Create a demo user
    const demoUser: User = {
      id: "demo-user",
      username: "demo",
      password: "demo",
      createdAt: new Date()
    };
    this.users.set(demoUser.id, demoUser);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async getJournalEntries(userId: string): Promise<JournalEntry[]> {
    return Array.from(this.journalEntries.values())
      .filter(entry => entry.userId === userId)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async createJournalEntry(insertEntry: InsertJournalEntry): Promise<JournalEntry> {
    const id = randomUUID();
    const now = new Date();
    const entry: JournalEntry = {
      id,
      content: insertEntry.content,
      userId: insertEntry.userId || null,
      mood: insertEntry.mood || null,
      isPrivate: insertEntry.isPrivate || null,
      createdAt: now,
      updatedAt: now
    };
    this.journalEntries.set(id, entry);
    return entry;
  }

  async getActivitySessions(userId: string): Promise<ActivitySession[]> {
    return Array.from(this.activitySessions.values())
      .filter(session => session.userId === userId)
      .sort((a, b) => new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime());
  }

  async createActivitySession(insertSession: InsertActivitySession): Promise<ActivitySession> {
    const id = randomUUID();
    const session: ActivitySession = {
      id,
      userId: insertSession.userId || null,
      activityType: insertSession.activityType,
      sessionData: insertSession.sessionData || null,
      completedAt: new Date()
    };
    this.activitySessions.set(id, session);
    return session;
  }

  async getDrawings(userId: string): Promise<Drawing[]> {
    return Array.from(this.drawings.values())
      .filter(drawing => drawing.userId === userId)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async createDrawing(insertDrawing: InsertDrawing): Promise<Drawing> {
    const id = randomUUID();
    const drawing: Drawing = {
      id,
      userId: insertDrawing.userId || null,
      title: insertDrawing.title || null,
      imageData: insertDrawing.imageData,
      createdAt: new Date()
    };
    this.drawings.set(id, drawing);
    return drawing;
  }

  async getUserProgress(userId: string): Promise<UserProgress[]> {
    return Array.from(this.userProgress.values())
      .filter(progress => progress.userId === userId);
  }

  async updateUserProgress(userId: string, activityType: string): Promise<UserProgress> {
    // Find existing progress or create new
    const existingProgress = Array.from(this.userProgress.values())
      .find(p => p.userId === userId && p.activityType === activityType);

    if (existingProgress) {
      // Update existing progress
      const now = new Date();
      const lastSession = existingProgress.lastSessionAt;
      const isConsecutiveDay = lastSession && 
        (now.getTime() - new Date(lastSession).getTime()) < 48 * 60 * 60 * 1000; // Within 48 hours

      existingProgress.totalSessions = (existingProgress.totalSessions || 0) + 1;
      existingProgress.streakDays = isConsecutiveDay ? 
        (existingProgress.streakDays || 0) + 1 : 1;
      existingProgress.lastSessionAt = now;
      existingProgress.updatedAt = now;

      this.userProgress.set(existingProgress.id, existingProgress);
      return existingProgress;
    } else {
      // Create new progress
      const id = randomUUID();
      const now = new Date();
      const progress: UserProgress = {
        id,
        userId,
        activityType,
        totalSessions: 1,
        streakDays: 1,
        lastSessionAt: now,
        updatedAt: now
      };
      this.userProgress.set(id, progress);
      return progress;
    }
  }
}

export const storage = new MemStorage();
