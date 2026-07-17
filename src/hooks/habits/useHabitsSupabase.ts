/**
 * @file useHabitsSupabase.ts
 * @description Hook para gestionar hábitos con Supabase
 */

import { useState, useCallback, useMemo, useEffect } from 'react';
import { Habit } from '@/types/habit';
import * as habitService from '@/services/habits/habitService';
import { useSessionInit } from '@/contexts/SessionInitContext';

export function useHabitsSupabase(initialHabits: Habit[] = []) {
  const { isSessionInitialized, userId: contextUserId } = useSessionInit();

  const [habits, setHabits] = useState<Habit[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Calcular estadísticas basadas en hábitos
  const stats = useMemo(() => {
    console.log('[Supabase Hook] Recalculando stats con', habits.length, 'hábitos');

    const total = habits.length;
    const active = habits.filter((h) => h.status === 'active').length;
    const paused = habits.filter((h) => h.status === 'paused').length;
    const completed = habits.filter((h) => h.status === 'completed').length;

    const averageCompletion = habits.length > 0
      ? habits.reduce((sum, h) => sum + h.completionRate, 0) / habits.length
      : 0;

    const longestCurrentStreak = habits.length > 0
      ? Math.max(...habits.map((h) => h.currentStreak || 0))
      : 0;

    return {
      total,
      active,
      paused,
      completed,
      averageCompletion: Math.round(averageCompletion),
      longestCurrentStreak,
    };
  }, [habits]);

  /**
   * Guardar hábitos en localStorage cuando cambien
   */
  useEffect(() => {
    if (typeof window !== 'undefined' && habits.length > 0) {
      try {
        localStorage.setItem('demo-habits', JSON.stringify(habits));
        console.log('💾 Hábitos guardados en localStorage:', habits.length, 'items');
      } catch (e) {
        console.warn('Failed to save habits to localStorage');
      }
    }
  }, [habits]);

  /**
   * Cargar datos de Supabase cuando se autentica
   */
  useEffect(() => {
    if (contextUserId && isSessionInitialized) {
      console.log('📥 Cargando hábitos de Supabase para userId:', contextUserId);
      const loadHabits = async () => {
        try {
          setIsLoading(true);
          const loadedHabits = await habitService.getHabits(contextUserId);

          if (loadedHabits && loadedHabits.length > 0) {
            console.log('✅ Hábitos cargados de Supabase:', loadedHabits.length);
            console.log('📋 Hábitos:', loadedHabits.map((h) => ({
              id: h.id,
              title: h.title,
              category: h.category,
            })));

            setHabits(loadedHabits);
          }
          setIsLoading(false);
        } catch (err) {
          console.error('❌ Error cargando hábitos:', err);
          setIsLoading(false);
        }
      };

      loadHabits();
    } else if (!contextUserId && isSessionInitialized) {
      localStorage.removeItem('demo-habits');
      console.log('🧹 localStorage limpiado (demo mode)');
    }
  }, [contextUserId, isSessionInitialized]);

  /**
   * Agregar hábito
   */
  const addHabit = useCallback(
    async (habit: any) => {
      try {
        setError(null);
        console.log('➕ Agregando hábito:', habit.title);

        if (contextUserId) {
          console.log('📡 Guardando en Supabase...');
          const savedHabit = await habitService.createHabit(contextUserId, habit);

          setHabits((prev) => {
            const updated = [savedHabit, ...prev];
            console.log('✅ Hábito guardado:', updated.length, 'items');
            return updated;
          });

          return savedHabit;
        } else {
          // Demo mode
          console.log('⚠️ Demo mode: guardando solo en estado local');
          const newHabit = {
            ...habit,
            id: habit.id || `temp-${Date.now()}`,
            createdAt: new Date(),
            updatedAt: new Date(),
            userId: 'demo-user',
          } as any;

          setHabits((prev) => {
            const updated = [newHabit, ...prev];
            console.log('✅ Hábito agregado localmente:', updated.length, 'items');
            return updated;
          });

          return newHabit;
        }
      } catch (err: any) {
        const errorMsg = err.message || 'Error creando hábito';
        setError(errorMsg);
        console.error('❌ Error creating habit:', errorMsg, err);
        throw err;
      }
    },
    [contextUserId]
  );

  /**
   * Actualizar hábito
   */
  const updateHabit = useCallback(
    async (id: string, updates: Partial<Habit>) => {
      if (!contextUserId) {
        setError('Usuario no autenticado');
        throw new Error('Usuario no autenticado');
      }

      try {
        setError(null);
        console.log('📝 Actualizando hábito:', id);

        const updated = await habitService.updateHabit(id, updates);

        setHabits((prev) =>
          prev.map((h) => (h.id === id ? { ...h, ...updated } : h))
        );

        return updated;
      } catch (err: any) {
        const errorMsg = err.message || 'Error actualizando hábito';
        setError(errorMsg);
        console.error('❌ Error updating habit:', errorMsg);
        throw err;
      }
    },
    [contextUserId]
  );

  /**
   * Eliminar hábito
   */
  const deleteHabit = useCallback(
    async (id: string) => {
      setError(null);
      console.log('🗑️ Eliminando hábito:', id, 'contextUserId:', contextUserId || 'DEMO');

      if (contextUserId) {
        try {
          console.log('📡 Intentando eliminar de Supabase...');
          await habitService.deleteHabit(id);
          console.log('✅ Eliminado de Supabase');
        } catch (err: any) {
          console.error('❌ Supabase error:', err?.message);
        }
      }

      setHabits((prev) => {
        const updated = prev.filter((h) => h.id !== id);
        console.log(`%c✅ ACTUALIZADO: ${prev.length} → ${updated.length}`, 'color: green; font-weight: bold;');
        return updated;
      });
    },
    [contextUserId]
  );

  /**
   * Registrar que se completó un hábito
   */
  const logHabit = useCallback(
    async (habitId: string, completed: boolean, value?: number, notes?: string) => {
      try {
        setError(null);
        console.log('✅ Registrando hábito:', habitId, 'completado:', completed);

        if (!contextUserId) {
          throw new Error('Usuario no autenticado');
        }

        const log = await habitService.logHabit(contextUserId, habitId, completed, value, notes);

        if ((log as any).isAlreadyCompleted) {
          console.warn('⚠️ Este hábito ya fue completado hoy');
          alert('✅ Este hábito ya fue completado hoy. No se puede registrar dos veces en el mismo día.');
          setError(null);
        }

        // Recargar hábitos para actualizar estadísticas
        console.log('🔄 Recargando hábitos tras registro...');
        const allHabits = await habitService.getHabits(contextUserId);
        if (allHabits && allHabits.length > 0) {
          console.log('✅ Hábitos recargados:', allHabits.length);
          setHabits(allHabits);
        }

        return log;
      } catch (err: any) {
        const errorMsg = err.message || 'Error registrando hábito';
        setError(errorMsg);
        console.error('❌ Error logging habit:', errorMsg);
        throw err;
      }
    },
    [contextUserId]
  );

  /**
   * Obtener logs de un hábito
   */
  const getHabitLogs = useCallback(
    async (habitId: string, days: number = 30) => {
      try {
        console.log('📥 Obteniendo logs del hábito:', habitId);
        const logs = await habitService.getHabitLogs(habitId, days);
        return logs;
      } catch (err: any) {
        console.error('❌ Error fetching habit logs:', err?.message);
        return [];
      }
    },
    []
  );

  return {
    // Data
    habits,
    stats,
    isLoading,
    error,

    // Actions
    addHabit,
    updateHabit,
    deleteHabit,
    logHabit,
    getHabitLogs,
  };
}
