/**
 * @file accountService.ts
 * @description Servicio para gestionar cuentas en Supabase
 */

import { createClient } from '@supabase/supabase-js';
import { Account } from '@/types/finance';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Obtener todas las cuentas del usuario
 */
export async function getAccounts(userId: string): Promise<Account[]> {
  try {
    const { data, error } = await supabase
      .from('accounts')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching accounts:', error);
    return [];
  }
}

/**
 * Crear nueva cuenta
 */
export async function createAccount(
  userId: string,
  account: Omit<Account, 'id' | 'userId' | 'createdAt' | 'updatedAt'>
) {
  try {
    const { data, error } = await supabase
      .from('accounts')
      .insert([
        {
          user_id: userId,
          name: account.name,
          bank: account.bank,
          type: account.type,
          balance: account.balance,
          currency: account.currency,
          is_active: account.isActive,
          description: account.description,
          color: account.color,
          icon: account.icon,
          created_at: new Date(),
          updated_at: new Date(),
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error creating account:', error);
    throw error;
  }
}

/**
 * Actualizar cuenta
 */
export async function updateAccount(accountId: string, updates: Partial<Account>) {
  try {
    const { data, error } = await supabase
      .from('accounts')
      .update({
        ...updates,
        updated_at: new Date(),
      })
      .eq('id', accountId)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error updating account:', error);
    throw error;
  }
}

/**
 * Eliminar cuenta
 */
export async function deleteAccount(accountId: string) {
  try {
    const { error } = await supabase
      .from('accounts')
      .delete()
      .eq('id', accountId);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Error deleting account:', error);
    throw error;
  }
}

/**
 * Actualizar balance de cuenta
 */
export async function updateAccountBalance(accountId: string, newBalance: number) {
  try {
    const { data, error } = await supabase
      .from('accounts')
      .update({
        balance: newBalance,
        updated_at: new Date(),
      })
      .eq('id', accountId)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error updating account balance:', error);
    throw error;
  }
}

/**
 * Obtener cuentas activas
 */
export async function getActiveAccounts(userId: string): Promise<Account[]> {
  try {
    const { data, error } = await supabase
      .from('accounts')
      .select('*')
      .eq('user_id', userId)
      .eq('is_active', true)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching active accounts:', error);
    return [];
  }
}

/**
 * Obtener balance total
 */
export async function getTotalBalance(userId: string): Promise<number> {
  try {
    const { data, error } = await supabase
      .from('accounts')
      .select('balance')
      .eq('user_id', userId);

    if (error) throw error;

    return data?.reduce((sum, account) => sum + (account.balance || 0), 0) || 0;
  } catch (error) {
    console.error('Error fetching total balance:', error);
    return 0;
  }
}
