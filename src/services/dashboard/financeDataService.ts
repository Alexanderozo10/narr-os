/**
 * @file financeDataService.ts
 * @description Obtiene datos de Finanzas para el Dashboard
 */

import { supabase } from '@/lib/supabase-client';
import { FinanceSummary } from '@/types/dashboard/dashboard.types';

/**
 * Obtiene el resumen financiero del usuario para el mes actual
 *
 * @param userId - ID del usuario
 * @returns Resumen financiero
 */
export async function getFinancesSummary(userId: string): Promise<FinanceSummary> {
  try {
    // Obtener el mes actual
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    // Obtener movimientos financieros del mes actual
    const { data: movements, error: movementError } = await supabase
      .from('financial_movements')
      .select('id, amount, type, category, created_at')
      .eq('user_id', userId)
      .gte('created_at', monthStart.toISOString())
      .lte('created_at', monthEnd.toISOString())
      .is('deleted_at', null);

    if (movementError) {
      // Silently return default - normal behavior on fresh instances
      return getDefaultFinanceSummary();
    }

    // Obtener metas de ahorro
    const { data: savingGoals, error: goalsError } = await supabase
      .from('saving_goals')
      .select('id, target_amount, current_amount')
      .eq('user_id', userId)
      .is('deleted_at', null);

    if (goalsError) {
      // Silently return default - normal behavior on fresh instances
      return getDefaultFinanceSummary();
    }

    // Asegurar que movements es un array
    const movementsArray = movements || [];

    // Calcular totales
    const totalIncome = movementsArray
      .filter((m) => m.type === 'income')
      .reduce((sum, m) => sum + m.amount, 0);

    const totalExpenses = movementsArray
      .filter((m) => m.type === 'expense')
      .reduce((sum, m) => sum + m.amount, 0);

    const monthlyBalance = totalIncome - totalExpenses;

    // Ahorro calculado
    const savingsAmount = movementsArray
      .filter((m) => m.type === 'saving')
      .reduce((sum, m) => sum + m.amount, 0);

    // Meta de ahorro (suma de todas las metas)
    const savingsGoal = savingGoals
      ? savingGoals.reduce((sum, g) => sum + g.target_amount, 0)
      : 0;

    const savingsPercentage =
      savingsGoal > 0 ? Math.round((savingsAmount / savingsGoal) * 100) : 0;

    // Obtener investimentos
    const { data: investments } = await supabase
      .from('investments')
      .select('amount')
      .eq('user_id', userId)
      .is('deleted_at', null);

    const investmentsTotal = investments
      ? investments.reduce((sum, i) => sum + (i.amount || 0), 0)
      : 0;

    // Obtener deudas
    const { data: debts } = await supabase
      .from('debts')
      .select('amount')
      .eq('user_id', userId)
      .is('deleted_at', null);

    const debtsTotal = debts ? debts.reduce((sum, d) => sum + (d.amount || 0), 0) : 0;

    // Patrimonio neto = activos - pasivos
    // Activos: saldo disponible + inversiones
    // Pasivos: deudas
    const netWorth = monthlyBalance + investmentsTotal - debtsTotal;

    return {
      netWorth: Math.max(netWorth, 0),
      availableMoney: Math.max(monthlyBalance, 0),
      monthlyBalance,
      totalIncome,
      totalExpenses,
      savingsAmount,
      savingsGoal,
      savingsPercentage,
      investments: investmentsTotal,
      debts: debtsTotal,
      monthToDateBalance: monthlyBalance,
    };
  } catch (error) {
    // Silently return default on error
    return getDefaultFinanceSummary();
  }
}

/**
 * Obtiene gastos recientes
 *
 * @param userId - ID del usuario
 * @param limit - Número de gastos a retornar
 * @returns Array de gastos recientes
 */
export async function getRecentExpenses(
  userId: string,
  limit: number = 5
): Promise<
  Array<{
    id: string;
    description: string;
    amount: number;
    category: string;
    date: string;
  }>
> {
  try {
    const { data: expenses, error } = await supabase
      .from('financial_movements')
      .select('id, description, amount, category, created_at')
      .eq('user_id', userId)
      .eq('type', 'expense')
      .is('deleted_at', null)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error || !expenses) {
      return [];
    }

    return expenses.map((e) => ({
      id: e.id,
      description: e.description,
      amount: e.amount,
      category: e.category,
      date: e.created_at,
    }));
  } catch (error) {
    return [];
  }
}

/**
 * Obtiene ingresos recientes
 *
 * @param userId - ID del usuario
 * @param limit - Número de ingresos a retornar
 * @returns Array de ingresos recientes
 */
export async function getRecentIncome(
  userId: string,
  limit: number = 5
): Promise<
  Array<{
    id: string;
    description: string;
    amount: number;
    category: string;
    date: string;
  }>
> {
  try {
    const { data: income, error } = await supabase
      .from('financial_movements')
      .select('id, description, amount, category, created_at')
      .eq('user_id', userId)
      .eq('type', 'income')
      .is('deleted_at', null)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error || !income) {
      return [];
    }

    return income.map((i) => ({
      id: i.id,
      description: i.description,
      amount: i.amount,
      category: i.category,
      date: i.created_at,
    }));
  } catch (error) {
    return [];
  }
}

/**
 * Obtiene el gasto más alto del mes
 *
 * @param userId - ID del usuario
 * @returns Monto del gasto más alto
 */
export async function getLargestExpenseThisMonth(userId: string): Promise<number> {
  try {
    const supabase = createClient();

    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    const { data: expenses, error } = await supabase
      .from('financial_movements')
      .select('amount')
      .eq('user_id', userId)
      .eq('type', 'expense')
      .gte('created_at', monthStart.toISOString())
      .is('deleted_at', null)
      .order('amount', { ascending: false })
      .limit(1);

    if (error || !expenses || expenses.length === 0) {
      return 0;
    }

    return expenses[0].amount;
  } catch (error) {
    return 0;
  }
}

/**
 * Obtiene categorías de gastos más usadas
 *
 * @param userId - ID del usuario
 * @returns Array de categorías con totales
 */
export async function getExpenseCategories(
  userId: string
): Promise<
  Array<{
    category: string;
    total: number;
    percentage: number;
  }>
> {
  try {
    const supabase = createClient();

    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    const { data: expenses, error } = await supabase
      .from('financial_movements')
      .select('category, amount')
      .eq('user_id', userId)
      .eq('type', 'expense')
      .gte('created_at', monthStart.toISOString())
      .is('deleted_at', null);

    if (error || !expenses) {
      return [];
    }

    // Agrupar por categoría
    const categoryMap = new Map<string, number>();
    expenses.forEach((e) => {
      const current = categoryMap.get(e.category) || 0;
      categoryMap.set(e.category, current + e.amount);
    });

    const totalExpenses = Array.from(categoryMap.values()).reduce((a, b) => a + b, 0);

    return Array.from(categoryMap.entries())
      .map(([category, total]) => ({
        category,
        total,
        percentage: Math.round((total / totalExpenses) * 100),
      }))
      .sort((a, b) => b.total - a.total);
  } catch (error) {
    return [];
  }
}

/**
 * Retorna un resumen financiero vacío (por defecto)
 */
function getDefaultFinanceSummary(): FinanceSummary {
  return {
    netWorth: 0,
    availableMoney: 0,
    monthlyBalance: 0,
    totalIncome: 0,
    totalExpenses: 0,
    savingsAmount: 0,
    savingsGoal: 0,
    savingsPercentage: 0,
    investments: 0,
    debts: 0,
    monthToDateBalance: 0,
  };
}
