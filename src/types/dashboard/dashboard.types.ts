/**
 * @file dashboard.types.ts
 * @description Tipos e interfaces para el Dashboard integrado
 */

// ============= MÉTRICAS PRINCIPALES =============

export interface DashboardMetrics {
  lifeScore: number;
  xpTotal: number;
  dailyStreak: number;
}

// ============= RESUMEN DE TAREAS =============

export interface TasksSummary {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
  overdue: number;
  highPriority: number;
  dueToday: number;
  completionPercentage: number;
}

// ============= RESUMEN DE HÁBITOS =============

export interface HabitsSummary {
  todayHabits: number;
  completed: number;
  pending: number;
  currentStreak: number;
  weeklyCompletion: number;
  xpEarned: number;
  lifeScoreContribution: number;
}

// ============= RESUMEN DE CALENDARIO =============

export interface CalendarEvent {
  id: string;
  title: string;
  startTime: Date;
  endTime: Date;
  module: string;
}

export interface CalendarSummary {
  nextEvent: CalendarEvent | null;
  eventsToday: CalendarEvent[];
  hoursOccupied: number;
  timeFree: number;
  upcomingMeeting: CalendarEvent | null;
  upcomingPayment: CalendarEvent | null;
  upcomingClass: CalendarEvent | null;
  upcomingHabit: CalendarEvent | null;
}

// ============= RESUMEN DE FINANZAS =============

export interface FinanceSummary {
  netWorth: number;
  availableMoney: number;
  monthlyBalance: number;
  totalIncome: number;
  totalExpenses: number;
  savingsAmount: number;
  savingsGoal: number;
  savingsPercentage: number;
  investments: number;
  debts: number;
  monthToDateBalance: number;
}

// ============= RESUMEN DE CRM =============

export interface CRMSummary {
  activeClients: number;
  pendingFollowUps: number;
  scheduledMeetings: number;
  newClients: number;
  monthlyRevenue: number;
}

// ============= RESUMEN DE UNIVERSIDAD =============

export interface UniversitySummary {
  activeCourses: number;
  nextClass: {
    subject: string;
    date: Date;
    time: string;
  } | null;
  nextExam: {
    subject: string;
    date: Date;
  } | null;
  nextWorkshop: {
    subject: string;
    date: Date;
  } | null;
  pendingForums: number;
  overallGPA: number;
}

// ============= RESUMEN DE KNOWLEDGE HUB =============

export interface KnowledgeHubSummary {
  recentNotes: Array<{
    id: string;
    title: string;
    createdAt: Date;
  }>;
  recentDocuments: Array<{
    id: string;
    title: string;
    createdAt: Date;
  }>;
  recentNotes2: Array<{
    id: string;
    title: string;
    createdAt: Date;
  }>;
  totalNotes: number;
  totalDocuments: number;
}

// ============= ACTIVIDAD RECIENTE =============

export type ActivityType =
  | 'task_completed'
  | 'habit_recorded'
  | 'expense_registered'
  | 'income_registered'
  | 'event_created'
  | 'document_uploaded'
  | 'client_added'
  | 'note_created';

export interface Activity {
  id: string;
  type: ActivityType;
  module: string;
  description: string;
  emoji: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

export interface ActivitySummary {
  activities: Activity[];
  totalToday: number;
}

// ============= DATOS COMPLETOS DEL DASHBOARD =============

export interface DashboardData {
  tasks: TasksSummary;
  habits: HabitsSummary;
  calendar: CalendarSummary;
  finance: FinanceSummary;
  crm: CRMSummary;
  university: UniversitySummary;
  knowledgeHub: KnowledgeHubSummary;
  activities: ActivitySummary;
}

// ============= ESTADO DEL DASHBOARD =============

export interface DashboardState {
  data: DashboardData | null;
  metrics: DashboardMetrics | null;
  loading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  isRefreshing: boolean;
}

// ============= OPCIONES DE CARGA =============

export interface LoadOptions {
  useCache?: boolean;
  cacheDuration?: number;
  parallel?: boolean;
}
