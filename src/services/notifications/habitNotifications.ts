/**
 * @file habitNotifications.ts
 * @description Servicio para crear notificaciones automáticas de hábitos
 * Genera: recordatorios, milestones, alertas, progreso
 */

import * as notificationService from './notificationService';
import type { Habit } from '@/types/habit';

/**
 * 1️⃣ Notificación de RECORDATORIO
 * Se dispara a la hora configurada del hábito
 */
export async function createReminderNotification(
  userId: string,
  habit: Habit
): Promise<void> {
  try {
    console.log('🔔 Creando recordatorio para hábito:', habit.title);

    const now = new Date();
    const expiresAt = new Date(now.getTime() + 1 * 60 * 60 * 1000); // Expira en 1 hora

    await notificationService.createNotification(userId, {
      type: 'reminder',
      title: `Recordatorio: ${habit.title}`,
      message: `Es hora de completar tu hábito "${habit.title}". ¡Vamos!`,
      category: 'habits',
      related_id: habit.id,
      action_url: `/dashboard/habits?habit=${habit.id}`,
      expires_at: expiresAt.toISOString(),
    });

    console.log('✅ Notificación de recordatorio creada');
  } catch (error: any) {
    console.error('❌ Error creando recordatorio:', error?.message);
  }
}

/**
 * 2️⃣ Notificación de MILESTONE (Racha)
 * Se dispara cuando alcanza: 7, 14, 30, 60, 100, 365 días
 */
export async function createMilestoneNotification(
  userId: string,
  habit: Habit
): Promise<void> {
  try {
    const streak = habit.currentStreak || 0;

    // Milestones: 7, 14, 30, 60, 100, 365
    const milestones = [7, 14, 30, 60, 100, 365];

    if (!milestones.includes(streak)) {
      return; // No es un milestone
    }

    console.log(`🎯 Creando milestone para racha de ${streak} días`);

    let emoji = '🎯';
    let message = '';

    if (streak === 7) {
      emoji = '🔥';
      message = '¡Una semana completada! Estás en camino.';
    } else if (streak === 14) {
      emoji = '💪';
      message = '¡Dos semanas sin fallar! Vas increíble.';
    } else if (streak === 30) {
      emoji = '🏆';
      message = '¡Un mes completado! Ya es un hábito.';
    } else if (streak === 60) {
      emoji = '👑';
      message = '¡Dos meses! Eres un campéon.';
    } else if (streak === 100) {
      emoji = '💎';
      message = '¡100 días! Eres legendario.';
    } else if (streak === 365) {
      emoji = '⭐';
      message = '¡Un año completo! Increíble logro.';
    }

    await notificationService.createNotification(userId, {
      type: 'milestone',
      title: `${emoji} ¡Racha de ${streak} días! - ${habit.title}`,
      message,
      category: 'habits',
      related_id: habit.id,
      action_url: `/dashboard/habits?habit=${habit.id}`,
    });

    console.log(`✅ Milestone de ${streak} días notificado`);
  } catch (error: any) {
    console.error('❌ Error creando milestone:', error?.message);
  }
}

/**
 * 3️⃣ Notificación de ALERTA (Racha rota)
 * Se dispara cuando rompe una racha
 */
export async function createBrokenStreakAlert(
  userId: string,
  habit: Habit,
  previousStreak: number
): Promise<void> {
  try {
    console.log('⚠️ Alerta: Racha rota para:', habit.title);

    await notificationService.createNotification(userId, {
      type: 'alert',
      title: `⚠️ Racha rota - ${habit.title}`,
      message: `Rompiste tu racha de ${previousStreak} días. ¡Vuelve a intentarlo hoy!`,
      category: 'habits',
      related_id: habit.id,
      action_url: `/dashboard/habits?habit=${habit.id}`,
    });

    console.log('✅ Alerta de racha rota creada');
  } catch (error: any) {
    console.error('❌ Error creando alerta:', error?.message);
  }
}

/**
 * 4️⃣ Notificación de PROGRESO DIARIO
 * Se dispara al final del día con resumen de hábitos
 */
export async function createDailyProgressNotification(
  userId: string,
  completedToday: Habit[],
  totalHabits: Habit[]
): Promise<void> {
  try {
    const completed = completedToday.length;
    const total = totalHabits.length;
    const percentage = Math.round((completed / total) * 100);

    console.log(`📊 Notificación de progreso diario: ${completed}/${total}`);

    let message = '';
    let emoji = '';

    if (percentage === 100) {
      emoji = '🎉';
      message = '¡Perfecto! Completaste todos tus hábitos hoy.';
    } else if (percentage >= 75) {
      emoji = '🌟';
      message = `Excelente: completaste ${completed} de ${total} hábitos.`;
    } else if (percentage >= 50) {
      emoji = '👍';
      message = `Buen trabajo: completaste ${completed} de ${total} hábitos.`;
    } else if (percentage > 0) {
      emoji = '💪';
      message = `Iniciaste bien: ${completed} de ${total} hábitos completados. ¡Sigue!`;
    } else {
      emoji = '👀';
      message = `Aún no completaste ningún hábito hoy. ¡Es hora de empezar!`;
    }

    // Expira al día siguiente
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    await notificationService.createNotification(userId, {
      type: 'progress',
      title: `${emoji} Resumen diario - ${percentage}%`,
      message,
      category: 'habits',
      action_url: '/dashboard/habits',
      expires_at: tomorrow.toISOString(),
    });

    console.log('✅ Notificación de progreso diario creada');
  } catch (error: any) {
    console.error('❌ Error creando progreso:', error?.message);
  }
}

/**
 * 5️⃣ Notificación de LOGRO/ACHIEVEMENT
 * Se dispara cuando desbloquea nuevos badges o logros
 */
export async function createAchievementNotification(
  userId: string,
  habitTitle: string,
  achievementType: 'first_completion' | 'consistency_master' | 'habit_addict',
  habitId: string
): Promise<void> {
  try {
    let title = '';
    let message = '';
    let emoji = '';

    switch (achievementType) {
      case 'first_completion':
        emoji = '🎯';
        title = `${emoji} Primer Paso - ${habitTitle}`;
        message = '¡Completaste tu primer hábito! Esto es el comienzo de un cambio.';
        break;
      case 'consistency_master':
        emoji = '🧠';
        title = `${emoji} Maestro de Consistencia`;
        message = 'Has completado 30 hábitos diferentes. Eres un guerrero de hábitos.';
        break;
      case 'habit_addict':
        emoji = '🚀';
        title = `${emoji} Adicto a los Hábitos`;
        message = 'Tienes 5+ hábitos con racha activa. ¡El mundo es tuyo!';
        break;
    }

    console.log('🏆 Creando logro:', title);

    await notificationService.createNotification(userId, {
      type: 'achievement',
      title,
      message,
      category: 'habits',
      related_id: habitId,
      action_url: '/dashboard/gamification',
    });

    console.log('✅ Notificación de logro creada');
  } catch (error: any) {
    console.error('❌ Error creando logro:', error?.message);
  }
}

/**
 * 6️⃣ Notificación de HÁBITO OLVIDADO
 * Se dispara cuando no completa un hábito en X días
 */
export async function createForgottenHabitAlert(
  userId: string,
  habit: Habit,
  daysSinceCompletion: number
): Promise<void> {
  try {
    if (daysSinceCompletion < 2) {
      return; // Solo alertar después de 2 días
    }

    console.log('🚨 Alerta: Hábito olvidado');

    let urgency = '';
    if (daysSinceCompletion >= 7) {
      urgency = '¡Urgente! Lleva una semana sin hacerlo.';
    } else if (daysSinceCompletion >= 3) {
      urgency = `Lleva ${daysSinceCompletion} días sin completarlo.`;
    } else {
      urgency = 'Hace poco que no lo completas.';
    }

    await notificationService.createNotification(userId, {
      type: 'alert',
      title: `🚨 Hábito olvidado - ${habit.title}`,
      message: `${urgency} ¡No pierdas tu progreso! Complétalo ahora.`,
      category: 'habits',
      related_id: habit.id,
      action_url: `/dashboard/habits?habit=${habit.id}`,
    });

    console.log('✅ Alerta de hábito olvidado creada');
  } catch (error: any) {
    console.error('❌ Error creando alerta olvidado:', error?.message);
  }
}

/**
 * Función auxiliar: Calcular días sin completar
 */
export function daysSinceLastCompletion(lastLoggedDate?: Date): number {
  if (!lastLoggedDate) return 999; // Nunca completado

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const lastDate = new Date(lastLoggedDate);
  lastDate.setHours(0, 0, 0, 0);

  const diffTime = today.getTime() - lastDate.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return diffDays;
}
