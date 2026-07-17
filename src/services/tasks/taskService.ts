/**
 * @file taskService.ts
 * @description Servicio para gestionar tareas en Supabase
 */

import { supabase } from '@/lib/supabase-client';
import { Task } from '@/types/task';

/**
 * Obtener todas las tareas del usuario
 */
export async function getTasks(userId: string): Promise<Task[]> {
  try {
    if (!userId || userId.trim() === '') {
      console.warn('⚠️ getTasks: No valid userId - returning empty (demo mode)');
      return [];
    }

    console.log('📡 Fetching tasks for user:', userId);

    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('❌ Supabase error fetching tasks:', {
        message: error.message || 'No message',
        code: error.code || 'No code',
        details: error.details || 'No details',
        hint: error.hint || 'No hint',
        status: (error as any).status,
      });
      throw error;
    }

    console.log('✅ Tasks fetched successfully:', data?.length || 0, 'tasks');
    return data || [];
  } catch (error: any) {
    console.error('❌ Error fetching tasks:', {
      name: error?.name,
      message: error?.message || 'Unknown error',
      code: error?.code,
      details: error?.details,
      toString: error?.toString?.(),
    });
    return [];
  }
}

/**
 * Crear nueva tarea
 */
export async function createTask(userId: string, task: Omit<Task, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) {
  try {
    // ✅ VALIDACIÓN: title es OBLIGATORIO
    if (!task.title || task.title.trim() === '') {
      const error = new Error('❌ title es obligatorio - debes ingresar un título');
      console.error(error.message);
      throw error;
    }

    console.log('📡 Creando tarea en Supabase para userId:', userId);
    console.log('📝 Datos de la tarea:', {
      title: task.title,
      status: task.status,
      priority: task.priority,
      category: task.category,
    });

    const { data, error } = await supabase
      .from('tasks')
      .insert([
        {
          user_id: userId,
          title: task.title,
          description: task.description || null,
          color: task.color,
          is_favorite: task.isFavorite,
          status: task.status,
          priority: task.priority,
          difficulty: task.difficulty,
          energy_required: task.energyRequired,
          category: task.category,
          project_id: task.projectId || null,
          created_at: new Date(),
          start_date: task.startDate || null,
          due_date: task.due_date || null,
          due_time: task.dueTime || null,
          completed_at: task.completedAt || null,
          updated_at: new Date(),
          context: task.context || null,
          recurrence: task.recurrence,
          recurrence_end_date: task.recurrenceEndDate || null,
          recurrence_custom_days: task.recurrenceCustomDays || null,
          estimated_time_minutes: task.estimatedTimeMinutes || null,
          time_spent_minutes: task.timeSpentMinutes,
          days_overdue: task.daysOverdue,
          completion_rate: task.completionRate,
          ai_summarized_text: task.aiSummarizedText || null,
          ai_suggested_priority: task.aiSuggestedPriority || null,
          ai_suggested_subtasks: task.aiSuggestedSubtasks || null,
          ai_estimated_time: task.aiEstimatedTime || null,
          xp_reward: task.xpReward,
          coins_reward: task.coinsReward,
          achievement_unlock: task.achievementUnlock || null,
          life_score_impact: task.lifeScoreImpact,
          deleted_at: task.deletedAt || null,
        },
      ])
      .select()
      .single();

    if (error) {
      console.error('❌ Supabase error creating task:', {
        message: error.message || 'No message',
        code: error.code || 'No code',
        details: error.details || 'No details',
        hint: error.hint || 'No hint',
        status: (error as any).status,
      });
      throw error;
    }

    console.log('✅ Tarea creada exitosamente:', data);
    return data;
  } catch (error: any) {
    console.error('❌ Error creating task:', {
      message: error?.message || 'Unknown error',
      code: error?.code,
      details: error?.details,
      hint: error?.hint,
      status: (error as any)?.status,
    });
    throw error;
  }
}

/**
 * Actualizar tarea
 */
export async function updateTask(taskId: string, updates: Partial<Task>) {
  try {
    console.log('📝 Actualizando tarea:', taskId, 'con updates:', Object.keys(updates));

    // ✅ Construir payload en snake_case directamente
    const payload: any = {
      updated_at: new Date().toISOString(),
    };

    // Mapeo simple de camelCase a snake_case
    if (updates.title !== undefined) payload.title = updates.title;
    if (updates.description !== undefined) payload.description = updates.description;
    if (updates.color !== undefined) payload.color = updates.color;
    if (updates.isFavorite !== undefined) payload.is_favorite = updates.isFavorite;
    if (updates.status !== undefined) payload.status = updates.status;
    if (updates.priority !== undefined) payload.priority = updates.priority;
    if (updates.difficulty !== undefined) payload.difficulty = updates.difficulty;
    if (updates.energyRequired !== undefined) payload.energy_required = updates.energyRequired;
    if (updates.category !== undefined) payload.category = updates.category;
    if (updates.projectId !== undefined) payload.project_id = updates.projectId;
    if (updates.startDate !== undefined) payload.start_date = updates.startDate;
    if (updates.due_date !== undefined) payload.due_date = updates.due_date;
    if (updates.dueTime !== undefined) payload.due_time = updates.dueTime;
    if (updates.completedAt !== undefined) payload.completed_at = updates.completedAt;
    if (updates.context !== undefined) payload.context = updates.context;
    if (updates.recurrence !== undefined) payload.recurrence = updates.recurrence;
    if (updates.recurrenceEndDate !== undefined) payload.recurrence_end_date = updates.recurrenceEndDate;
    if (updates.recurrenceCustomDays !== undefined) payload.recurrence_custom_days = updates.recurrenceCustomDays;
    if (updates.estimatedTimeMinutes !== undefined) payload.estimated_time_minutes = updates.estimatedTimeMinutes;
    if (updates.timeSpentMinutes !== undefined) payload.time_spent_minutes = updates.timeSpentMinutes;
    if (updates.daysOverdue !== undefined) payload.days_overdue = updates.daysOverdue;
    if (updates.completionRate !== undefined) payload.completion_rate = updates.completionRate;
    if (updates.aiSummarizedText !== undefined) payload.ai_summarized_text = updates.aiSummarizedText;
    if (updates.aiSuggestedPriority !== undefined) payload.ai_suggested_priority = updates.aiSuggestedPriority;
    if (updates.aiSuggestedSubtasks !== undefined) payload.ai_suggested_subtasks = updates.aiSuggestedSubtasks;
    if (updates.aiEstimatedTime !== undefined) payload.ai_estimated_time = updates.aiEstimatedTime;
    if (updates.xpReward !== undefined) payload.xp_reward = updates.xpReward;
    if (updates.coinsReward !== undefined) payload.coins_reward = updates.coinsReward;
    if (updates.achievementUnlock !== undefined) payload.achievement_unlock = updates.achievementUnlock;
    if (updates.lifeScoreImpact !== undefined) payload.life_score_impact = updates.lifeScoreImpact;
    if (updates.deletedAt !== undefined) payload.deleted_at = updates.deletedAt;

    console.log('📊 Payload final (snake_case):', payload);

    const { data, error } = await supabase
      .from('tasks')
      .update(payload)
      .eq('id', taskId)
      .select()
      .single();

    if (error) {
      console.error('❌ Supabase error updating task:', {
        message: error.message || 'No message',
        code: error.code || 'No code',
        details: error.details || 'No details',
      });
      throw error;
    }

    // ✅ Transformar respuesta de snake_case a camelCase
    const transformedData = transformTaskFromSnakeCase(data);
    console.log('✅ Tarea actualizada:', transformedData);
    return transformedData;
  } catch (error) {
    console.error('❌ Error updating task:', error);
    throw error;
  }
}

/**
 * Transformar tarea de snake_case a camelCase
 */
function transformTaskFromSnakeCase(task: any): Task {
  return {
    id: task.id,
    userId: task.user_id,
    title: task.title,
    description: task.description,
    color: task.color,
    isFavorite: task.is_favorite,
    status: task.status,
    priority: task.priority,
    difficulty: task.difficulty,
    energyRequired: task.energy_required,
    category: task.category,
    projectId: task.project_id,
    createdAt: task.created_at ? new Date(task.created_at) : new Date(),
    startDate: task.start_date ? new Date(task.start_date) : undefined,
    due_date: task.due_date ? new Date(task.due_date) : undefined,
    dueTime: task.due_time,
    completedAt: task.completed_at ? new Date(task.completed_at) : undefined,
    updatedAt: task.updated_at ? new Date(task.updated_at) : new Date(),
    context: task.context,
    recurrence: task.recurrence,
    recurrenceEndDate: task.recurrence_end_date ? new Date(task.recurrence_end_date) : undefined,
    recurrenceCustomDays: task.recurrence_custom_days,
    estimatedTimeMinutes: task.estimated_time_minutes,
    timeSpentMinutes: task.time_spent_minutes,
    daysOverdue: task.days_overdue,
    completionRate: task.completion_rate,
    aiSummarizedText: task.ai_summarized_text,
    aiSuggestedPriority: task.ai_suggested_priority,
    aiSuggestedSubtasks: task.ai_suggested_subtasks,
    aiEstimatedTime: task.ai_estimated_time,
    xpReward: task.xp_reward,
    coinsReward: task.coins_reward,
    achievementUnlock: task.achievement_unlock,
    lifeScoreImpact: task.life_score_impact,
    deletedAt: task.deleted_at ? new Date(task.deleted_at) : undefined,
  };
}

/**
 * Eliminar tarea
 */
export async function deleteTask(taskId: string) {
  try {
    if (!taskId) {
      throw new Error('Task ID is required');
    }

    console.log('🗑️ Deleting task with ID:', taskId);

    const { data, error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', taskId)
      .select()
      .single();

    if (error) {
      console.error('❌ Supabase error deleting task:', {
        message: error.message || 'No message',
        code: error.code || 'No code',
        status: (error as any).status,
        hint: error.hint || 'No hint',
      });
      throw error;
    }

    console.log('✅ Task deleted successfully:', data);
    return true;
  } catch (error: any) {
    console.error('❌ Error deleting task:', {
      message: error?.message || 'Unknown error',
      code: error?.code,
      hint: error?.hint,
    });
    throw error;
  }
}

/**
 * Obtener tareas filtradas por estado
 */
export async function getTasksByStatus(userId: string, status: string) {
  try {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_id', userId)
      .eq('status', status)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching tasks by status:', error);
    return [];
  }
}

/**
 * Obtener tareas por categoría
 */
export async function getTasksByCategory(userId: string, category: string) {
  try {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_id', userId)
      .eq('category', category)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching tasks by category:', error);
    return [];
  }
}

/**
 * Obtener tareas filtradas por fecha de vencimiento
 */
export async function getTasksByDateRange(
  userId: string,
  startDate: Date,
  endDate: Date
) {
  try {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_id', userId)
      .gte('due_date', startDate.toISOString())
      .lte('due_date', endDate.toISOString())
      .order('due_date', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching tasks by date range:', error);
    return [];
  }
}
