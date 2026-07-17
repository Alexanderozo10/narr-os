/**
 * @file habitService.ts
 * @description Servicio para gestionar hábitos en Supabase
 */

import { supabase } from '@/lib/supabase-client';
import { Habit } from '@/types/habit';

/**
 * Obtener todos los hábitos del usuario con cálculo de progreso
 */
export async function getHabits(userId: string): Promise<Habit[]> {
  try {
    if (!userId || userId.trim() === '') {
      console.warn('⚠️ getHabits: No valid userId - returning empty (demo mode)');
      return [];
    }

    console.log('📡 Fetching habits for user:', userId);

    const { data, error } = await supabase
      .from('habits')
      .select('*')
      .eq('user_id', userId)
      .eq('active', true)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('❌ Supabase error fetching habits:', {
        message: error.message || 'No message',
        code: error.code || 'No code',
        details: error.details || 'No details',
        hint: error.hint || 'No hint',
        status: (error as any).status,
      });
      throw error;
    }

    console.log('✅ Habits fetched successfully:', data?.length || 0, 'habits');
    // Transformar todos los hábitos en paralelo
    return Promise.all((data || []).map(transformHabitFromDB));
  } catch (error: any) {
    console.error('❌ Error fetching habits:', {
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
 * Crear nuevo hábito
 */
export async function createHabit(userId: string, habitData: any): Promise<any> {
  try {
    if (!habitData.title || habitData.title.trim() === '') {
      const error = new Error('❌ title es obligatorio - debes ingresar un título');
      console.error(error.message);
      throw error;
    }

    console.log('📡 Creando hábito en Supabase para userId:', userId);
    console.log('📝 Datos del hábito:', {
      title: habitData.title,
      category: habitData.category,
      frequency: habitData.frequency,
    });

    const { data, error } = await supabase
      .from('habits')
      .insert([
        {
          user_id: userId,
          title: habitData.title,
          description: habitData.description || null,
          emoji: habitData.emoji || '🎯',
          color: habitData.color || '#f59e0b',
          category: habitData.category,
          frequency: habitData.frequency,
          active: true,
          current_streak: 0,
          best_streak: 0,
          completed_today: false,
          last_completed_date: null,
          xp_total: habitData.xpReward || 50,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          deleted_at: null,
        },
      ])
      .select()
      .single();

    if (error) {
      console.error('❌ Supabase error creating habit:', {
        message: error.message || 'No message',
        code: error.code || 'No code',
        details: error.details || 'No details',
        hint: error.hint || 'No hint',
        status: (error as any).status,
      });
      throw error;
    }

    console.log('✅ Hábito creado exitosamente:', data);
    return await transformHabitFromDB(data);
  } catch (error: any) {
    console.error('❌ Error creating habit:', {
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
 * Actualizar hábito
 */
export async function updateHabit(habitId: string, updates: any): Promise<any> {
  try {
    console.log('📝 Actualizando hábito:', habitId, 'con updates:', Object.keys(updates));

    const payload: any = {
      updated_at: new Date().toISOString(),
    };

    // Mapeo de campos reales de la tabla
    if (updates.title !== undefined) payload.title = updates.title;
    if (updates.description !== undefined) payload.description = updates.description;
    if (updates.emoji !== undefined) payload.emoji = updates.emoji;
    if (updates.color !== undefined) payload.color = updates.color;
    if (updates.category !== undefined) payload.category = updates.category;
    if (updates.frequency !== undefined) payload.frequency = updates.frequency;
    if (updates.active !== undefined) payload.active = updates.active;
    if (updates.currentStreak !== undefined) payload.current_streak = updates.currentStreak;
    if (updates.bestStreak !== undefined) payload.best_streak = updates.bestStreak;
    if (updates.completedToday !== undefined) payload.completed_today = updates.completedToday;
    if (updates.lastCompletedDate !== undefined) payload.last_completed_date = updates.lastCompletedDate;
    if (updates.xpTotal !== undefined) payload.xp_total = updates.xpTotal;

    console.log('📊 Payload final:', payload);

    const { data, error } = await supabase
      .from('habits')
      .update(payload)
      .eq('id', habitId)
      .select()
      .single();

    if (error) {
      console.error('❌ Supabase error updating habit:', {
        message: error.message || 'No message',
        code: error.code || 'No code',
        details: error.details || 'No details',
      });
      throw error;
    }

    console.log('✅ Hábito actualizado:', data);
    return await transformHabitFromDB(data);
  } catch (error: any) {
    console.error('❌ Error updating habit:', error?.message);
    throw error;
  }
}

/**
 * Eliminar hábito (soft delete)
 */
export async function deleteHabit(habitId: string): Promise<void> {
  try {
    console.log('🗑️ Eliminando hábito:', habitId);

    const { error } = await supabase
      .from('habits')
      .update({ deleted_at: new Date().toISOString(), active: false })
      .eq('id', habitId);

    if (error) {
      console.error('❌ Supabase error deleting habit:', error.message);
      throw error;
    }

    console.log('✅ Hábito eliminado');
  } catch (error: any) {
    console.error('❌ Error deleting habit:', error?.message);
    throw error;
  }
}

/**
 * Registrar que se completó un hábito
 */
export async function logHabit(userId: string, habitId: string, completed: boolean, value?: number, notes?: string): Promise<any> {
  try {
    console.log('✅ Registrando hábito:', habitId, 'completado:', completed);

    // Actualizar el hábito con la fecha de última completación
    if (completed) {
      const today = new Date().toISOString().split('T')[0];
      const { data: habitData } = await supabase
        .from('habits')
        .select('current_streak, last_completed_date')
        .eq('id', habitId)
        .single();

      let newStreak = 1;
      if (habitData?.last_completed_date) {
        const lastDate = new Date(habitData.last_completed_date);
        const todayDate = new Date(today);
        const diff = (todayDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24);

        if (Math.abs(diff) < 1) {
          // Completado hoy
          return { isAlreadyCompleted: true };
        } else if (diff === 1) {
          // Día consecutivo
          newStreak = (habitData.current_streak || 0) + 1;
        }
      }

      await updateHabit(habitId, {
        completedToday: true,
        lastCompletedDate: today,
        currentStreak: newStreak,
      });
    }

    // Crear log en habit_logs (estructura real: id, user_id, habit_id, log_date, value, created_at)
    const today = new Date().toISOString().split('T')[0];
    const { data, error } = await supabase
      .from('habit_logs')
      .insert([
        {
          habit_id: habitId,
          user_id: userId,
          log_date: today,
          value: value || null,
          created_at: new Date(),
        },
      ])
      .select()
      .single();

    if (error) {
      console.error('❌ Error logging habit:', error.message);
      throw error;
    }

    console.log('✅ Hábito registrado:', data);
    return data;
  } catch (error: any) {
    console.error('❌ Error logging habit:', error?.message);
    throw error;
  }
}

/**
 * Obtener logs de un hábito
 */
export async function getHabitLogs(habitId: string, days: number = 30): Promise<any[]> {
  try {
    console.log('📥 Obteniendo logs del hábito:', habitId);

    const fromDate = new Date();
    fromDate.setDate(fromDate.getDate() - days);
    const fromDateStr = fromDate.toISOString().split('T')[0]; // Formato YYYY-MM-DD

    const { data, error } = await supabase
      .from('habit_logs')
      .select('*')
      .eq('habit_id', habitId)
      .gte('log_date', fromDateStr)
      .order('log_date', { ascending: false });

    if (error) {
      console.error('❌ Error fetching habit logs:', error.message);
      return [];
    }

    console.log('✅ Logs obtenidos:', data?.length || 0, 'registros');
    return data || [];
  } catch (error: any) {
    console.error('❌ Error fetching habit logs:', error?.message);
    return [];
  }
}

/**
 * Transformar datos de BD a formato de aplicación
 * Calcula el completion rate: 100% si se completó hoy, sino basado en la racha
 */
async function transformHabitFromDB(dbHabit: any): Promise<Habit> {
  try {
    // Verificar si se completó hoy
    const today = new Date().toISOString().split('T')[0];
    const completedToday = dbHabit.last_completed_date && dbHabit.last_completed_date.split('T')[0] === today;

    // Obtener logs de los últimos 30 días para estadísticas
    const logs = await getHabitLogs(dbHabit.id, 30);
    const uniqueDates = new Set(logs.map((log: any) => log.log_date));
    const totalCompleted = uniqueDates.size;

    // Completition rate DIARIO:
    // - Si se completó hoy → 100%
    // - Si no se completó hoy → 0%
    // (También se puede basar en la racha, pero es más intuitivo así)
    const completionRate = completedToday ? 100 : 0;

    console.log(`📊 ${dbHabit.title}:`);
    console.log(`   Completado hoy: ${completedToday ? '✅ SÍ' : '❌ NO'}`);
    console.log(`   Progreso hoy: ${completionRate}%`);
    console.log(`   Días completados (últimos 30): ${totalCompleted}`);
    console.log(`   Racha actual: ${dbHabit.current_streak} días`);

    return {
      id: dbHabit.id,
      userId: dbHabit.user_id,
      title: dbHabit.title,
      description: dbHabit.description,
      emoji: dbHabit.emoji || '🎯',
      color: dbHabit.color,
      category: dbHabit.category,
      status: dbHabit.active ? 'active' : 'paused',
      difficulty: 'medium',
      energyRequired: 'medium',
      type: 'boolean',
      frequency: dbHabit.frequency,
      currentStreak: dbHabit.current_streak || 0,
      longestStreak: dbHabit.best_streak || 0,
      totalCompleted,
      completionRate, // 100% si se completó hoy, 0% si no
      xpReward: dbHabit.xp_total || 0,
      coinsReward: 0,
      lifeScoreImpact: 0,
      reminderEnabled: true,
      createdAt: new Date(dbHabit.created_at),
      updatedAt: new Date(dbHabit.updated_at),
      lastLoggedDate: dbHabit.last_completed_date ? new Date(dbHabit.last_completed_date) : undefined,
    } as Habit;
  } catch (error) {
    console.error('❌ Error transformando hábito:', error);
    // Retornar con valores por defecto si hay error
    return {
      id: dbHabit.id,
      userId: dbHabit.user_id,
      title: dbHabit.title,
      description: dbHabit.description,
      emoji: dbHabit.emoji || '🎯',
      color: dbHabit.color,
      category: dbHabit.category,
      status: dbHabit.active ? 'active' : 'paused',
      difficulty: 'medium',
      energyRequired: 'medium',
      type: 'boolean',
      frequency: dbHabit.frequency,
      currentStreak: dbHabit.current_streak || 0,
      longestStreak: dbHabit.best_streak || 0,
      totalCompleted: 0,
      completionRate: 0,
      xpReward: dbHabit.xp_total || 0,
      coinsReward: 0,
      lifeScoreImpact: 0,
      reminderEnabled: true,
      createdAt: new Date(dbHabit.created_at),
      updatedAt: new Date(dbHabit.updated_at),
      lastLoggedDate: dbHabit.last_completed_date ? new Date(dbHabit.last_completed_date) : undefined,
    } as Habit;
  }
}
