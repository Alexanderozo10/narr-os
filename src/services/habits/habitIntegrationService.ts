/**
 * @file habitIntegrationService.ts
 * @description Servicio de integración de hábitos con otros módulos
 *
 * Proporciona funciones para integrar hábitos con:
 * - Objetivos (avance automático)
 * - Tareas (sincronización bidireccional)
 * - Finanzas (movimientos automáticos)
 * - Calendario (visualización)
 */

import { supabase } from '@/lib/supabase-client';
import { Habit, HabitLog } from '@/types/habit';

// ============================================================================
// INTEGRACIÓN: HÁBITOS ↔ OBJETIVOS
// ============================================================================

/**
 * Vincular un hábito a un objetivo
 * El objetivo avanzará automáticamente cuando se complete el hábito
 */
export async function linkHabitToObjective(
  habitId: string,
  objectiveId: string
): Promise<void> {
  try {
    console.log('🔗 Vinculando hábito a objetivo:', { habitId, objectiveId });

    // Validar que el objetivo existe
    const { data: objective, error: objError } = await supabase
      .from('objectives')
      .select('id')
      .eq('id', objectiveId)
      .single();

    if (objError || !objective) {
      throw new Error(`Objetivo no existe: ${objectiveId}`);
    }

    // Actualizar hábito con targetObjectiveId
    const { error } = await supabase
      .from('habits')
      .update({
        target_objective_id: objectiveId,
        updated_at: new Date().toISOString(),
      })
      .eq('id', habitId);

    if (error) throw error;

    console.log('✅ Hábito vinculado a objetivo exitosamente');
  } catch (error: any) {
    console.error('❌ Error vinculando hábito a objetivo:', error.message);
    throw error;
  }
}

/**
 * Desvincular un hábito de su objetivo
 */
export async function unlinkHabitFromObjective(habitId: string): Promise<void> {
  try {
    console.log('🔗 Desvinculando hábito de objetivo:', habitId);

    const { error } = await supabase
      .from('habits')
      .update({
        target_objective_id: null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', habitId);

    if (error) throw error;

    console.log('✅ Hábito desvinculado exitosamente');
  } catch (error: any) {
    console.error('❌ Error desvinculando hábito:', error.message);
    throw error;
  }
}

/**
 * Actualizar progreso de objetivo cuando se completa un hábito
 * Incrementa el progreso del objetivo en un porcentaje fijo
 */
export async function updateObjectiveProgressFromHabit(
  objectiveId: string,
  incrementPercent: number = 5
): Promise<void> {
  try {
    console.log('📈 Actualizando progreso de objetivo:', {
      objectiveId,
      incrementPercent,
    });

    // Obtener objetivo actual
    const { data: objective, error: getError } = await supabase
      .from('objectives')
      .select('progress, id')
      .eq('id', objectiveId)
      .single();

    if (getError || !objective) {
      throw new Error(`Objetivo no existe: ${objectiveId}`);
    }

    // Calcular nuevo progreso (máximo 100%)
    const currentProgress = objective.progress || 0;
    const newProgress = Math.min(100, currentProgress + incrementPercent);

    // Actualizar objetivo
    const { error: updateError } = await supabase
      .from('objectives')
      .update({
        progress: newProgress,
        updated_at: new Date().toISOString(),
      })
      .eq('id', objectiveId);

    if (updateError) throw updateError;

    console.log('✅ Progreso del objetivo actualizado:', {
      previousProgress: currentProgress,
      newProgress,
      increment: newProgress - currentProgress,
    });
  } catch (error: any) {
    console.error('❌ Error actualizando progreso de objetivo:', error.message);
    throw error;
  }
}

// ============================================================================
// INTEGRACIÓN: HÁBITOS ↔ TAREAS
// ============================================================================

/**
 * Vincular un hábito a una tarea
 */
export async function linkHabitToTask(
  habitId: string,
  taskId: string
): Promise<void> {
  try {
    console.log('🔗 Vinculando hábito a tarea:', { habitId, taskId });

    // Validar que la tarea existe
    const { data: task, error: taskError } = await supabase
      .from('tasks')
      .select('id')
      .eq('id', taskId)
      .single();

    if (taskError || !task) {
      throw new Error(`Tarea no existe: ${taskId}`);
    }

    // Obtener linkedTaskIds actuales
    const { data: habit } = await supabase
      .from('habits')
      .select('linked_task_ids')
      .eq('id', habitId)
      .single();

    const linkedTaskIds = habit?.linked_task_ids || [];
    if (!linkedTaskIds.includes(taskId)) {
      linkedTaskIds.push(taskId);
    }

    // Actualizar hábito
    const { error } = await supabase
      .from('habits')
      .update({
        linked_task_ids: linkedTaskIds,
        updated_at: new Date().toISOString(),
      })
      .eq('id', habitId);

    if (error) throw error;

    // Actualizar TaskRelation
    await supabase
      .from('task_relations')
      .update({ habit_id: habitId })
      .eq('task_id', taskId);

    console.log('✅ Hábito vinculado a tarea exitosamente');
  } catch (error: any) {
    console.error('❌ Error vinculando hábito a tarea:', error.message);
    throw error;
  }
}

/**
 * Desvincular un hábito de una tarea
 */
export async function unlinkHabitFromTask(
  habitId: string,
  taskId: string
): Promise<void> {
  try {
    console.log('🔗 Desvinculando hábito de tarea:', { habitId, taskId });

    // Obtener linkedTaskIds actuales
    const { data: habit } = await supabase
      .from('habits')
      .select('linked_task_ids')
      .eq('id', habitId)
      .single();

    let linkedTaskIds = habit?.linked_task_ids || [];
    linkedTaskIds = linkedTaskIds.filter((id: string) => id !== taskId);

    // Actualizar hábito
    const { error } = await supabase
      .from('habits')
      .update({
        linked_task_ids: linkedTaskIds,
        updated_at: new Date().toISOString(),
      })
      .eq('id', habitId);

    if (error) throw error;

    // Limpiar TaskRelation
    await supabase
      .from('task_relations')
      .update({ habit_id: null })
      .eq('task_id', taskId);

    console.log('✅ Hábito desvinculado de tarea exitosamente');
  } catch (error: any) {
    console.error('❌ Error desvinculando hábito de tarea:', error.message);
    throw error;
  }
}

/**
 * Obtener tareas vinculadas a un hábito
 */
export async function getLinkedTasks(
  habitId: string
): Promise<any[]> {
  try {
    console.log('📋 Obteniendo tareas vinculadas a hábito:', habitId);

    const { data: habit } = await supabase
      .from('habits')
      .select('linked_task_ids')
      .eq('id', habitId)
      .single();

    if (!habit?.linked_task_ids || habit.linked_task_ids.length === 0) {
      return [];
    }

    const { data: tasks } = await supabase
      .from('tasks')
      .select('*')
      .in('id', habit.linked_task_ids);

    console.log('✅ Tareas vinculadas obtenidas:', tasks?.length || 0);
    return tasks || [];
  } catch (error: any) {
    console.error('❌ Error obteniendo tareas vinculadas:', error.message);
    return [];
  }
}

/**
 * Marcar tareas vinculadas como completadas
 */
export async function completeLinkedTasks(habitId: string): Promise<void> {
  try {
    console.log('✅ Marcando tareas vinculadas como completadas:', habitId);

    const linkedTasks = await getLinkedTasks(habitId);

    for (const task of linkedTasks) {
      await supabase
        .from('tasks')
        .update({
          status: 'completed',
          completed_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', task.id);
    }

    console.log('✅ Tareas vinculadas marcadas como completadas:', linkedTasks.length);
  } catch (error: any) {
    console.error('❌ Error marcando tareas como completadas:', error.message);
    throw error;
  }
}

// ============================================================================
// INTEGRACIÓN: HÁBITOS ↔ FINANZAS
// ============================================================================

/**
 * Vincular un hábito a una cuenta de ahorro
 */
export async function linkHabitToSavingsAccount(
  habitId: string,
  accountId: string,
  amountPerCompletion: number,
  savingsGoal?: number
): Promise<void> {
  try {
    console.log('💰 Vinculando hábito a cuenta de ahorro:', {
      habitId,
      accountId,
      amountPerCompletion,
    });

    // Validar que la cuenta existe
    const { data: account, error: accountError } = await supabase
      .from('accounts')
      .select('id, balance')
      .eq('id', accountId)
      .single();

    if (accountError || !account) {
      throw new Error(`Cuenta no existe: ${accountId}`);
    }

    // Actualizar hábito
    const { error } = await supabase
      .from('habits')
      .update({
        savings_account_id: accountId,
        savings_amount_per_day: amountPerCompletion,
        savings_goal: savingsGoal || null,
        total_saved: 0,
        updated_at: new Date().toISOString(),
      })
      .eq('id', habitId);

    if (error) throw error;

    console.log('✅ Hábito vinculado a cuenta de ahorro exitosamente');
  } catch (error: any) {
    console.error('❌ Error vinculando hábito a ahorro:', error.message);
    throw error;
  }
}

/**
 * Desvincular un hábito de su cuenta de ahorro
 */
export async function unlinkHabitFromSavingsAccount(habitId: string): Promise<void> {
  try {
    console.log('💰 Desvinculando hábito de cuenta de ahorro:', habitId);

    const { error } = await supabase
      .from('habits')
      .update({
        savings_account_id: null,
        savings_amount_per_day: null,
        savings_goal: null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', habitId);

    if (error) throw error;

    console.log('✅ Hábito desvinculado de ahorro exitosamente');
  } catch (error: any) {
    console.error('❌ Error desvinculando hábito de ahorro:', error.message);
    throw error;
  }
}

/**
 * Procesar movimiento de ahorro cuando se completa un hábito
 */
export async function processSavingsMovement(
  habitId: string,
  userId: string
): Promise<void> {
  try {
    console.log('💰 Procesando movimiento de ahorro:', habitId);

    // Obtener datos del hábito
    const { data: habit, error: habitError } = await supabase
      .from('habits')
      .select('savings_account_id, savings_amount_per_day, total_saved, savings_goal')
      .eq('id', habitId)
      .single();

    if (habitError || !habit?.savings_account_id) {
      console.log('⚠️ Hábito no tiene cuenta de ahorro vinculada');
      return;
    }

    const amount = habit.savings_amount_per_day || 0;
    if (amount <= 0) return;

    // Obtener cuenta
    const { data: account } = await supabase
      .from('accounts')
      .select('id, balance')
      .eq('id', habit.savings_account_id)
      .single();

    if (!account) {
      throw new Error(`Cuenta de ahorro no existe: ${habit.savings_account_id}`);
    }

    // Crear movimiento de ahorro
    const { error: movementError } = await supabase
      .from('movements')
      .insert([
        {
          user_id: userId,
          type: 'savings',
          amount,
          from_account_id: null,
          to_account_id: habit.savings_account_id,
          category: 'savings',
          description: `Ahorro automático desde hábito: ${habitId}`,
          created_at: new Date(),
        },
      ]);

    if (movementError) throw movementError;

    // Actualizar balance de cuenta
    const newBalance = account.balance + amount;
    await supabase
      .from('accounts')
      .update({ balance: newBalance })
      .eq('id', habit.savings_account_id);

    // Actualizar total_saved en hábito
    const totalSaved = (habit.total_saved || 0) + amount;
    await supabase
      .from('habits')
      .update({
        total_saved: totalSaved,
        updated_at: new Date().toISOString(),
      })
      .eq('id', habitId);

    console.log('✅ Movimiento de ahorro procesado:', {
      amount,
      newBalance,
      totalSaved,
      goalReached: habit.savings_goal ? totalSaved >= habit.savings_goal : false,
    });
  } catch (error: any) {
    console.error('❌ Error procesando movimiento de ahorro:', error.message);
    throw error;
  }
}

// ============================================================================
// INTEGRACIÓN: HÁBITOS ↔ CALENDARIO
// ============================================================================

/**
 * Obtener datos de hábitos para un día específico
 */
export async function getHabitsForDay(
  userId: string,
  date: Date
): Promise<any[]> {
  try {
    console.log('📅 Obteniendo hábitos para el día:', date);

    const dateStr = date.toISOString().split('T')[0];

    // Obtener hábitos activos del usuario
    const { data: habits, error: habitsError } = await supabase
      .from('habits')
      .select('*')
      .eq('user_id', userId)
      .eq('status', 'active');

    if (habitsError || !habits) return [];

    // Obtener logs de hoy
    const { data: logs } = await supabase
      .from('habit_logs')
      .select('*')
      .eq('user_id', userId)
      .eq('log_date', dateStr);

    // Combinar datos
    const habitsForDay = habits.map((habit: any) => {
      const log = logs?.find((l: any) => l.habit_id === habit.id);
      return {
        ...habit,
        completed: log ? (log.value || 0) > 0 : false,
        logValue: log?.value,
        logId: log?.id,
      };
    });

    console.log('✅ Hábitos del día obtenidos:', habitsForDay.length);
    return habitsForDay;
  } catch (error: any) {
    console.error('❌ Error obteniendo hábitos del día:', error.message);
    return [];
  }
}

/**
 * Obtener datos de calendario para un mes completo
 */
export async function getCalendarData(
  userId: string,
  year: number,
  month: number
): Promise<Map<string, any>> {
  try {
    console.log('📅 Cargando datos de calendario:', { year, month });

    // Calcular fechas del mes
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);

    // Obtener logs del mes
    const { data: logs } = await supabase
      .from('habit_logs')
      .select('*')
      .eq('user_id', userId)
      .gte('log_date', startDate.toISOString().split('T')[0])
      .lte('log_date', endDate.toISOString().split('T')[0]);

    // Obtener hábitos del usuario
    const { data: habits } = await supabase
      .from('habits')
      .select('*')
      .eq('user_id', userId)
      .eq('status', 'active');

    // Agrupar logs por fecha
    const calendarMap = new Map<string, any>();

    for (let day = 1; day <= endDate.getDate(); day++) {
      const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(
        2,
        '0'
      )}`;
      const dateObj = new Date(`${dateStr}T00:00:00Z`);

      const dayLogs = logs?.filter((l: any) => l.log_date === dateStr) || [];
      const completedCount = dayLogs.filter((l: any) => (l.value || 0) > 0).length;
      const totalCount = habits?.length || 0;

      calendarMap.set(dateStr, {
        date: dateObj,
        totalHabits: totalCount,
        completedHabits: completedCount,
        pendingHabits: totalCount - completedCount,
        completionRate:
          totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0,
        logs: dayLogs,
      });
    }

    console.log('✅ Datos de calendario cargados:', calendarMap.size, 'días');
    return calendarMap;
  } catch (error: any) {
    console.error('❌ Error cargando datos de calendario:', error.message);
    return new Map();
  }
}

/**
 * Obtener contribuciones (estilo GitHub) para el año
 */
export async function getContributionData(userId: string, year: number): Promise<Map<string, number>> {
  try {
    console.log('📊 Cargando datos de contribución para el año:', year);

    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 31);

    const { data: logs } = await supabase
      .from('habit_logs')
      .select('*')
      .eq('user_id', userId)
      .gte('log_date', startDate.toISOString().split('T')[0])
      .lte('log_date', endDate.toISOString().split('T')[0]);

    // Agrupar por fecha
    const contributions = new Map<string, number>();

    logs?.forEach((log: any) => {
      if ((log.value || 0) > 0) {
        contributions.set(log.log_date, (contributions.get(log.log_date) || 0) + 1);
      }
    });

    console.log('✅ Datos de contribución cargados');
    return contributions;
  } catch (error: any) {
    console.error('❌ Error cargando datos de contribución:', error.message);
    return new Map();
  }
}
