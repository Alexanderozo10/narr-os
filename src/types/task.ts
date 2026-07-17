/**
 * @file task.ts
 * @description Complete TypeScript types for Task Management System
 */

// ============================================================================
// ENUMS
// ============================================================================

export enum TaskStatus {
  IDEA = 'idea',
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  WAITING = 'waiting',
  BLOCKED = 'blocked',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  ARCHIVED = 'archived',
}

export enum TaskPriority {
  CRITICAL = 'critical', // 🔴
  HIGH = 'high', // 🟠
  MEDIUM = 'medium', // 🟡
  LOW = 'low', // 🟢
  SOMEDAY = 'someday', // ⚪
}

export enum DifficultyLevel {
  VERY_EASY = 'very_easy',
  EASY = 'easy',
  MEDIUM = 'medium',
  HARD = 'hard',
  VERY_HARD = 'very_hard',
}

export enum EnergyLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

export enum TaskCategory {
  WORK = 'work',
  PERSONAL = 'personal',
  UNIVERSITY = 'university',
  FINANCE = 'finance',
  CRM = 'crm',
  HEALTH = 'health',
  PROJECT = 'project',
  OTHER = 'other',
}

export enum TaskContext {
  OFFICE = 'office',
  HOME = 'home',
  ON_THE_GO = 'on_the_go',
  GYM = 'gym',
  UNIVERSITY = 'university',
  ONLINE = 'online',
}

export enum TaskType {
  TASK = 'task',
  PROJECT = 'project',
  OBJECTIVE = 'objective',
  EVENT = 'event',
  MEETING = 'meeting',
  CALL = 'call',
  PURCHASE = 'purchase',
  PAYMENT = 'payment',
  STUDY = 'study',
  COMMERCIAL_VISIT = 'commercial_visit',
  EMAIL = 'email',
  OTHER = 'other',
}

export enum RecurrenceType {
  NONE = 'none',
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
  CUSTOM = 'custom',
}

export enum ReminderType {
  DAYS_BEFORE = 'days_before',
  DAY_BEFORE = 'day_before',
  HOUR_BEFORE = 'hour_before',
  MINUTES_BEFORE = 'minutes_before',
}

export enum NotificationMethod {
  PUSH = 'push',
  EMAIL = 'email',
  GOOGLE_CALENDAR = 'google_calendar',
  SMS = 'sms',
}

// ============================================================================
// MAIN INTERFACES
// ============================================================================

/**
 * Core Task interface
 */
export interface Task {
  // Identifier
  id: string;
  userId: string;

  // Basic information
  title: string;
  description?: string;
  color: string;
  isFavorite: boolean;
  type: TaskType;

  // Status and Priority
  status: TaskStatus;
  priority: TaskPriority;
  difficulty: DifficultyLevel;
  energyRequired: EnergyLevel;

  // Organization
  category: TaskCategory;
  projectId?: string;

  // Dates
  createdAt: Date;
  startDate?: Date;
  due_date?: Date;
  dueTime?: string;
  completedAt?: Date;
  updatedAt: Date;

  // Context
  context?: TaskContext;

  // Recurrence
  recurrence: RecurrenceType;
  recurrenceEndDate?: Date;
  recurrenceCustomDays?: number[];

  // Productivity
  estimatedTimeMinutes?: number;
  timeSpentMinutes: number;

  // Statistics
  daysOverdue: number;
  completionRate: number;

  // AI
  aiSummarizedText?: string;
  aiSuggestedPriority?: TaskPriority;
  aiSuggestedSubtasks?: string[];
  aiEstimatedTime?: number;

  // Gamification
  xpReward: number;
  coinsReward: number;
  achievementUnlock?: string;

  // Life Score
  lifeScoreImpact: Record<string, number>;

  // Soft delete
  deletedAt?: Date;
}

/**
 * Task with relations
 */
export interface TaskWithRelations extends Task {
  tags: TaskTag[];
  subtasks: TaskSubtask[];
  reminders: TaskReminder[];
  checklists: TaskChecklist[];
  attachments: TaskAttachment[];
  comments: TaskComment[];
  dependencies: TaskDependency[];
  relations: TaskRelation;
}

/**
 * Tag for tasks
 */
export interface TaskTag {
  id: string;
  taskId: string;
  tag: string;
  color: string;
}

/**
 * Subtask
 */
export interface TaskSubtask {
  id: string;
  taskId: string;
  title: string;
  description?: string;
  isCompleted: boolean;
  completedAt?: Date;
  orderIndex: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Task Reminder
 */
export interface TaskReminder {
  id: string;
  taskId: string;
  reminderType: ReminderType;
  timeBeforeMinutes: number;
  notificationMethod: NotificationMethod;
  isSent: boolean;
  sentAt?: Date;
}

/**
 * Task Checklist
 */
export interface TaskChecklist {
  id: string;
  taskId: string;
  title: string;
  items: ChecklistItem[];
  completedCount: number;
  totalCount: number;
  orderIndex: number;
  createdAt: Date;
}

export interface ChecklistItem {
  id: string;
  text: string;
  isCompleted: boolean;
  completedAt?: Date;
}

/**
 * Task Attachment
 */
export interface TaskAttachment {
  id: string;
  taskId: string;
  fileUrl: string;
  fileName: string;
  fileType: string;
  fileSize?: number;
  uploadedBy: string;
  uploadedAt: Date;
}

/**
 * Task Comment
 */
export interface TaskComment {
  id: string;
  taskId: string;
  authorId: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

/**
 * Task Dependency
 */
export interface TaskDependency {
  id: string;
  taskId: string;
  dependsOnTaskId: string;
  dependsOnTask?: Task;
}

/**
 * Task Relations to other modules
 */
export interface TaskRelation {
  id: string;
  taskId: string;
  crmClientId?: string;
  universitySubjectId?: string;
  calendarEventId?: string;
  financeExpenseId?: string;
  habitId?: string;
  createdAt: Date;
}

// ============================================================================
// FORM INTERFACES
// ============================================================================

/**
 * Quick task creation (< 10 seconds)
 */
export interface TaskFormQuick {
  title: string;
  due_date?: Date;
  priority: TaskPriority;
  category: TaskCategory;
}

/**
 * Standard task creation
 */
export interface TaskFormStandard extends TaskFormQuick {
  description?: string;
  projectId?: string;
  tags?: string[];
  reminders?: Partial<TaskReminder>[];
  subtasks?: Partial<TaskSubtask>[];
}

/**
 * Advanced task creation (all fields)
 */
export interface TaskFormAdvanced extends TaskFormStandard {
  startDate?: Date;
  dueTime?: string;
  difficulty: DifficultyLevel;
  energyRequired: EnergyLevel;
  context?: TaskContext;
  estimatedTimeMinutes?: number;
  recurrence: RecurrenceType;
  recurrenceEndDate?: Date;
  recurrenceCustomDays?: number[];
  dependencies?: string[];
  relations?: Partial<TaskRelation>;
  xpReward: number;
  coinsReward: number;
  lifeScoreImpact?: Record<string, number>;
}

// ============================================================================
// FILTER & SORT INTERFACES
// ============================================================================

/**
 * Task filter criteria
 */
export interface TaskFilter {
  status?: TaskStatus[];
  priority?: TaskPriority[];
  category?: TaskCategory[];
  projectId?: string[];
  due_date?: {
    from: Date;
    to: Date;
  };
  tags?: string[];
  difficulty?: DifficultyLevel[];
  energyRequired?: EnergyLevel[];
  context?: TaskContext[];
  isFavorite?: boolean;
  isOverdue?: boolean;
  search?: string;
}

/**
 * Saved filter configuration
 */
export interface SavedFilter {
  id: string;
  userId: string;
  name: string;
  description?: string;
  criteria: TaskFilter;
  isDefault: boolean;
  createdAt: Date;
}

/**
 * Task sort options
 */
export type TaskSortBy =
  | 'due_date'
  | 'priority'
  | 'createdAt'
  | 'updatedAt'
  | 'estimatedTime'
  | 'timeSpent'
  | 'title'
  | 'manual';

export interface TaskSort {
  by: TaskSortBy;
  order: 'asc' | 'desc';
}

// ============================================================================
// VIEW INTERFACES
// ============================================================================

/**
 * View type options
 */
export type TaskViewType = 'list' | 'kanban' | 'calendar' | 'agenda' | 'table';

/**
 * View configuration
 */
export interface TaskViewConfig {
  type: TaskViewType;
  filter: TaskFilter;
  sort: TaskSort;
  itemsPerPage: number;
  currentPage: number;
  columnConfig?: Record<string, boolean>; // For table view
}

/**
 * Kanban board configuration
 */
export interface KanbanColumn {
  status: TaskStatus;
  tasks: Task[];
  count: number;
  completedCount: number;
}

// ============================================================================
// STATISTICS INTERFACES
// ============================================================================

/**
 * Task statistics
 */
export interface TaskStatistics {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  overdueTasks: number;
  completionRate: number;
  averageTimeSpent: number;
  estimatedTimeTotal: number;
  actualTimeTotal: number;
  tasksCompletedToday: number;
  streak: number;
  totalXpGenerated: number;
  totalCoinsGenerated: number;
}

/**
 * Daily productivity data
 */
export interface DailyProductivity {
  date: Date;
  tasksCompleted: number;
  timeSpent: number;
  xpEarned: number;
  coinsEarned: number;
  lifeScoreDelta: Record<string, number>;
}

/**
 * Weekly productivity summary
 */
export interface WeeklyProductivity {
  startDate: Date;
  endDate: Date;
  dailyData: DailyProductivity[];
  totalTasksCompleted: number;
  totalTimeSpent: number;
  totalXpEarned: number;
  averageCompletion: number;
  bestDay?: Date;
  productsCategory?: Record<TaskCategory, number>;
}

// ============================================================================
// PAGINATION INTERFACES
// ============================================================================

/**
 * Paginated tasks response
 */
export interface PaginatedTasks {
  data: Task[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// ============================================================================
// FORM STATE INTERFACES
// ============================================================================

/**
 * Task form state
 */
export interface TaskFormState {
  isOpen: boolean;
  mode: 'quick' | 'standard' | 'advanced';
  initialData?: Partial<Task>;
  isLoading: boolean;
  error?: string;
}

/**
 * Task action result
 */
export interface TaskActionResult {
  success: boolean;
  message: string;
  data?: Task | Task[];
  error?: string;
}

// ============================================================================
// API REQUEST/RESPONSE INTERFACES
// ============================================================================

/**
 * Create task request
 */
export interface CreateTaskRequest {
  title: string;
  description?: string;
  due_date?: Date;
  priority: TaskPriority;
  category: TaskCategory;
  color?: string;
  estimatedTimeMinutes?: number;
  projectId?: string;
  tags?: string[];
  reminders?: Omit<TaskReminder, 'id' | 'taskId' | 'isSent' | 'sentAt'>[];
}

/**
 * Update task request
 */
export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  due_date?: Date;
  dueTime?: string;
  timeSpentMinutes?: number;
  [key: string]: any;
}

/**
 * Bulk task update request
 */
export interface BulkUpdateTasksRequest {
  taskIds: string[];
  updates: UpdateTaskRequest;
}

// ============================================================================
// AI INTERFACES
// ============================================================================

/**
 * AI task analysis
 */
export interface TaskAIAnalysis {
  summary: string;
  suggestedPriority: TaskPriority;
  suggestedSubtasks: string[];
  estimatedTimeMinutes: number;
  riskLevel: 'low' | 'medium' | 'high';
  recommendations: string[];
}

/**
 * AI task suggestion
 */
export interface TaskAISuggestion {
  taskId?: string;
  action: 'split' | 'merge' | 'reprioritize' | 'reassign' | 'escalate';
  reason: string;
  impact: string;
}

// ============================================================================
// GAMIFICATION INTERFACES
// ============================================================================

/**
 * Task gamification reward
 */
export interface TaskGamificationReward {
  taskId: string;
  xpAmount: number;
  coinsAmount: number;
  achievementUnlock?: string;
  levelUp?: boolean;
  newLevel?: number;
}

// ============================================================================
// EXPORT/IMPORT INTERFACES
// ============================================================================

/**
 * Task export format
 */
export interface TaskExportData {
  format: 'csv' | 'json' | 'ical';
  tasks: Task[];
  includeAttachments: boolean;
  includeComments: boolean;
}

// ============================================================================
// NOTIFICATION INTERFACES
// ============