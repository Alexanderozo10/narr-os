/**
 * @file movementService.ts
 * @description Servicio para gestionar movimientos en Supabase
 */

import { supabase } from '@/lib/supabase-client';
import { Movement } from '@/types/finance';

/**
 * Obtener todos los movimientos del usuario
 */
export async function getMovements(userId: string): Promise<Movement[]> {
  try {
    if (!userId || userId.trim() === '') {
      console.warn('⚠️ getMovements: No valid userId - returning empty (demo mode)');
      return [];
    }

    console.log('📡 Fetching movements for user:', userId);

    const { data, error } = await supabase
      .from('movements')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false });

    if (error) {
      console.error('❌ Supabase error fetching movements:', {
        message: error.message || 'No message',
        code: error.code || 'No code',
        details: error.details || 'No details',
        hint: error.hint || 'No hint',
        status: (error as any).status,
      });
      throw error;
    }

    console.log('✅ Movements fetched successfully:', data?.length || 0, 'movements');
    return data || [];
  } catch (error: any) {
    console.error('❌ Error fetching movements:', {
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
 * Crear nuevo movimiento
 */
export async function createMovement(userId: string, movement: Omit<Movement, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) {
  try {
    // ✅ VALIDACIÓN: accountId es OBLIGATORIO (excepto para transfers entre cuentas)
    if (!movement.accountId || movement.accountId.trim() === '') {
      const error = new Error('❌ accountId es obligatorio - debes seleccionar una cuenta');
      console.error(error.message);
      throw error;
    }

    console.log('📡 Creando movimiento en Supabase para userId:', userId);
    console.log('📝 Datos del movimiento:', movement);

    const { data, error } = await supabase
      .from('movements')
      .insert([
        {
          user_id: userId,
          type: movement.type,
          amount: movement.amount,
          account_id: movement.accountId || null, // Guardar accountId del cliente
          target_account_id: movement.targetAccountId || null,
          category: movement.category,
          subcategory: movement.subcategory,
          payment_method: movement.paymentMethod,
          date: movement.date,
          description: movement.description,
          tags: movement.tags,
          is_recurring: movement.isRecurring,
          frequency: movement.frequency,
          created_at: new Date(),
          updated_at: new Date(),
        },
      ])
      .select()
      .single();

    if (error) {
      console.error('❌ Supabase error creating movement:', {
        message: error.message || 'No message',
        code: error.code || 'No code',
        details: error.details || 'No details',
        hint: error.hint || 'No hint',
        status: (error as any).status,
      });
      throw error;
    }

    console.log('✅ Movimiento creado exitosamente:', data);
    return data;
  } catch (error: any) {
    console.error('❌ Error creating movement:', {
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
 * Actualizar movimiento
 */
export async function updateMovement(movementId: string, updates: Partial<Movement>) {
  try {
    const { data, error } = await supabase
      .from('movements')
      .update({
        ...updates,
        updated_at: new Date(),
      })
      .eq('id', movementId)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error updating movement:', error);
    throw error;
  }
}

/**
 * Eliminar movimiento
 */
export async function deleteMovement(movementId: string) {
  try {
    if (!movementId) {
      throw new Error('Movement ID is required');
    }

    console.log('🗑️ Deleting movement with ID:', movementId);

    const { data, error } = await supabase
      .from('movements')
      .delete()
      .eq('id', movementId)
      .select()
      .single();

    if (error) {
      console.error('❌ Supabase error deleting movement:', {
        message: error.message || 'No message',
        code: error.code || 'No code',
        status: (error as any).status,
        hint: error.hint || 'No hint',
      });
      throw error;
    }

    console.log('✅ Movement deleted successfully:', data);
    return true;
  } catch (error: any) {
    console.error('❌ Error deleting movement:', {
      message: error?.message || 'Unknown error',
      code: error?.code,
      hint: error?.hint,
    });
    throw error;
  }
}

/**
 * Obtener movimientos filtrados por fecha
 */
export async function getMovementsByDateRange(
  userId: string,
  startDate: Date,
  endDate: Date
) {
  try {
    const { data, error } = await supabase
      .from('movements')
      .select('*')
      .eq('user_id', userId)
      .gte('date', startDate.toISOString())
      .lte('date', endDate.toISOString())
      .order('date', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching movements by date range:', error);
    return [];
  }
}

/**
 * Obtener movimientos por cuenta
 */
export async function getMovementsByAccount(userId: string, accountId: string) {
  try {
    const { data, error } = await supabase
      .from('movements')
      .select('*')
      .eq('user_id', userId)
      .or(`account_id.eq.${accountId},target_account_id.eq.${accountId}`)
      .order('date', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching movements by account:', error);
    return [];
  }
}

/**
 * Obtener movimientos por categoría
 */
export async function getMovementsByCategory(userId: string, category: string) {
  try {
    const { data, error } = await supabase
      .from('movements')
      .select('*')
      .eq('user_id', userId)
      .eq('category', category)
      .order('date', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching movements by category:', error);
    return [];
  }
}
