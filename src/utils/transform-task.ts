/**
 * @file transform-task.ts
 * @description Convierte datos de snake_case (Supabase) a camelCase (TypeScript)
 */

import type { Task } from '@/types';

export function transformTaskFromDb(dbTask: any): Task {
  if (!dbTask) return null as any;

  return {
    id: dbTask.id,
    userId: dbTask.user_id,
    title: dbTask.title,
    description: dbTask.description || undefined,
    color: dbTask.color || '#0ea5e9',
    isFavorite: dbTask.is_favorite || false,
    type: dbTask.type || 'task',
    status: dbTask.status || 'pending',
    priority: dbTask.priority || 'medium',
    difficulty: dbTask.difficulty || 'medium',
    energyRequired: dbTask.energy_required || 'medium',
    category: dbTask.category || 'personal',
    projectId: dbTask.project_id || undefined,
    createdAt: new Date(dbTask.created_at),
    startDate: dbTask.start_date ? new Date(dbTask.start_date) : undefined,
    due_date: dbTask.due_date ? new Date(dbTask.due_date) : undefined,
    dueTime: dbTask.due_time || undefined,
    completedAt: dbTask.completed_at ? new Date(dbTask.completed_at) : undefined,
    updatedAt: new Date(dbTask.updated_at),
    context: dbTask.context || undefined,
    recurrence: dbTask.recurrence || 'none',
    recurrenceEndDate: dbTask.recurrence_end_date ? new Date(dbTask.recurrence_end_date) : undefined,
    recurrenceCustomDays: dbTask.recurrence_custom_days || undefined,
    estimatedTimeMinutes: dbTask.estimated_time_minutes || 0,
    timeSpentMinutes: dbTask.time_spent_minutes || 0,
    daysOverdue: dbTask.days_overdue || 0,
    completionRate: dbTask.completion_rate || 0,
    aiSummarizedText: dbTask.ai_summarized_text || undefined,
    aiSuggestedPriority: dbTask.ai_suggested_priority || undefined,
    aiSuggestedSubtasks: dbTask.ai_suggested_subtasks || undefined,
    aiEstimatedTime: dbTask.ai_estimated_time || undefined,
    xpReward: dbTask.xp_reward || 0,
    coinsReward: dbTask.coins_reward || 0,
    achievementUnlock: dbTask.achievement_unlock || undefined,
    lifeScoreImpact: dbTask.life_score_impact || {},
    deletedAt: dbTask.deleted_at ? new Date(dbTask.deleted_at) : undefined,
  };
}

export function transformTasksFromDb(dbTasks: any[]): Task[] {
  if (!Array.isArray(dbTasks)) return [];
  return dbTasks.map(transformTaskFromDb);
}

export function transformTaskToDb(data: any): any {
  if (!data) return {};

  const result: any = {};

  // Mapeo directo de camelCase a snake_case
  // Solo incluye valores que NO sean undefined o null
  const fieldMap: Record<string, string> = {
    id: 'id',
    userId: 'user_id',
    title: 'title',
    description: 'description',
    color: 'color',
    isFavorite: 'is_favorite',
    type: 'type',
    status: 'status',
    priority: 'priority',
    difficulty: 'difficulty',
    energyRequired: 'energy_required',
    category: 'category',
    projectId: 'project_id',
    startDate: 'start_date',
    due_date: 'due_date',
    dueTime: 'due_time',
    completedAt: 'completed_at',
    context: 'context',
    recurrence: 'recurrence',
    recurrenceEndDate: 'recurrence_end_date',
    recurrenceCustomDays: 'recurrence_custom_days',
    estimatedTimeMinutes: 'estimated_time_minutes',
    timeSpentMinutes: 'time_spent_minutes',
    daysOverdue: 'days_overdue',
    completionRate: 'completion_rate',
    xpReward: 'xp_reward',
    coinsReward: 'coins_reward',
    lifeScoreImpact: 'life_score_impact',
  };

  // Iterar sobre los datos y transformar
  for (const [camelKey, snakeKey] of Object.entries(fieldMap)) {
    if (camelKey in data) {
      const value = data[camelKey];
      // Solo incluir si no es undefined o null
      if (value !== undefined && value !== null) {
        result[snakeKey] = value;
      }
    }
  }

  // Si hay campos que no están en el mapeo, incluirlos directamente
  // Esto es para manejar cualquier campo extra que pudiera haber
  for (const [key, value] of Object.entries(data)) {
    if (!(key in fieldMap) && value !== undefined && value !== null) {
      // Si ya empieza con snake_case, dejarlo como está
      result[key] = value;
    }
  }

  return result;
}
