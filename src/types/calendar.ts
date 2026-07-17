/**
 * @file calendar.ts
 * @description Complete TypeScript types for Intelligent Calendar Center
 */

// ============================================================================
// ENUMS
// ============================================================================

export enum EventType {
  MEETING = 'meeting',           // Reunión
  TASK = 'task',                 // Tarea
  HABIT = 'habit',               // Hábito
  FINANCE = 'finance',           // Evento financiero
  UNIVERSITY = 'university',     // Evento académico
  PERSONAL = 'personal',         // Personal
  WORK = 'work',                 // Trabajo
  OTHER = 'other',
}

export enum EventStatus {
  SCHEDULED = 'scheduled',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export enum EventPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent',
}

export enum RecurrencePattern {
  NONE = 'none',
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
  YEARLY = 'yearly',
  CUSTOM = 'custom',
}

export enum ViewMode {
  MONTH = 'month',
  WEEK = 'week',
  DAY = 'day',
  AGENDA = 'agenda',
  TIMELINE = 'timeline',
  YEAR = 'year',
}

// ============================================================================
// INTERFACES
// ============================================================================

export interface Reminder {
  id: string;
  type: 'notification' | 'email' | 'sms';
  minutesBefore: number; // 15, 30, 60, 1440 (1 día)
  enabled: boolean;
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
}

export interface CalendarEvent {
  id: string;
  userId: string;
  title: string;
  description?: string;
  type: EventType;
  category: string;
  color: string;
  startDate: string; // ISO format
  endDate: string; // ISO format
  isAllDay: boolean;
  startTime?: string; // "09:00"
  endTime?: string; // "10:00"
  location?: string;
  videoCallLink?: string;
  participants: string[]; // emails
  tags: string[];
  priority: EventPriority;
  status: EventStatus;
  recurrence: RecurrencePattern;
  recurrenceEndDate?: string; // ISO format
  recurrenceCustomDays?: number[]; // custom recurrence days
  reminders: Reminder[];
  attachments: Attachment[];
  linkedModuleId?: string; // ID del módulo relacionado (tarea, hábito, etc)
  linkedModuleType?: string; // Tipo de módulo (task, habit, finance, etc)
  isExternalSync?: boolean; // Si viene de Google Calendar, etc
  externalId?: string; // ID en calendario externo
  notes?: string;
  createdAt: string; // ISO format
  updatedAt: string; // ISO format
  deletedAt?: string; // ISO format
}

export interface TimeBlock {
  id: string;
  userId: string;
  name: string;
  color: string;
  icon: string;
  startTime: string; // "09:00"
  endTime: string; // "17:00"
  daysOfWeek: number[]; // 0-6
  description?: string;
  isActive: boolean;
  createdAt: string; // ISO format
  updatedAt: string; // ISO format
}

export interface CalendarSettings {
  userId: string;
  weekStartDay: 0 | 1; // 0=domingo, 1=lunes
  defaultEventDuration: number; // minutos
  defaultReminder: number; // minutos antes
  workHoursStart: string; // "09:00"
  workHoursEnd: string; // "18:00"
  timezone: string; // "America/Bogota"
  theme: 'light' | 'dark';
  timeFormat: '12h' | '24h';
  dateFormat: string;
  createdAt: string; // ISO format
  updatedAt: string; // ISO format
}

export interface EventFilter {
  types?: EventType[];
  categories?: string[];
  statuses?: EventStatus[];
  priorities?: EventPriority[];
  tags?: string[];
  dateRange?: {
    from: string; // ISO format
    to: string; // ISO format
  };
  searchQuery?: string;
  participants?: string[];
}

export interface CalendarState {
  events: CalendarEvent[];
  timeBlocks: TimeBlock[];
  settings: CalendarSettings | null;
  selectedDate: Date;
  viewMode: ViewMode;
  filters: EventFilter;
  isLoading: boolean;
  error: string | null;
  expandedEventId?: string;
}

export interface TimeBlockConfig {
  name: string;
  icon: string;
  startTime: string;
  endTime: string;
  color: string;
  daysOfWeek: number[];
}

export interface CalendarEventInput {
  title: string;
  description?: string;
  type: EventType;
  category: string;
  color: string;
  startDate: string;
  endDate: string;
  isAllDay: boolean;
  startTime?: string;
  endTime?: string;
  location?: string;
  videoCallLink?: string;
  participants?: string[];
  tags?: string[];
  priority: EventPriority;
  status?: EventStatus;
  recurrence?: RecurrencePattern;
  recurrenceEndDate?: string;
  recurrenceCustomDays?: number[];
  reminders?: Reminder[];
  attachments?: Attachment[];
  linkedModuleId?: string;
  linkedModuleType?: string;
  notes?: string;
}

export interface EventsInDateRange {
  date: string;
  events: CalendarEvent[];
}

export interface CalendarStats {
  totalEvents: number;
  completedEvents: number;
  upcomingEvents: number;
  overdueEvents: number;
  eventsByType: Record<EventType, number>;
  eventsByCategory: Record<string, number>;
  eventsByPriority: Record<EventPriority, number>;
}

export interface RecurrenceOption {
  pattern: RecurrencePattern;
  label: string;
  description: string;
}

export interface EventConflict {
  eventId: string;
  conflictingEventId: string;
  startTime: string;
  endTime: string;
  conflictType: 'overlap' | 'adjacent';
}

// ============================================================================
// DEFAULT VALUES
// ============================================================================

export const DEFAULT_CALENDAR_SETTINGS: Omit<CalendarSettings, 'userId' | 'createdAt' | 'updatedAt'> = {
  weekStartDay: 1,
  defaultEventDuration: 60,
  defaultReminder: 30,
  workHoursStart: '09:00',
  workHoursEnd: '18:00',
  timezone: 'America/Bogota',
  theme: 'dark',
  timeFormat: '24h',
  dateFormat: 'dd/MM/yyyy',
};

export const RECURRENCE_OPTIONS: RecurrenceOption[] = [
  {
    pattern: RecurrencePattern.NONE,
    label: 'No se repite',
    description: 'Un evento de una sola vez',
  },
  {
    pattern: RecurrencePattern.DAILY,
    label: 'Diariamente',
    description: 'Todos los días',
  },
  {
    pattern: RecurrencePattern.WEEKLY,
    label: 'Semanalmente',
    description: 'Cada semana',
  },
  {
    pattern: RecurrencePattern.MONTHLY,
    label: 'Mensualmente',
    description: 'Cada mes',
  },
  {
    pattern: RecurrencePattern.YEARLY,
    label: 'Anualmente',
    description: 'Cada año',
  },
  {
    pattern: RecurrencePattern.CUSTOM,
    label: 'Personalizado',
    description: 'Patrón personalizado',
  },
];

export const EVENT_TYPE_COLORS: Record<EventType, string> = {
  [EventType.MEETING]: '#3B82F6',
  [EventType.TASK]: '#8B5CF6',
  [EventType.HABIT]: '#10B981',
  [EventType.FINANCE]: '#F59E0B',
  [EventType.UNIVERSITY]: '#EF4444',
  [EventType.PERSONAL]: '#EC4899',
  [EventType.WORK]: '#06B6D4',
  [EventType.OTHER]: '#6B7280',
};

export const EVENT_PRIORITY_COLORS: Record<EventPriority, string> = {
  [EventPriority.LOW]: '#10B981',
  [EventPriority.MEDIUM]: '#F59E0B',
  [EventPriority.HIGH]: '#EF4444',
  [EventPriority.URGENT]: '#7C3AED',
};

export const DAYS_OF_WEEK = [
  { value: 0, label: 'Domingo' },
  { value: 1, label: 'Lunes' },
  { value: 2, label: 'Martes' },
  { value: 3, label: 'Miércoles' },
  { value: 4, label: 'Jueves' },
  { value: 5, label: 'Viernes' },
  { value: 6, label: 'Sábado' },
];

export const MONTHS_IN_SPANISH = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];

export const DAYS_IN_SPANISH = [
  'Domingo',
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
];

// ============================================================================
// MODULE-SPECIFIC EVENTS
// ============================================================================

export interface TaskEvent extends CalendarEvent {
  linkedModuleType: 'task';
  linkedModuleId: string;
  taskStatus?: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  taskPriority?: 'low' | 'medium' | 'high' | 'urgent';
}

export interface HabitEvent extends CalendarEvent {
  linkedModuleType: 'habit';
  linkedModuleId: string;
  habitName: string;
  isCompleted?: boolean;
  currentStreak?: number;
}

export interface FinanceEvent extends CalendarEvent {
  linkedModuleType: 'finance';
  linkedModuleId: string;
  amount?: number;
  eventSubType?: 'payment' | 'income' | 'savings' | 'expense';
}

export interface UniversityEvent extends CalendarEvent {
  linkedModuleType: 'university';
  linkedModuleId: string;
  eventSubType?: 'class' | 'exam' | 'workshop' | 'assignment';
  subject?: string;
  classroom?: string;
}

export interface CRMEvent extends CalendarEvent {
  linkedModuleType: 'crm';
  linkedModuleId: string;
  clientName?: string;
  eventSubType?: 'meeting' | 'call' | 'visit' | 'followup';
}

export interface ObjectiveEvent extends CalendarEvent {
  linkedModuleType: 'objective';
  linkedModuleId: string;
  objectiveTitle?: string;
  progress?: number;
}

export interface ModuleIntegrationSettings {
  userId: string;
  tasks: boolean;
  habits: boolean;
  finance: boolean;
  university: boolean;
  crm: boolean;
  objectives: boolean;
  autoSync: boolean;
  lastSyncDate?: string; // ISO format
  createdAt?: string;
  updatedAt?: string;
}

// ============================================================================
// MODULE TYPE DEFINITION
// ============================================================================

export type LinkedModuleType = 'task' | 'habit' | 'finance' | 'university' | 'crm' | 'objective';

export const MODULE_COLORS: Record<LinkedModuleType, string> = {
  task: '#8B5CF6',
  habit: '#10B981',
  finance: '#F59E0B',
  university: '#EF4444',
  crm: '#F59E0B',
  objective: '#8B5CF6',
};

export const MODULE_LABELS: Record<LinkedModuleType, string> = {
  task: 'Tarea',
  habit: 'Hábito',
  finance: 'Finanzas',
  university: 'Universidad',
  crm: 'Trabajo',
  objective: 'Objetivo',
};

export const MODULE_ICONS: Record<LinkedModuleType, string> = {
  task: '📝',
  habit: '🎯',
  finance: '💰',
  university: '📚',
  crm: '👥',
  objective: '🎯',
};

export const MODULE_DESCRIPTIONS: Record<LinkedModuleType, string> = {
  task: 'Tarea vinculada',
  habit: 'Hábito completado',
  finance: 'Movimiento financiero',
  university: 'Evento académico',
  crm: 'Evento de trabajo',
  objective: 'Objetivo',
};
