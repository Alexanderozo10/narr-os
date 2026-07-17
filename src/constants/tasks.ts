/**
 * @file tasks.ts
 * @description Constants, defaults, and configurations for Task Management System
 */

import { TaskStatus, TaskPriority, DifficultyLevel, EnergyLevel, TaskCategory, TaskContext, RecurrenceType } from '@/types/task';

// ============================================================================
// PRIORITY CONFIGURATION
// ============================================================================

export const PRIORITY_CONFIG = {
  [TaskPriority.CRITICAL]: {
    icon: '🔴',
    label: 'Crítica',
    color: '#ef4444',
    bgColor: '#fee2e2',
    borderColor: '#fecaca',
    value: 5,
  },
  [TaskPriority.HIGH]: {
    icon: '🟠',
    label: 'Alta',
    color: '#f59e0b',
    bgColor: '#fef3c7',
    borderColor: '#fde68a',
    value: 4,
  },
  [TaskPriority.MEDIUM]: {
    icon: '🟡',
    label: 'Media',
    color: '#eab308',
    bgColor: '#fef08a',
    borderColor: '#facc15',
    value: 3,
  },
  [TaskPriority.LOW]: {
    icon: '🟢',
    label: 'Baja',
    color: '#22c55e',
    bgColor: '#dcfce7',
    borderColor: '#bbf7d0',
    value: 2,
  },
  [TaskPriority.SOMEDAY]: {
    icon: '⚪',
    label: 'Algún día',
    color: '#9ca3af',
    bgColor: '#f3f4f6',
    borderColor: '#e5e7eb',
    value: 1,
  },
};

// ============================================================================
// STATUS CONFIGURATION
// ============================================================================

export const STATUS_CONFIG = {
  [TaskStatus.IDEA]: {
    label: 'Idea',
    color: '#6366f1',
    bgColor: '#e0e7ff',
    icon: '💡',
  },
  [TaskStatus.PENDING]: {
    label: 'Pendiente',
    color: '#f59e0b',
    bgColor: '#fef3c7',
    icon: '⏳',
  },
  [TaskStatus.IN_PROGRESS]: {
    label: 'En Progreso',
    color: '#3b82f6',
    bgColor: '#dbeafe',
    icon: '⚙️',
  },
  [TaskStatus.WAITING]: {
    label: 'En Espera',
    color: '#8b5cf6',
    bgColor: '#f3e8ff',
    icon: '⏸️',
  },
  [TaskStatus.BLOCKED]: {
    label: 'Bloqueada',
    color: '#ef4444',
    bgColor: '#fee2e2',
    icon: '🚫',
  },
  [TaskStatus.COMPLETED]: {
    label: 'Completada',
    color: '#22c55e',
    bgColor: '#dcfce7',
    icon: '✅',
  },
  [TaskStatus.CANCELLED]: {
    label: 'Cancelada',
    color: '#6b7280',
    bgColor: '#f3f4f6',
    icon: '❌',
  },
  [TaskStatus.ARCHIVED]: {
    label: 'Archivada',
    color: '#9ca3af',
    bgColor: '#f9fafb',
    icon: '📦',
  },
};

// ============================================================================
// DIFFICULTY CONFIGURATION
// ============================================================================

export const DIFFICULTY_CONFIG = {
  [DifficultyLevel.VERY_EASY]: {
    label: 'Muy Fácil',
    value: 1,
    icon: '😄',
    color: '#22c55e',
  },
  [DifficultyLevel.EASY]: {
    label: 'Fácil',
    value: 2,
    icon: '🙂',
    color: '#84cc16',
  },
  [DifficultyLevel.MEDIUM]: {
    label: 'Media',
    value: 3,
    icon: '😐',
    color: '#eab308',
  },
  [DifficultyLevel.HARD]: {
    label: 'Difícil',
    value: 4,
    icon: '😰',
    color: '#f97316',
  },
  [DifficultyLevel.VERY_HARD]: {
    label: 'Muy Difícil',
    value: 5,
    icon: '😱',
    color: '#ef4444',
  },
};

// ============================================================================
// ENERGY LEVEL CONFIGURATION
// ============================================================================

export const ENERGY_CONFIG = {
  [EnergyLevel.LOW]: {
    label: 'Baja',
    value: 1,
    icon: '🔋',
    color: '#84cc16',
  },
  [EnergyLevel.MEDIUM]: {
    label: 'Media',
    value: 2,
    icon: '⚡',
    color: '#f59e0b',
  },
  [EnergyLevel.HIGH]: {
    label: 'Alta',
    value: 3,
    icon: '🚀',
    color: '#ef4444',
  },
};

// ============================================================================
// CATEGORY CONFIGURATION
// ============================================================================

export const CATEGORY_CONFIG = {
  [TaskCategory.WORK]: {
    label: 'Trabajo',
    icon: '💼',
    color: '#3b82f6',
    bgColor: '#dbeafe',
  },
  [TaskCategory.PERSONAL]: {
    label: 'Personal',
    icon: '👤',
    color: '#a855f7',
    bgColor: '#f3e8ff',
  },
  [TaskCategory.UNIVERSITY]: {
    label: 'Universidad',
    icon: '🎓',
    color: '#ec4899',
    bgColor: '#fce7f3',
  },
  [TaskCategory.FINANCE]: {
    label: 'Finanzas',
    icon: '💰',
    color: '#22c55e',
    bgColor: '#dcfce7',
  },
  [TaskCategory.CRM]: {
    label: 'CRM',
    icon: '👥',
    color: '#06b6d4',
    bgColor: '#cffafe',
  },
  [TaskCategory.HEALTH]: {
    label: 'Salud',
    icon: '❤️',
    color: '#ef4444',
    bgColor: '#fee2e2',
  },
  [TaskCategory.PROJECT]: {
    label: 'Proyecto',
    icon: '📊',
    color: '#f59e0b',
    bgColor: '#fef3c7',
  },
  [TaskCategory.OTHER]: {
    label: 'Otro',
    icon: '📌',
    color: '#6b7280',
    bgColor: '#f3f4f6',
  },
};

// ============================================================================
// CONTEXT CONFIGURATION
// ============================================================================

export const CONTEXT_CONFIG = {
  [TaskContext.OFFICE]: {
    label: 'Oficina',
    icon: '🏢',
  },
  [TaskContext.HOME]: {
    label: 'Casa',
    icon: '🏠',
  },
  [TaskContext.ON_THE_GO]: {
    label: 'En ruta',
    icon: '🚗',
  },
  [TaskContext.GYM]: {
    label: 'Gimnasio',
    icon: '💪',
  },
  [TaskContext.UNIVERSITY]: {
    label: 'Universidad',
    icon: '🎓',
  },
  [TaskContext.ONLINE]: {
    label: 'Online',
    icon: '💻',
  },
};

// ============================================================================
// RECURRENCE CONFIGURATION
// ============================================================================

export const RECURRENCE_CONFIG = {
  [RecurrenceType.NONE]: {
    label: 'No repetir',
    icon: '⭕',
  },
  [RecurrenceType.DAILY]: {
    label: 'Diario',
    icon: '📅',
  },
  [RecurrenceType.WEEKLY]: {
    label: 'Semanal',
    icon: '📆',
  },
  [RecurrenceType.MONTHLY]: {
    label: 'Mensual',
    icon: '🗓️',
  },
  [RecurrenceType.CUSTOM]: {
    label: 'Personalizado',
    icon: '⚙️',
  },
};

// ============================================================================
// DEFAULT VALUES
// ============================================================================

export const DEFAULT_TASK_VALUES = {
  priority: TaskPriority.MEDIUM,
  category: TaskCategory.PERSONAL,
  status: TaskStatus.PENDING,
  difficulty: DifficultyLevel.MEDIUM,
  energyRequired: EnergyLevel.MEDIUM,
  recurrence: RecurrenceType.NONE,
  color: '#0ea5e9',
  estimatedTimeMinutes: 30,
  xpReward: 10,
  coinsReward: 5,
};

// ============================================================================
// GAMIFICATION REWARDS
// ============================================================================

export const GAMIFICATION_REWARDS = {
  TASK_COMPLETED_EASY: { xp: 10, coins: 5 },
  TASK_COMPLETED_MEDIUM: { xp: 25, coins: 10 },
  TASK_COMPLETED_HARD: { xp: 50, coins: 25 },
  TASK_COMPLETED_VERY_HARD: { xp: 100, coins: 50 },
  TASK_COMPLETED_CRITICAL: { xp: 200, coins: 100 },
  STREAK_3_DAYS: { xp: 50, coins: 25, achievement: 'streak_3_days' },
  STREAK_7_DAYS: { xp: 150, coins: 75, achievement: 'streak_7_days' },
  STREAK_30_DAYS: { xp: 500, coins: 250, achievement: 'streak_30_days' },
};

// ============================================================================
// LIFE SCORE IMPACT
// ============================================================================

export const LIFE_SCORE_IMPACT_MAP = {
  [TaskCategory.WORK]: { productivity: 15, work: 20 },
  [TaskCategory.PERSONAL]: { personal: 20, productivity: 10 },
  [TaskCategory.UNIVERSITY]: { university: 20, personal: 10 },
  [TaskCategory.FINANCE]: { finance: 20, personal: 10 },
  [TaskCategory.CRM]: { work: 20, productivity: 10 },
  [TaskCategory.HEALTH]: { health: 25, personal: 10 },
  [TaskCategory.PROJECT]: { productivity: 25, work: 15 },
  [TaskCategory.OTHER]: { personal: 10 },
};

// ============================================================================
// VIEW TYPES
// ============================================================================

export const VIEW_TYPES = ['list', 'kanban', 'calendar', 'agenda', 'table'] as const;

export const VIEW_LABELS = {
  list: '📋 Lista',
  kanban: '📊 Kanban',
  calendar: '📅 Calendario',
  agenda: '📆 Agenda',
  table: '📈 Tabla',
};

// ============================================================================
// PAGINATION
// ============================================================================

export const PAGINATION = {
  SMALL_PAGE_SIZE: 25,
  DEFAULT_PAGE_SIZE: 50,
  LARGE_PAGE_SIZE: 100,
};

// ============================================================================
// TIME PRESETS
// ============================================================================

export const TIME_PRESETS = {
  TODAY: 0,
  TOMORROW: 1,
  THIS_WEEK: 7,
  NEXT_WEEK: 14,
  THIS_MONTH: 30,
  THIS_QUARTER: 90,
  THIS_YEAR: 365,
};

// ============================================================================
// REMINDER PRESETS
// ============================================================================

export const REMINDER_PRESETS = [
  { label: '15 minutos antes', minutes: 15 },
  { label: '1 hora antes', minutes: 60 },
  { label: '1 día antes', minutes: 1440 },
  { label: '1 semana antes', minutes: 10080 },
];

// ============================================================================
// EMPTY STATES
// ============================================================================

export const EMPTY_STATES = {
  NO_TASKS: {
    icon: '✨',
    title: 'No hay tareas',
    description: 'Crea tu primera tarea para comenzar a ser productivo',
  },
  NO_RESULTS: {
    icon: '🔍',
    title: 'Sin resultados',
    description: 'Intenta cambiar tus filtros',
  },
  NO_OVERDUE: {
    icon: '🎉',
    title: '¡Todo al día!',
    description: 'No tienes tareas vencidas. ¡Excelente!',
  },
};

// ============================================================================
// VALIDATION RULES
// ============================================================================

export const VALIDATION = {
  TITLE_MIN_LENGTH: 1,
  TITLE_MAX_LENGTH: 255,
  DESCRIPTION_MAX_LENGTH: 5000,
  TAG_MAX_LENGTH: 50,
  MAX_TAGS: 20,
  MAX_SUBTASKS: 50,
  MAX_REMINDERS: 5,
  MAX_ATTACHMENTS: 10,
  MAX_FILE_SIZE_MB: 25,
};

// ============================================================================
// ANIMATION CONFIGS
// ============================================================================

export const TASK_ANIMATIONS = {
  TASK_ENTER: {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 },
    transition: { duration: 0.3 },
  },
  TASK_HOVER: {
    scale: 1.02,
    transition: { duration: 0.2 },
  },
  TASK_TAP: {
    scale: 0.98,
    transition: { duration: 0.1 },
  },
};
