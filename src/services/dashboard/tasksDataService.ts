/**
 * @file tasksDataService.ts
 * @description Obtiene datos de Tareas para el Dashboard
 */

import { supabase } from '@/lib/supabase-client';
import { TasksSummary } from '@/types/dashboard/dashboard.types';

/**
 * Obtiene el resumen de tareas del usuario
 *
 * @param userId - ID del usuario
 * @returns Resumen de tareas
 */
export async function getTasksSummary(userId: string): Promise<TasksSummary> {
  try {
    // Obtener todas las tareas del usuario
    const { data: tasks, error } = await supabase
      .from('tasks')
      .select('id, title, status, priority, due_date, created_at')
      .eq('user_id', userId)
      .is('deleted_at', null);

    if (error) {
      // Silently return default - normal behavior on fresh instances
      return getDefaultTasksSummary();
    }

    if (!tasks || tasks.length === 0) {
      return getDefaultTasksSummary();
    }

    // Calcular estadísticas
    const total = tasks.length;
    const pending = tasks.filter((t) => t.status === 'pending').length;
    const inProgress = tasks.filter((t) => t.status === 'in_progress').length;
    const completed = tasks.filter((t) => t.status === 'completed').length;

    // Vencidas (fecha pasada y no completada)
    const now = new Date();
    const overdue = tasks.filter((t) => {
      const dueDate = new Date(t.due_date);
      return dueDate < now && t.status !== 'completed';
    }).length;

    // Prioridad alta
    const highPriority = tasks.filter((t) => t.priority === 'HIGH').length;

    // Vencen hoy
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const dueToday = tasks.filter((t) => {
      if (!t.due_date) return false;
      const dueDate = new Date(t.due_date);
      dueDate.setHours(0, 0, 0, 0);
      return dueDate.getTime() === today.getTime();
    }).length;

    const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      total,
      pending,
      inProgress,
      completed,
      overdue,
      highPriority,
      dueToday,
      completionPercentage,
    };
  } catch (error) {
    // Silently return default on error
    return getDefaultTasksSummary();
  }
}

/**
 * Obtiene tareas pendientes para mostrar en el dashboard
 *
 * @param userId - ID del usuario
 * @param limit - Número máximo de tareas a retornar
 * @returns Array de tareas pendientes
 */
export async function getUpcomingTasks(
  userId: string,
  limit: number = 5
): Promise<
  Array<{
    id: string;
    title: string;
    dueDate: string | null;
    priority: string;
  }>
> {
  try {
    const { data: tasks, error } = await supabase
      .from('tasks')
      .select('id, title, due_date, priority')
      .eq('user_id', userId)
      .neq('status', 'completed')
      .is('deleted_at', null)
      .order('due_date', { ascending: true, nullsFirst: false })
      .limit(limit);

    if (error || !tasks) {
      return [];
    }

    return tasks.map((t) => ({
      id: t.id,
      title: t.title,
      dueDate: t.due_date,
      priority: t.priority,
    }));
  } catch (error) {
    return [];
  }
}

/**
 * Obtiene tareas completadas hoy
 *
 * @param userId - ID del usuario
 * @returns Número de tareas completadas hoy
 */
export async function getTasksCompletedToday(userId: string): Promise<number> {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const { data: tasks, error } = await supabase
      .from('tasks')
      .select('id')
      .eq('user_id', userId)
      .eq('status', 'completed')
      .gte('completed_at', today.toISOString())
      .is('deleted_at', null);

    if (error) {
      return 0;
    }

    return tasks?.length || 0;
  } catch (error) {
    return 0;
  }
}

/**
 * Obtiene tareas vencidas pendientes
 *
 * @param userId - ID del usuario
 * @returns Número de tareas vencidas
 */
export async function getOverdueTasks(userId: string): Promise<number> {
  try {
    const now = new Date().toISOString();

    const { data: tasks, error } = await supabase
      .from('tasks')
      .select('id')
      .eq('user_id', userId)
      .neq('status', 'completed')
      .lt('due_date', now)
      .is('deleted_at', null);

    if (error) {
      return 0;
    }

    return tasks?.length || 0;
  } catch (error) {
    return 0;
  }
}

/**
 * Obtiene promedio de tareas completadas por semana
 *
 * @param userId - ID del usuario
 * @returns Promedio de tareas por día
 */
export async function getWeeklyTasksAverage(userId: string): Promise<number> {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const { data: tasks, error } = await supabase
      .from('tasks')
      .select('id')
      .eq('user_id', userId)
      .eq('status', 'completed')
      .gte('completed_at', sevenDaysAgo.toISOString())
      .is('deleted_at', null);

    if (error || !tasks) {
      return 0;
    }

    return Math.round(tasks.length / 7);
  } catch (error) {
    return 0;
  }
}

/**
 * Retorna un resumen de tareas vacío (por defecto)
 */
function getDefaultTasksSummary(): TasksSummary {
  return {
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
    overdue: 0,
    highPriority: 0,
    dueToday: 0,
    completionPercentage: 0,
  };
}
