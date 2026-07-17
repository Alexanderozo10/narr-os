/**
 * @file habit.ts
 * @description Complete TypeScript types for Intelligent Habit Tracking System (SPRINT 6)
 *
 * This module provides comprehensive type definitions for NARR OS's advanced habits
 * tracking system with support for multiple habit types, gamification, AI recommendations,
 * and integration with the personal development ecosystem.
 */

// ============================================================================
// HABIT TYPE ENUMS
// ============================================================================

/**
 * Habit frequency - how often the habit should be performed
 */
export enum HabitFrequency {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
  CUSTOM = 'custom',
}

/**
 * Habit category - classifies habits by domain
 */
export enum HabitCategory {
  HEALTH = 'health',
  FITNESS = 'fitness',
  LEARNING = 'learning',
  PRODUCTIVITY = 'productivity',
  MINDFULNESS = 'mindfulness',
  SOCIAL = 'social',
  ENTERTAINMENT = 'entertainment',
  FINANCE = 'finance',
  WORK = 'work',
  UNIVERSITY = 'university',
  PERSONAL = 'personal',
  OTHER = 'other',
}

/**
 * Habit status - current state of the habit
 */
export enum HabitStatus {
  ACTIVE = 'active',
  PAUSED = 'paused',
  COMPLETED = 'completed',
  ABANDONED = 'abandoned',
  ARCHIVED = 'archived',
}

/**
 * Habit difficulty level - determines XP and effort required
 */
export enum HabitDifficulty {
  VERY_EASY = 'very_easy',
  EASY = 'easy',
  MEDIUM = 'medium',
  HARD = 'hard',
  VERY_HARD = 'very_hard',
}

/**
 * Habit type - determines how the habit is tracked and displayed
 */
export enum HabitType {
  BOOLEAN = 'boolean',        // Simple yes/no completion
  COUNTER = 'counter',        // Track quantity (e.g., 8/8 glasses of water)
  TIME = 'time',              // Track time in minutes (e.g., 30 min meditation)
  DISTANCE = 'distance',      // Track distance in km (e.g., 5km run)
  QUANTITY = 'quantity',      // Track numeric quantity with custom unit (e.g., pages read)
  CUSTOM = 'custom',          // Custom tracking type
}

/**
 * Energy level required for a habit
 */
export enum EnergyLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

// ============================================================================
// MAIN INTERFACES
// ============================================================================

/**
 * Core Habit interface - represents a single habit with all tracking data
 *
 * This is the primary interface for habit management across NARR OS.
 * It supports multiple tracking types, gamification, and integration with
 * the personal development ecosystem.
 */
export interface Habit {
  // ========== IDENTIFICATION ==========
  /** Unique habit identifier */
  id: string;
  /** User who owns this habit */
  userId: string;

  // ========== BASIC INFORMATION ==========
  /** Habit name/title */
  title: string;
  /** Optional detailed description */
  description?: string;
  /** Emoji representing the habit */
  emoji?: string;
  /** Color for visual representation (hex) */
  color: string;

  // ========== CATEGORIZATION & STATUS ==========
  /** Category classifying the habit */
  category: HabitCategory;
  /** Current status of the habit */
  status: HabitStatus;
  /** Difficulty level */
  difficulty: HabitDifficulty;
  /** Energy level required */
  energyRequired: EnergyLevel;

  // ========== TRACKING TYPE & CONFIGURATION ==========
  /** Type of habit tracking */
  type: HabitType;
  /** Daily goal/target value (for counter, time, distance, quantity types) */
  dailyGoal?: number;
  /** Weekly goal/target value (for counter, time, distance, quantity types) */
  weeklyGoal?: number;
  /** Unit of measurement (e.g., "glasses", "minutes", "km", "pages") */
  unit?: string;

  // ========== FREQUENCY & SCHEDULE ==========
  /** How often the habit should be performed */
  frequency: HabitFrequency;
  /** Specific days of week for CUSTOM frequency (0=Mon, 6=Sun) */
  customDays?: number[];
  /** Suggested time to complete habit (HH:mm format) */
  suggestedTime?: string;

  // ========== DATE TRACKING ==========
  /** When the habit was started */
  startDate: Date;
  /** Target completion date (optional goal) */
  targetDate?: Date;
  /** When the habit was paused */
  pausedAt?: Date;
  /** When the habit was completed */
  completedAt?: Date;
  /** Last date this habit was logged */
  lastLoggedDate?: Date;

  // ========== STREAK & STATISTICS ==========
  /** Current consecutive days completed */
  currentStreak: number;
  /** Best streak achieved */
  longestStreak: number;
  /** Total number of times completed */
  totalCompleted: number;
  /** Overall completion rate as percentage (0-100) */
  completionRate: number;

  // ========== REMINDERS & NOTIFICATIONS ==========
  /** Whether reminders are enabled */
  reminderEnabled: boolean;
  /** Suggested time for reminders (HH:mm format) */
  reminderTime?: string;

  // ========== GAMIFICATION ==========
  /** Experience points awarded per completion */
  xpReward: number;
  /** Coins awarded per completion */
  coinsReward: number;
  /** Life Score impact per completion (can be negative) */
  lifeScoreImpact: number;
  /** Achievement unlocked by completing this habit */
  achievementUnlock?: string;

  // ========== INTEGRATIONS ==========
  /** Optional objective ID this habit relates to */
  targetObjectiveId?: string;
  /** Optional task IDs created from this habit */
  linkedTaskIds?: string[];

  // ========== METADATA ==========
  /** Optional notes about the habit */
  notes?: string;
  /** When the habit was created */
  createdAt: Date;
  /** When the habit was last updated */
  updatedAt: Date;
  /** Soft delete timestamp */
  deletedAt?: Date;
}

/**
 * Habit log entry - records a single day's habit completion
 *
 * Each entry represents a day's tracking for a specific habit.
 * The value field adapts based on habit type.
 */
export interface HabitLog {
  /** Unique log identifier */
  id: string;
  /** The habit being logged */
  habitId: string;
  /** The user who logged this */
  userId: string;
  /** Date of this log entry */
  date: Date;
  /** Whether habit was completed on this date */
  completed: boolean;
  /** Value logged (quantity, time, distance, etc.) */
  value?: number;
  /** Optional notes about the completion */
  notes?: string;
  /** XP earned from this log */
  xpEarned?: number;
  /** Coins earned from this log */
  coinsEarned?: number;
  /** Life Score earned from this log */
  lifeScoreEarned?: number;
  /** When this log was created */
  createdAt: Date;
  /** When this log was last updated */
  updatedAt: Date;
}

/**
 * Comprehensive habit statistics
 */
export interface HabitStatistics {
  /** The habit this statistics belong to */
  habitId: string;
  /** Total number of days this habit was logged */
  totalLogged: number;
  /** Current consecutive day streak */
  currentStreak: number;
  /** Longest streak ever achieved */
  longestStreak: number;
  /** Overall completion rate (0-100) */
  completionRate: number;
  /** Completion data by day of week (0=Monday, 6=Sunday) */
  weeklyCompletion: Record<number, number>;
  /** Completion data by day of month */
  monthlyCompletion: Record<number, number>;
  /** Average value per completion (for measurable habits) */
  averageValue?: number;
  /** Best value achieved */
  bestValue?: number;
  /** Worst value achieved */
  worstValue?: number;
  /** Total combined value (for measurable habits) */
  totalValue?: number;
  /** Hour-by-hour completion pattern (0-23) */
  hourlyPattern?: Record<number, number>;
  /** Best performing day (0=Monday, 6=Sunday) */
  bestDay?: number;
  /** Best performing time of day */
  bestTime?: string;
  /** Overall trend (improving, stable, declining) */
  trend: 'improving' | 'stable' | 'declining';
}

/**
 * Single habit progress entry
 */
export interface HabitProgress {
  /** The habit being tracked */
  habitId: string;
  /** Date of this progress entry */
  date: Date;
  /** Whether completed on this date */
  completed: boolean;
  /** Value logged on this date */
  value?: number;
  /** Current streak on this date */
  streak: number;
}

/**
 * Contribution calendar entry (for GitHub-style visualization)
 */
export interface ContributionDay {
  /** Date of this contribution day */
  date: Date;
  /** Number of contributions/completions */
  count: number;
  /** How many habits were completed */
  habitsCompleted: number;
  /** Total habits scheduled */
  habitsScheduled: number;
}

/**
 * AI-generated recommendation for the user
 */
export interface HabitRecommendation {
  /** Unique recommendation ID */
  id: string;
  /** Type of recommendation */
  type: 'suggest_new' | 'missing_category' | 'motivation' | 'schedule' | 'streak';
  /** Priority level */
  priority: 'low' | 'medium' | 'high';
  /** The recommendation message */
  message: string;
  /** Why this recommendation was made */
  reason: string;
  /** Suggested action */
  suggestedAction?: {
    action: 'create_habit' | 'adjust_time' | 'complete_habit';
    habitId?: string;
    data?: Record<string, any>;
  };
  /** When this recommendation was generated */
  generatedAt: Date;
}

/**
 * AI insights based on user's habit data
 */
export interface HabitInsights {
  /** Most completed habit category */
  topCategory?: HabitCategory;
  /** Best performing time of day */
  peakProductivityTime?: string;
  /** Habits with declining performance */
  decliningHabits: string[];
  /** Habits with improving performance */
  improvingHabits: string[];
  /** Current motivation level (0-100) */
  motivationLevel: number;
  /** Recommendations for the user */
  recommendations: HabitRecommendation[];
  /** Overall habit health (0-100) */
  habitHealth: number;
}

// ============================================================================
// FORM INTERFACES
// ============================================================================

/**
 * Create habit request - all fields needed to create a new habit
 */
export interface CreateHabitRequest {
  // Basic information
  title: string;
  description?: string;
  emoji?: string;
  color: string;

  // Type and tracking
  type: HabitType;
  dailyGoal?: number;
  weeklyGoal?: number;
  unit?: string;

  // Categorization
  category: HabitCategory;
  difficulty: HabitDifficulty;
  energyRequired?: EnergyLevel;

  // Scheduling
  frequency: HabitFrequency;
  customDays?: number[];
  suggestedTime?: string;
  reminderTime?: string;
  reminderEnabled?: boolean;

  // Dates
  startDate?: Date;
  targetDate?: Date;

  // Gamification
  xpReward?: number;
  coinsReward?: number;
  lifeScoreImpact?: number;

  // Integrations
  targetObjectiveId?: string;

  // Other
  notes?: string;
}

/**
 * Update habit request - any field can be updated
 */
export interface UpdateHabitRequest {
  // Basic information
  title?: string;
  description?: string;
  emoji?: string;
  color?: string;

  // Type and tracking
  type?: HabitType;
  dailyGoal?: number;
  weeklyGoal?: number;
  unit?: string;

  // Categorization
  category?: HabitCategory;
  difficulty?: HabitDifficulty;
  energyRequired?: EnergyLevel;
  status?: HabitStatus;

  // Scheduling
  frequency?: HabitFrequency;
  customDays?: number[];
  suggestedTime?: string;
  reminderTime?: string;
  reminderEnabled?: boolean;

  // Dates
  targetDate?: Date;
  pausedAt?: Date;
  completedAt?: Date;

  // Gamification
  xpReward?: number;
  coinsReward?: number;
  lifeScoreImpact?: number;

  // Integrations
  targetObjectiveId?: string;
  linkedTaskIds?: string[];

  // Other
  notes?: string;
  [key: string]: any;
}

/**
 * Log habit entry request - records a single day's completion
 */
export interface LogHabitRequest {
  /** Whether the habit was completed */
  completed: boolean;
  /** Optional value logged (for counter, time, distance, quantity types) */
  value?: number;
  /** Optional notes about the completion */
  notes?: string;
}

// ============================================================================
// FILTER & SORT INTERFACES
// ============================================================================

/**
 * Habit filter criteria for searching and filtering habits
 */
export interface HabitFilter {
  /** Filter by status */
  status?: HabitStatus[];
  /** Filter by category */
  category?: HabitCategory[];
  /** Filter by frequency */
  frequency?: HabitFrequency[];
  /** Filter by difficulty */
  difficulty?: HabitDifficulty[];
  /** Filter by type */
  type?: HabitType[];
  /** Search by title or description */
  search?: string;
  /** Filter by energy level */
  energyLevel?: EnergyLevel[];
  /** Filter by streak (minimum) */
  minStreak?: number;
  /** Filter by completion rate */
  minCompletionRate?: number;
}

/**
 * Habit sort options for ordering habits
 */
export type HabitSortBy =
  | 'createdAt'
  | 'updatedAt'
  | 'currentStreak'
  | 'longestStreak'
  | 'completionRate'
  | 'title'
  | 'difficulty'
  | 'category'
  | 'xpReward'
  | 'lifeScoreImpact';

export interface HabitSort {
  /** Field to sort by */
  by: HabitSortBy;
  /** Sort order */
  order: 'asc' | 'desc';
}

// ============================================================================
// STATISTICS INTERFACES
// ============================================================================

/**
 * Daily habit summary - aggregates all habits for a single day
 */
export interface DailyHabitSummary {
  /** Date of this summary */
  date: Date;
  /** Total habits scheduled for this day */
  totalHabits: number;
  /** Number of habits completed */
  completedHabits: number;
  /** Completion rate for the day (0-100) */
  completionRate: number;
  /** XP earned this day */
  xpEarned: number;
  /** Coins earned this day */
  coinsEarned: number;
  /** Life Score earned this day */
  lifeScoreEarned: number;
  /** Detailed per-habit data */
  habits: {
    habitId: string;
    title: string;
    completed: boolean;
    value?: number;
    xpEarned?: number;
  }[];
}

/**
 * Weekly habit summary - aggregates data across a week
 */
export interface WeeklyHabitSummary {
  /** Start date of the week */
  startDate: Date;
  /** End date of the week */
  endDate: Date;
  /** Daily summaries for each day */
  dailyData: DailyHabitSummary[];
  /** Average completion rate across the week */
  averageCompletion: number;
  /** Total habits completed this week */
  totalCompleted: number;
  /** Total habit logs this week */
  totalLogged: number;
  /** Best day of the week */
  bestDay: number;
  /** Total XP earned this week */
  totalXp: number;
}

/**
 * Monthly habit summary - aggregates data across a month
 */
export interface MonthlyHabitSummary {
  /** Month number (1-12) */
  month: number;
  /** Year */
  year: number;
  /** Daily summaries for each day of the month */
  dailyData: Record<number, DailyHabitSummary>;
  /** Average completion rate for the month */
  averageCompletion: number;
  /** Habits that achieved new streak records */
  streakAchievements: Habit[];
  /** Total XP earned this month */
  totalXp: number;
  /** Growth vs previous month (%) */
  monthGrowth?: number;
}

// ============================================================================
// RESPONSE INTERFACES
// ============================================================================

/**
 * Paginated habit list response
 */
export interface HabitListResponse {
  /** Array of habits */
  habits: Habit[];
  /** Total number of habits available */
  total: number;
  /** Current page number */
  page: number;
  /** Items per page */
  pageSize: number;
  /** Total number of pages */
  totalPages: number;
}

/**
 * Detailed habit response with all related data
 */
export interface HabitDetailResponse {
  /** The habit */
  habit: Habit;
  /** Comprehensive statistics */
  statistics: HabitStatistics;
  /** Recent log entries */
  recentLogs: HabitLog[];
  /** Week's progress */
  weekProgress: HabitProgress[];
  /** AI-generated insights */
  insights?: HabitInsights;
}

/**
 * Dashboard habits response with aggregated data
 */
export interface HabitsDashboardResponse {
  /** All active habits */
  activeHabits: Habit[];
  /** Summary statistics */
  todaysSummary: DailyHabitSummary;
  /** This week's data */
  weekSummary: WeeklyHabitSummary;
  /** This month's data */
  monthSummary: MonthlyHabitSummary;
  /** Contribution calendar data */
  contributions: ContributionDay[];
  /** AI insights and recommendations */
  insights: HabitInsights;
  /** XP and gamification data */
  gamification: {
    totalXp: number;
    totalCoins: number;
    totalLifeScore: number;
    level: number;
    nextLevelXp: number;
  };
}

/**
 * Batch log response for logging multiple habits
 */
export interface BatchLogResponse {
  /** Successfully logged habits */
  successful: HabitLog[];
  /** Failed logs with errors */
  failed: {
    habitId: string;
    error: string;
  }[];
  /** Total XP earned */
  totalXpEarned: number;
  /** Total coins earned */
  totalCoinsEarned: number;
}
