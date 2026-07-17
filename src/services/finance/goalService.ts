/**
 * @file goalService.ts
 * @description Servicio para gestionar metas de ahorro en Supabase
 */

import { supabase } from '@/lib/supabase-client';
import { SavingGoal } from '@/types/finance';

/**
 * Obtener todas las metas del usuario
 */
export async function getGoals(userId: string): Promise<SavingGoal[]> {
  try {
    if (!userId || userId.trim() === '') {
      console.warn('⚠️ getGoals: No valid userId - returning empty (demo mode)');
      return [];
    }

    console.log('📡 Fetching goals for user:', userId);

    const { data, error } = await supabase
      .from('saving_goals')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('❌ Supabase error fetching goals:', {
        message: error.message || 'No message',
        code: error.code || 'No code',
        details: error.details || 'No details',
        hint: error.hint || 'No hint',
        status: (error as any).status,
      });
      throw error;
    }
    console.log('✅ Goals fetched successfully:', data?.length || 0, 'goals');
    return data || [];
  } catch (error: any) {
    console.error('❌ Error fetching goals:', {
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
 * Crear nueva meta
 */
export async function createGoal(
  userId: string,
  goal: Omit<SavingGoal, 'id' | 'userId' | 'createdAt' | 'updatedAt'>
) {
  try {
    console.log('📡 Creando meta en Supabase para userId:', userId);
    console.log('📝 Datos de la meta:', {
      title: goal.title,
      targetAmount: goal.targetAmount,
      currentAmount: goal.currentAmount,
      targetDate: goal.targetDate,
    });

    const { data, error } = await supabase
      .from('saving_goals')
      .insert([
        {
          user_id: userId,
          title: goal.title,
          target_amount: goal.targetAmount,
          current_amount: goal.currentAmount,
          target_date: goal.targetDate,
          priority: goal.priority,
          status: goal.status,
          emoji: goal.emoji,
          description: goal.description,
          created_at: new Date(),
          updated_at: new Date(),
        },
      ])
      .select()
      .single();

    if (error) {
      console.error('❌ Supabase error creating goal:', {
        message: error.message || 'No message',
        code: error.code || 'No code',
        details: error.details || 'No details',
        hint: error.hint || 'No hint',
        status: (error as any).status,
      });
      throw error;
    }

    console.log('✅ Meta creada exitosamente:', data);
    return data;
  } catch (error: any) {
    console.error('❌ Error creating goal:', {
      name: error?.name,
      message: error?.message || 'Unknown error',
      code: error?.code,
      details: error?.details,
      hint: error?.hint,
      status: (error as any)?.status,
      toString: error?.toString?.(),
    });
    throw error;
  }
}

/**
 * Actualizar meta
 */
export async function updateGoal(goalId: string, updates: Partial<SavingGoal>) {
  try {
    // ✅ Convertir camelCase a snake_case para Supabase
    const supabaseUpdates: any = {};

    if (updates.title !== undefined) supabaseUpdates.title = updates.title;
    if (updates.currentAmount !== undefined) supabaseUpdates.current_amount = updates.currentAmount;
    if (updates.targetAmount !== undefined) supabaseUpdates.target_amount = updates.targetAmount;
    if (updates.targetDate !== undefined) supabaseUpdates.target_date = updates.targetDate;
    if (updates.priority !== undefined) supabaseUpdates.priority = updates.priority;
    if (updates.status !== undefined) supabaseUpdates.status = updates.status;
    if (updates.emoji !== undefined) supabaseUpdates.emoji = updates.emoji;
    if (updates.description !== undefined) supabaseUpdates.description = updates.description;

    const { data, error } = await supabase
      .from('saving_goals')
      .update({
        ...supabaseUpdates,
        updated_at: new Date(),
      })
      .eq('id', goalId)
      .select()
      .single();

    if (error) throw error;

    // ✅ Transformar respuesta de Supabase (snake_case → camelCase)
    const transformed = {
      ...data,
      currentAmount: data.current_amount,
      targetAmount: data.target_amount,
      targetDate: data.target_date ? new Date(data.target_date) : data.targetDate,
      userId: data.user_id,
      createdAt: data.created_at ? new Date(data.created_at) : data.createdAt,
      updatedAt: data.updated_at ? new Date(data.updated_at) : data.updatedAt,
    };

    return transformed;
  } catch (error) {
    console.error('Error updating goal:', error);
    throw error;
  }
}

/**
 * Eliminar meta
 */
export async function deleteGoal(goalId: string) {
  try {
    const { error } = await supabase
      .from('saving_goals')
      .delete()
      .eq('id', goalId);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Error deleting goal:', error);
    throw error;
  }
}

/**
 * Agregar dinero a una meta
 */
export async function addToGoal(goalId: string, amount: number) {
  try {
    // Obtener la meta actual
    const { data: goal, error: fetchError } = await supabase
      .from('saving_goals')
      .select('current_amount, target_amount')
      .eq('id', goalId)
      .single();

    if (fetchError) throw fetchError;

    const newAmount = Math.min(goal.current_amount + amount, goal.target_amount);
    const isCompleted = newAmount >= goal.target_amount;

    // Actualizar la meta
    const { data, error: updateError } = await supabase
      .from('saving_goals')
      .update({
        current_amount: newAmount,
        status: isCompleted ? 'completed' : 'active',
        updated_at: new Date(),
      })
      .eq('id', goalId)
      .select()
      .single();

    if (updateError) throw updateError;
    return data;
  } catch (error) {
    console.error('Error adding to goal:', error);
    throw error;
  }
}

/**
 * Obtener metas activas
 */
export async function getActiveGoals(userId: string): Promise<SavingGoal[]> {
  try {
    const { data, error } = await supabase
      .from('saving_goals')
      .select('*')
      .eq('user_id', userId)
      .eq('status', 'active')
      .order('priority', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching active goals:', error);
    return [];
  }
}

/**
 * Obtener metas completadas
 */
export async function getCompletedGoals(userId: string): Promise<SavingGoal[]> {
  try {
    const { data, error } = await supabase
      .from('saving_goals')
      .select('*')
      .eq('user_id', userId)
      .eq('status', 'completed')
      .order('updated_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching completed goals:', error);
    return [];
  }
}
