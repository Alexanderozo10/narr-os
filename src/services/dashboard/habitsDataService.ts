/**
 * @file habitsDataService.ts
 * @description Obtiene datos de Hábitos para el Dashboard
 */

import { supabase } from '@/lib/supabase-client';
import { HabitsSummary } from '@/types/dashboard/dashboard.types';

/**
 * Obtiene el resumen de hábitos del usuario para hoy
 *
 * @param userId - ID del usuario
 * @returns Resumen de hábitos
 */
export async function getHabitsSummary(userId: string): Promise<HabitsSummary> {
  try {
    // Obtener todos los hábitos activos del usuario
    const { data: habits, error } = await supabase
      .from('habits')
      .select(
        'id, title, frequency, current_streak, xp_total, completed_today, active'
      )
      .eq('user_id', userId)
      .eq('active', true)
      .is('deleted_at', null);

    if (error) {
      // Silently return default - normal behavior on fresh instances
      return getDefaultHabitsSummary();
    }

    if (!habits || habits.length === 0) {
      return getDefaultHabitsSummary();
    }

    const todayHabits = habits.length;
    const completed = habits.filter((h) => h.completed_today === true).length;
    const pending = todayHabits - completed;

    // Racha actual (tomar del primero, aunque debería ser por usuario)
    const currentStreak = Math.max(
      ...habits.map((h) => h.current_streak || 0),
      0
    );

    // XP total de todos los hábitos
    const xpEarned = habits.reduce((sum, h) => sum + (h.xp_total || 0), 0);

    // Cumplimiento semanal (estimado: promedio de los últimos 7 días)
    // En producción, esto vendría de una tabla histórica
    const weeklyCompletion = completed > 0 ? Math.round((completed / todayHabits) * 100) : 0;

    // Contribución al Life Score (hábitos son 40% del Life Score)
    const lifeScoreContribution = completed > 0 ? 40 : 0;

    return {
      todayHabits,
      completed,
      pending,
      currentStreak,
      weeklyCompletion,
      xpEarned,
      lifeScoreContribution,
    };
  } catch (error) {
    // Silently return default on error
    return getDefaultHabitsSummary();
  }
}

/**
 * Obtiene hábitos no completados para hoy
 *
 * @param userId - ID del usuario
 * @returns Array de hábitos pendientes
 */
export async function getTodayPendingHabits(
  userId: string
): Promise<
  Array<{
    id: string;
    title: string;
    frequency: string;
    currentStreak: number;
  }>
> {
  try {
    const { data: habits, error } = await supabase
      .from('habits')
      .select('id, title, frequency, current_streak')
      .eq('user_id', userId)
      .eq('active', true)
      .eq('completed_today', false)
      .is('deleted_at', null);

    if (error || !habits) {
      return [];
    }

    return habits.map((h) => ({
      id: h.id,
      title: h.title,
      frequency: h.frequency,
      currentStreak: h.current_streak || 0,
    }));
  } catch (error) {
    return [];
  }
}

/**
 * Obtiene la racha más larga actual del usuario
 *
 * @param userId - ID del usuario
 * @returns Número de días en racha
 */
export async function getMaxCurrentStreak(userId: string): Promise<number> {
  try {
    const { data: habits, error } = await supabase
      .from('habits')
      .select('current_streak')
      .eq('user_id', userId)
      .eq('active', true)
      .is('deleted_at', null);

    if (error || !habits) {
      return 0;
    }

    return Math.max(...habits.map((h) => h.current_streak || 0), 0);
  } catch (error) {
    return 0;
  }
}

/**
 * Obtiene el cumplimiento semanal de hábitos (porcentaje)
 *
 * @param userId - ID del usuario
 * @returns Porcentaje de cumplimiento
 */
export async function getWeeklyHabitCompletion(userId: string): Promise<number> {
  try {
    // Obtener hábitos completados en los últimos 7 días
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const sevenDaysAgoStr = sevenDaysAgo.toISOString().split('T')[0];

    const { data: completions, error } = await supabase
      .from('habit_completions')
      .select('id')
      .eq('user_id', userId);

    if (error || !completions) {
      return 0;
    }

    // Filtrar en memoria por fecha
    const filteredCompletions = completions.filter((c: any) => {
      return c.completed_date >= sevenDaysAgoStr;
    });

    // Obtener total de hábitos x 7 días
    const { data: habits } = await supabase
      .from('habits')
      .select('id')
      .eq('user_id', userId)
      .eq('active', true)
      .is('deleted_at', null);

    const expectedCompletions = (habits?.length || 1) * 7;
    const actualCompletions = filteredCompletions.length;

    return Math.round((actualCompletions / expectedCompletions) * 100);
  } catch (error) {
    return 0;
  }
}

/**
 * Obtiene el XP total de hábitos del usuario
 *
 * @param userId - ID del usuario
 * @returns Total de XP
 */
export async function getTotalHabitsXP(userId: string): Promise<number> {
  try {
    const { data: habits, error } = await supabase
      .from('habits')
      .select('xp_total')
      .eq('user_id', userId)
      .is('deleted_at', null);

    if (error || !habits) {
      return 0;
    }

    return habits.reduce((sum, h) => sum + (h.xp_total || 0), 0);
  } catch (error) {
    return 0;
  }
}

/**
 * Obtiene hábitos completados hoy
 *
 * @param userId - ID del usuario
 * @returns Número de hábitos completados hoy
 */
export async function getHabitsCompletedToday(userId: string): Promise<number> {
  try {
    const { data: habits, error } = await supabase
      .from('habits')
      .select('id')
      .eq('user_id', userId)
      .eq('completed_today', true)
      .eq('active', true)
      .is('deleted_at', null);

    if (error) {
      return 0;
    }

    return habits?.length || 0;
  } catch (error) {
    return 0;
  }
}

/**
 * Obtiene hábitos activos del usuario
 *
 * @param userId - ID del usuario
 * @returns Número de hábitos activos
 */
export async function getActiveHabitsCount(userId: string): Promise<number> {
  try {
    const { data: habits, error } = await supabase
      .from('habits')
      .select('id')
      .eq('user_id', userId)
      .eq('active', true)
      .is('deleted_at', null);

    if (error) {
      return 0;
    }

    return habits?.length || 0;
  } catch (error) {
    return 0;
  }
}

/**
 * Retorna un resumen de hábitos vacío (por defecto)
 */
function getDefaultHabitsSummary(): HabitsSummary {
  return {
    todayHabits: 0,
    completed: 0,
    pending: 0,
    currentStreak: 0,
    weeklyCompletion: 0,
    xpEarned: 0,
    lifeScoreContribution: 0,
  };
}
