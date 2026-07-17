/**
 * @file database.ts
 * @description Tipos TypeScript generados del schema de Supabase
 * Contiene interfaces para todas las tablas principales
 */

// ============================================================================
// MÓDULO: USUARIOS
// ============================================================================

export interface User {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  profile_picture_url: string | null;
  bio: string | null;
  timezone: string;
  language: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface UserSettings {
  id: string;
  user_id: string;
  theme: 'light' | 'dark';
  notifications_enabled: boolean;
  email_notifications: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserPreferences {
  id: string;
  user_id: string;
  preferences: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface UserRole {
  id: string;
  user_id: string;
  role: string;
  created_at: string;
}

export interface UserAuditLog {
  id: string;
  user_id: string;
  action: string;
  details: Record<string, any> | null;
  created_at: string;
}

// ============================================================================
// MÓDULO: TAREAS
// ============================================================================

export interface TaskStatus {
  id: string;
  user_id: string;
  name: string;
  type: 'todo' | 'in_progress' | 'in_review' | 'done';
  color: string;
  position: number;
  created_at: string;
}

export interface TaskPriority {
  id: string;
  user_id: string;
  name: string;
  level: number;
  color: string;
  created_at: string;
}

export interface TaskCategory {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  color: string;
  icon: string | null;
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  category_id: string | null;
  status_id: string | null;
  priority_id: string | null;
  assigned_to: string | null;
  due_date: string | null;
  progress: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface TaskTag {
  id: string;
  user_id: string;
  name: string;
  color: string;
  created_at: string;
}

export interface TaskTagAssignment {
  id: string;
  task_id: string;
  tag_id: string;
  created_at: string;
}

export interface TaskSubtask {
  id: string;
  task_id: string;
  title: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface TaskReminder {
  id: string;
  task_id: string;
  reminder_time: string;
  notified: boolean;
  created_at: string;
}

export interface TaskAttachment {
  id: string;
  task_id: string;
  user_id: string;
  file_url: string;
  file_name: string | null;
  file_type: string | null;
  file_size: number | null;
  uploaded_at: string;
}

// ============================================================================
// MÓDULO: HÁBITOS
// ============================================================================

export interface Habit {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  frequency: 'daily' | 'weekly' | 'monthly';
  color: string;
  icon: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface HabitLog {
  id: string;
  habit_id: string;
  date: string;
  completed: boolean;
  notes: string | null;
  created_at: string;
}

export interface HabitStreak {
  id: string;
  habit_id: string;
  current_streak: number;
  longest_streak: number;
  last_completed_date: string | null;
  updated_at: string;
}

export interface HabitGoal {
  id: string;
  habit_id: string;
  goal_type: string;
  target_value: number;
  current_value: number;
  period: string;
  created_at: string;
}

export interface HabitStatistics {
  id: string;
  habit_id: string;
  month: string;
  completion_rate: number;
  times_completed: number;
  calculated_at: string;
}

// ============================================================================
// MÓDULO: CALENDARIO
// ============================================================================

export interface CalendarEvent {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  start_time: string;
  end_time: string;
  location: string | null;
  event_type: 'event' | 'meeting' | 'deadline';
  color: string;
  is_all_day: boolean;
  is_recurring: boolean;
  recurrence_pattern: string | null;
  recurrence_end_date: string | null;
  reminder_minutes_before: number;
  google_calendar_id: string | null;
  google_calendar_event_id: string | null;
  is_synced: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface CalendarAttendee {
  id: string;
  event_id: string;
  user_id: string | null;
  email: string;
  status: 'pending' | 'accepted' | 'declined';
  response_date: string | null;
  created_at: string;
}

export interface CalendarSyncLog {
  id: string;
  user_id: string;
  sync_type: string;
  status: string;
  last_sync_at: string | null;
  next_sync_at: string | null;
  error_message: string | null;
  created_at: string;
}

// ============================================================================
// MÓDULO: FINANZAS
// ============================================================================

export interface FinancialAccount {
  id: string;
  user_id: string;
  account_type: 'bank' | 'credit_card' | 'cash' | 'investment';
  name: string;
  currency: string;
  balance: number;
  color: string | null;
  icon: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface FinancialCategory {
  id: string;
  user_id: string;
  name: string;
  type: 'income' | 'expense';
  color: string | null;
  icon: string | null;
  is_default: boolean;
  created_at: string;
}

export interface FinancialTransaction {
  id: string;
  user_id: string;
  account_id: string;
  category_id: string | null;
  type: 'income' | 'expense' | 'transfer';
  description: string;
  amount: number;
  date: string;
  merchant: string | null;
  tags: string[];
  notes: string | null;
  receipt_url: string | null;
  recurring: boolean;
  created_at: string;
  updated_at: string;
}

export interface FinancialBudget {
  id: string;
  user_id: string;
  category_id: string | null;
  month: string;
  budget_amount: number;
  alert_threshold: number;
  created_at: string;
  updated_at: string;
}

export interface FinancialSavingsGoal {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  target_amount: number;
  current_amount: number;
  currency: string;
  target_date: string | null;
  priority: 'low' | 'medium' | 'high';
  category: string | null;
  created_at: string;
  updated_at: string;
}

export interface FinancialDebt {
  id: string;
  user_id: string;
  creditor: string;
  description: string | null;
  original_amount: number;
  current_balance: number;
  interest_rate: number | null;
  monthly_payment: number | null;
  start_date: string;
  due_date: string | null;
  is_paid: boolean;
  paid_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface FinancialTransfer {
  id: string;
  user_id: string;
  from_account_id: string;
  to_account_id: string;
  amount: number;
  date: string;
  description: string | null;
  created_at: string;
}

// ============================================================================
// MÓDULO: CRM
// ============================================================================

export interface CRMCompany {
  id: string;
  user_id: string;
  name: string;
  industry: string | null;
  website: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  city: string | null;
  country: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface CRMContact {
  id: string;
  user_id: string;
  company_id: string | null;
  first_name: string;
  last_name: string | null;
  email: string;
  phone: string | null;
  job_title: string | null;
  department: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface CRMVisit {
  id: string;
  user_id: string;
  contact_id: string;
  company_id: string | null;
  visit_type: string;
  date: string;
  duration_minutes: number | null;
  notes: string | null;
  next_follow_up: string | null;
  created_at: string;
}

export interface CRMOpportunity {
  id: string;
  user_id: string;
  company_id: string;
  contact_id: string | null;
  name: string;
  description: string | null;
  value: number | null;
  status: 'prospect' | 'qualified' | 'proposal' | 'negotiation' | 'won' | 'lost';
  probability: number;
  estimated_close_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface CRMActivity {
  id: string;
  user_id: string;
  contact_id: string | null;
  company_id: string | null;
  opportunity_id: string | null;
  activity_type: string;
  subject: string;
  description: string | null;
  due_date: string;
  completed_date: string | null;
  priority: 'low' | 'medium' | 'high';
  created_at: string;
}

// ============================================================================
// MÓDULO: UNIVERSIDAD
// ============================================================================

export interface UniversitySubject {
  id: string;
  user_id: string;
  name: string;
  code: string | null;
  credits: number | null;
  semester: number;
  color: string | null;
  created_at: string;
}

export interface UniversityInstructor {
  id: string;
  user_id: string;
  name: string;
  email: string | null;
  phone: string | null;
  office: string | null;
  notes: string | null;
  created_at: string;
}

export interface UniversitySubjectInstructor {
  id: string;
  subject_id: string;
  instructor_id: string;
  created_at: string;
}

export interface UniversitySchedule {
  id: string;
  subject_id: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  classroom: string | null;
  building: string | null;
  created_at: string;
}

export interface UniversityForum {
  id: string;
  subject_id: string;
  title: string;
  content: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface UniversityForumReply {
  id: string;
  forum_id: string;
  content: string;
  created_by: string;
  created_at: string;
}

export interface UniversityWorkshop {
  id: string;
  user_id: string;
  subject_id: string | null;
  name: string;
  date: string;
  time: string;
  location: string | null;
  instructor: string | null;
  notes: string | null;
  created_at: string;
}

export interface UniversityExam {
  id: string;
  user_id: string;
  subject_id: string;
  exam_type: string | null;
  date: string;
  time: string | null;
  location: string | null;
  weight: number | null;
  score: number | null;
  max_score: number | null;
  created_at: string;
}

export interface UniversityNote {
  id: string;
  user_id: string;
  subject_id: string;
  title: string;
  content: string;
  date: string;
  created_at: string;
  updated_at: string;
}

export interface UniversityGradeAverage {
  id: string;
  user_id: string;
  subject_id: string;
  average_grade: number;
  calculated_at: string;
}

export interface UniversityFile {
  id: string;
  user_id: string;
  subject_id: string;
  file_name: string;
  file_url: string;
  file_type: string | null;
  file_size: number | null;
  uploaded_at: string;
}

// ============================================================================
// MÓDULO: KNOWLEDGE HUB
// ============================================================================

export interface KnowledgeDocument {
  id: string;
  user_id: string;
  title: string;
  content: string;
  document_type: string | null;
  source_url: string | null;
  is_archived: boolean;
  created_at: string;
  updated_at: string;
}

export interface KnowledgeNote {
  id: string;
  user_id: string;
  title: string;
  content: string;
  color: string | null;
  is_pinned: boolean;
  created_at: string;
  updated_at: string;
}

export interface KnowledgeTag {
  id: string;
  user_id: string;
  name: string;
  color: string | null;
  created_at: string;
}

export interface KnowledgeTagAssignment {
  id: string;
  document_id: string;
  tag_id: string;
  created_at: string;
}

// ============================================================================
// MÓDULO: GAMIFICACIÓN
// ============================================================================

export interface GamificationLevel {
  id: string;
  user_id: string;
  level: number;
  total_xp: number;
  xp_for_next_level: number | null;
  updated_at: string;
}

export interface GamificationAchievement {
  id: string;
  name: string;
  description: string | null;
  icon: string | null;
  xp_reward: number;
  criteria: Record<string, any>;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  created_at: string;
}

export interface GamificationUserAchievement {
  id: string;
  user_id: string;
  achievement_id: string;
  unlocked_at: string;
}

export interface GamificationMission {
  id: string;
  name: string;
  description: string | null;
  mission_type: string;
  xp_reward: number;
  criteria: Record<string, any>;
  start_date: string;
  end_date: string;
  created_at: string;
}

export interface GamificationUserMission {
  id: string;
  user_id: string;
  mission_id: string;
  progress: number;
  completed_at: string | null;
  started_at: string;
}

export interface GamificationLifeScore {
  id: string;
  user_id: string;
  health: number;
  productivity: number;
  relationships: number;
  finances: number;
  learning: number;
  overall_score: number;
  updated_at: string;
}

// ============================================================================
// MÓDULO: IA
// ============================================================================

export interface AIConversation {
  id: string;
  user_id: string;
  title: string;
  model: string;
  conversation_type: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface AIMessage {
  id: string;
  conversation_id: string;
  role: 'user' | 'assistant';
  content: string;
  tokens_used: number | null;
  created_at: string;
}

export interface AIRecommendation {
  id: string;
  user_id: string;
  recommendation_type: string;
  title: string;
  description: string | null;
  priority: 'low' | 'medium' | 'high';
  confidence_score: number;
  accepted: boolean;
  created_at: string;
}

export interface AIAutomation {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  trigger: Record<string, any>;
  action: Record<string, any>;
  is_active: boolean;
  last_run_at: string | null;
  run_count: number;
  created_at: string;
  updated_at: string;
}

// ============================================================================
// TIPOS UTILITARIOS
// ============================================================================

export type Database = {
  public: {
    Tables: {
      users: { Row: User; Insert: Omit<User, 'created_at' | 'updated_at'>; Update: Partial<User> };
      tasks: { Row: Task; Insert: Omit<Task, 'created_at' | 'updated_at'>; Update: Partial<Task> };
      habits: { Row: Habit; Insert: Omit<Habit, 'created_at' | 'updated_at'>; Update: Partial<Habit> };
      // ... agregar más según necesites
    };
  };
};
