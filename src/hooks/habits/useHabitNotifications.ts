/**
 * @file useHabitNotifications.ts
 * @description Hook para manejar notificaciones automáticas de hábitos
 */

import { useCallback } from 'react';
import { useNotifications } from '@/hooks/notifications/useNotifications';
import * as habitNotifs from '@/services/notifications/habitNotifications';
import type { Habit } from '@/types/habit';

export interface UseHabitNotificationsReturn {
  notifyHabitCompleted: (habit: Habit, previousStreak: number) => Promise<void>;
  notifyDailyProgress: (completed: Habit[], total: Habit[]) => Promise<void>;
  notifyMissingHabits: (habits: Habit[]) => Promise<void>;
  notifyReminder: (habit: Habit) => Promise<void>;
}

/**
 * Hook para manejar notificaciones de hábitos
 * Se usa cuando el usuario interactúa con hábitos
 */
export function useHabitNotifications(userId?: string): UseHabitNotificationsReturn {
  const { createNotification } = useNotifications(userId);

  /**
   * Disparar cuando un hábito es completado
   */
  const notifyHabitCompleted = useCallback(
    async (habit: Habit, previousStreak: number) => {
      if (!userId) return;

      try {
        console.log('📤 Procesando notificaciones de hábito completado');

        const currentStreak = habit.currentStreak || 0;

        // 1. Si es el primer día, notificar logro
        if (currentStreak === 1 && previousStreak === 0) {
          await habitNotifs.createAchievementNotification(
            userId,
            habit.title,
            'first_completion',
            habit.id
          );
        }

        // 2. Si es un milestone, notificar
        await habitNotifs.createMilestoneNotification(userId, habit);

        // 3. Si pasó de racha a 0, notificar quiebre
        if (previousStreak > 0 && currentStreak === 0) {
          await habitNotifs.createBrokenStreakAlert(userId, habit, previousStreak);
        }

        console.log('✅ Notificaciones de hábito procesadas');
      } catch (error: any) {
        console.error('❌ Error en notifyHabitCompleted:', error?.message);
      }
    },
    [userId, createNotification]
  );

  /**
   * Disparar notificación de progreso diario
   */
  const notifyDailyProgress = useCallback(
    async (completed: Habit[], total: Habit[]) => {
      if (!userId) return;

      try {
        console.log('📊 Notificando progreso diario');
        await habitNotifs.createDailyProgressNotification(userId, completed, total);
      } catch (error: any) {
        console.error('❌ Error en notifyDailyProgress:', error?.message);
      }
    },
    [userId]
  );

  /**
   * Disparar alertas de hábitos olvidados
   */
  const notifyMissingHabits = useCallback(
    async (habits: Habit[]) => {
      if (!userId) return;

      try {
        console.log('🚨 Verificando hábitos olvidados');

        for (const habit of habits) {
          const daysMissing = habitNotifs.daysSinceLastCompletion(habit.lastLoggedDate);

          if (daysMissing >= 3) {
            // Alerta después de 3 días
            await habitNotifs.createForgottenHabitAlert(userId, habit, daysMissing);
          }
        }

        console.log('✅ Alertas de hábitos olvidados procesadas');
      } catch (error: any) {
        console.error('❌ Error en notifyMissingHabits:', error?.message);
      }
    },
    [userId]
  );

  /**
   * Disparar recordatorio
   */
  const notifyReminder = useCallback(
    async (habit: Habit) => {
      if (!userId) return;

      try {
        console.log('🔔 Enviando recordatorio');
        await habitNotifs.createReminderNotification(userId, habit);
      } catch (error: any) {
        console.error('❌ Error en notifyReminder:', error?.message);
      }
    },
    [userId]
  );

  return {
    notifyHabitCompleted,
    notifyDailyProgress,
    notifyMissingHabits,
    notifyReminder,
  };
}
