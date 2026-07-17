/**
 * @file useHabitsComplete.ts
 * @description Hook completo para gestionar hábitos
 * Crear, leer, actualizar, eliminar hábitos + marcar completados + calcular racha
 */

'use client';

import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase-client';

export interface Habit {
  id: string;
  userId: string;
  title: string;
  description?: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  category: string;
  emoji: string;
  color: string;
  xp: number;
  active: boolean;
  createdAt: string;
  currentStreak: number;
  bestStreak: number;
  completedToday?: boolean;
  lastCompletedDate?: string;
}

export interface HabitCompletion {
  id: string;
  habitId: string;
  userId: string;
  completedDate: string;
  createdAt: string;
}

interface UseHabitsCompleteReturn {
  habits: Habit[];
  loading: boolean;
  error: string | null;
  createHabit: (data: Omit<Habit, 'id' | 'userId' | 'createdAt' | 'currentStreak' | 'bestStreak'>) => Promise<Habit | null>;
  updateHabit: (id: string, data: Partial<Habit>) => Promise<boolean>;
  deleteHabit: (id: string) => Promise<boolean>;
  markHabitComplete: (habitId: string) => Promise<boolean>;
  markHabitIncomplete: (habitId: string) => Promise<boolean>;
  getHabitStats: (habitId: string) => Promise<{ currentStreak: number; bestStreak: number } | null>;
}

/**
 * Calcular racha actual basado en completaciones diarias
 */
const calculateCurrentStreak = (completions: HabitCompletion[]): number => {
  if (completions.length === 0) return 0;

  const sorted = [...completions]
    .sort((a, b) => new Date(b.completedDate).getTime() - new Date(a.completedDate).getTime());

  let streak = 0;
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  for (const completion of sorted) {
    const completionDate = new Date(completion.completedDate);
    completionDate.setHours(0, 0, 0, 0);

    const dayDiff = Math.floor((currentDate.getTime() - completionDate.getTime()) / (1000 * 60 * 60 * 24));

    if (dayDiff === streak) {
      streak++;
      currentDate = new Date(completionDate);
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
};

/**
 * Calcular mejor racha histórica
 */
const calculateBestStreak = (completions: HabitCompletion[]): number => {
  if (completions.length === 0) return 0;

  const sorted = [...completions]
    .sort((a, b) => new Date(a.completedDate).getTime() - new Date(b.completedDate).getTime());

  let bestStreak = 1;
  let currentStreak = 1;

  for (let i = 1; i < sorted.length; i++) {
    const currentDate = new Date(sorted[i].completedDate);
    const previousDate = new Date(sorted[i - 1].completedDate);

    currentDate.setHours(0, 0, 0, 0);
    previousDate.setHours(0, 0, 0, 0);

    const dayDiff = Math.floor((currentDate.getTime() - previousDate.getTime()) / (1000 * 60 * 60 * 24));

    if (dayDiff === 1) {
      currentStreak++;
      bestStreak = Math.max(bestStreak, currentStreak);
    } else {
      currentStreak = 1;
    }
  }

  return bestStreak;
};

export function useHabitsComplete(userId?: string): UseHabitsCompleteReturn {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Cargar hábitos del usuario
   */
  const loadHabits = useCallback(async () => {
    if (!userId) {
      console.warn('⚠️ loadHabits: userId no disponible');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      console.log('🔄 Obteniendo hábitos...');

      const { data, error: fetchError } = await supabase
        .from('habits')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;

      // Filtrar por userId en el cliente
      const userHabits = (data || []).filter(h => h.user_id === userId);
      console.log('✅ Datos obtenidos:', userHabits.length, 'hábitos');

      // Enriquecer con información de completaciones
      const enrichedHabits = await Promise.all(
        (userHabits || []).map(async (habit) => {
          const stats = await getHabitStats(habit.id);
          const completion = await getHabitCompletionToday(habit.id);

          return {
            ...habit,
            userId: habit.user_id,
            createdAt: habit.created_at,
            currentStreak: stats?.currentStreak || 0,
            bestStreak: stats?.bestStreak || 0,
            completedToday: !!completion,
            lastCompletedDate: completion?.completedDate,
          } as Habit;
        })
      );

      setHabits(enrichedHabits);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error loading habits');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  /**
   * Obtener completación de hoy
   */
  const getHabitCompletionToday = async (habitId: string): Promise<HabitCompletion | null> => {
    const today = new Date().toISOString().split('T')[0];

    const { data } = await supabase
      .from('habit_completions')
      .select('*')
      .eq('habit_id', habitId)
      .order('completed_date', { ascending: false })
      .limit(1);

    // Filtrar por fecha en memoria
    const todayCompletion = data?.find((d: any) => d.completed_date === today);

    return todayCompletion
      ? {
          ...todayCompletion,
          habitId: todayCompletion.habit_id,
          userId: todayCompletion.user_id,
          completedDate: todayCompletion.completed_date,
          createdAt: todayCompletion.created_at,
        }
      : null;
  };

  /**
   * Obtener estadísticas de racha
   */
  const getHabitStats = async (habitId: string) => {
    const { data, error: fetchError } = await supabase
      .from('habit_completions')
      .select('completed_date')
      .eq('habit_id', habitId)
      .order('completed_date', { ascending: false });

    if (fetchError || !data) return null;

    const completions = data.map((d) => ({
      ...d,
      habitId: habitId,
      userId: userId || '',
      createdAt: new Date().toISOString(),
    })) as HabitCompletion[];

    return {
      currentStreak: calculateCurrentStreak(completions),
      bestStreak: calculateBestStreak(completions),
    };
  };

  /**
   * Crear nuevo hábito
   */
  const createHabit = async (data: Omit<Habit, 'id' | 'userId' | 'createdAt' | 'currentStreak' | 'bestStreak'>): Promise<Habit | null> => {
    if (!userId) return null;

    try {
      const { data: newHabit, error: insertError } = await supabase
        .from('habits')
        .insert([
          {
            user_id: userId,
            title: data.title,
            description: data.description,
            frequency: data.frequency,
            category: data.category,
            emoji: data.emoji,
            color: data.color,
            xp_total: data.xp,
            active: data.active,
            current_streak: 0,
            completed_today: false,
          },
        ])
        .select()
        .single();

      if (insertError) throw insertError;

      const habit: Habit = {
        ...newHabit,
        userId: newHabit.user_id,
        createdAt: newHabit.created_at,
        currentStreak: 0,
        bestStreak: 0,
        xp: newHabit.xp_total,
      };

      setHabits([habit, ...habits]);
      return habit;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error creating habit');
      return null;
    }
  };

  /**
   * Actualizar hábito
   */
  const updateHabit = async (id: string, data: Partial<Habit>): Promise<boolean> => {
    try {
      const updateData: any = {};
      if (data.title) updateData.title = data.title;
      if (data.description) updateData.description = data.description;
      if (data.frequency) updateData.frequency = data.frequency;
      if (data.category) updateData.category = data.category;
      if (data.emoji) updateData.emoji = data.emoji;
      if (data.color) updateData.color = data.color;
      if (data.xp) updateData.xp_total = data.xp;
      if (typeof data.active === 'boolean') updateData.active = data.active;

      const { error: updateError } = await supabase
        .from('habits')
        .update(updateData)
        .eq('id', id);

      if (updateError) throw updateError;

      setHabits(habits.map((h) => (h.id === id ? { ...h, ...data } : h)));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error updating habit');
      return false;
    }
  };

  /**
   * Eliminar hábito
   */
  const deleteHabit = async (id: string): Promise<boolean> => {
    try {
      const { error: deleteError } = await supabase
        .from('habits')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;

      setHabits(habits.filter((h) => h.id !== id));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error deleting habit');
      return false;
    }
  };

  /**
   * Marcar hábito como completado hoy
   */
  const markHabitComplete = async (habitId: string): Promise<boolean> => {
    if (!userId) return false;

    try {
      const today = new Date().toISOString().split('T')[0];

      const { error: insertError } = await supabase
        .from('habit_completions')
        .insert([
          {
            habit_id: habitId,
            user_id: userId,
            completed_date: today,
          },
        ]);

      if (insertError) throw insertError;

      // Actualizar hábito local
      setHabits(
        habits.map((h) =>
          h.id === habitId
            ? {
                ...h,
                completedToday: true,
                currentStreak: (h.currentStreak || 0) + 1,
              }
            : h
        )
      );

      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error marking habit complete');
      return false;
    }
  };

  /**
   * Marcar hábito como no completado hoy
   */
  const markHabitIncomplete = async (habitId: string): Promise<boolean> => {
    if (!userId) return false;

    try {
      const today = new Date().toISOString().split('T')[0];

      const { error: deleteError } = await supabase
        .from('habit_completions')
        .delete()
        .eq('habit_id', habitId)
        .eq('user_id', userId)
        .eq('completed_date', today);

      if (deleteError) throw deleteError;

      setHabits(
        habits.map((h) =>
          h.id === habitId
            ? {
                ...h,
                completedToday: false,
                currentStreak: Math.max((h.currentStreak || 1) - 1, 0),
              }
            : h
        )
      );

      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error marking habit incomplete');
      return false;
    }
  };

  // Cargar hábitos al montar o cuando userId cambia
  useEffect(() => {
    loadHabits();
  }, [userId, loadHabits]);

  return {
    habits,
    loading,
    error,
    createHabit,
    updateHabit,
    deleteHabit,
    markHabitComplete,
    markHabitIncomplete,
    getHabitStats,
  };
}
