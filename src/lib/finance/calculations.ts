/**
 * @file calculations.ts
 * @description Helper functions for financial calculations
 */

import { Account, Movement, Investment, Debt, SavingGoal, FinancialMetrics } from '@/types/finance';
import { MovementType } from '@/types/finance';

/**
 * Calcula el balance total de todas las cuentas
 */
export const calculateTotalBalance = (accounts: Account[]): number => {
  return accounts.reduce((total, account) => total + account.balance, 0);
};

/**
 * Calcula el patrimonio neto
 * Patrimonio Neto = Activos - Pasivos
 */
export const calculateNetWorth = (
  accounts: Account[],
  debts: Debt[],
  investments: Investment[]
): number => {
  const totalAssets = calculateTotalBalance(accounts) +
    investments.reduce((total, inv) => total + inv.currentValue, 0);
  const totalLiabilities = debts.reduce((total, debt) => total + debt.remainingBalance, 0);
  return totalAssets - totalLiabilities;
};

/**
 * Calcula ingresos del período
 */
export const calculateIncome = (movements: Movement[], monthsBack: number = 1): number => {
  const now = new Date();
  const startDate = new Date(now.getFullYear(), now.getMonth() - monthsBack, 1);
  const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  return movements
    .filter(
      (m) =>
        (m.type === MovementType.INCOME || m.type === MovementType.RETURN) &&
        m.date >= startDate &&
        m.date <= endDate
    )
    .reduce((total, m) => total + m.amount, 0);
};

/**
 * Calcula gastos del período
 */
export const calculateExpenses = (movements: Movement[], monthsBack: number = 1): number => {
  const now = new Date();
  const startDate = new Date(now.getFullYear(), now.getMonth() - monthsBack, 1);
  const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  return movements
    .filter(
      (m) =>
        m.type === MovementType.EXPENSE &&
        m.date >= startDate &&
        m.date <= endDate
    )
    .reduce((total, m) => total + m.amount, 0);
};

/**
 * Calcula el balance mensual (ingresos - gastos)
 */
export const calculateMonthlyBalance = (movements: Movement[], monthsBack: number = 1): number => {
  const income = calculateIncome(movements, monthsBack);
  const expenses = calculateExpenses(movements, monthsBack);
  return income - expenses;
};

/**
 * Calcula dinero disponible (balance de cuentas de transacción + efectivo)
 */
export const calculateAvailableCash = (accounts: Account[]): number => {
  return accounts
    .filter((acc) =>
      acc.type === 'cash' || acc.type === 'checking' || acc.type === 'savings'
    )
    .reduce((total, acc) => total + Math.max(0, acc.balance), 0);
};

/**
 * Calcula total en inversiones
 * Acepta tanto Investment[] como Movement[] (para movimientos de tipo 'investment')
 */
export const calculateTotalInvestments = (data: Investment[] | Movement[]): number => {
  if (!data || data.length === 0) return 0;

  // Si es un array de Investment
  if ('currentValue' in data[0]) {
    return (data as Investment[]).reduce((total, inv) => total + inv.currentValue, 0);
  }

  // Si es un array de Movement, filtrar por tipo 'investment'
  return (data as Movement[])
    .filter(m => m.type === 'investment')
    .reduce((total, m) => total + m.amount, 0);
};

/**
 * Calcula el retorno de inversiones
 */
export const calculateInvestmentReturn = (investments: Investment[]): number => {
  return investments.reduce((total, inv) => total + inv.returnAmount, 0);
};

/**
 * Calcula el retorno porcentual promedio
 */
export const calculateInvestmentReturnPercentage = (investments: Investment[]): number => {
  if (investments.length === 0) return 0;
  const totalReturn = investments.reduce((total, inv) => total + inv.returnPercentage, 0);
  return totalReturn / investments.length;
};

/**
 * Calcula total en deudas
 */
export const calculateTotalDebt = (debts: Debt[]): number => {
  return debts
    .filter((d) => d.status !== 'paid')
    .reduce((total, debt) => total + debt.remainingBalance, 0);
};

/**
 * Calcula el ahorro acumulado
 */
export const calculateAccumulatedSavings = (movements: Movement[], months: number = 12): number => {
  const now = new Date();
  const startDate = new Date(now.getFullYear() - Math.floor(months / 12), now.getMonth() - (months % 12), 1);

  return movements
    .filter(
      (m) =>
        m.type === MovementType.SAVINGS &&
        m.date >= startDate
    )
    .reduce((total, m) => total + m.amount, 0);
};

/**
 * Calcula la tasa de ahorro (% del ingreso ahorrado)
 */
export const calculateSavingsRate = (income: number, expenses: number): number => {
  if (income === 0) return 0;
  return ((income - expenses) / income) * 100;
};

/**
 * Calcula la relación deuda/ingreso
 */
export const calculateDebtToIncomeRatio = (totalDebt: number, monthlyIncome: number): number => {
  if (monthlyIncome === 0) return 0;
  return (totalDebt / monthlyIncome) * 100;
};

/**
 * Calcula el progreso de una meta de ahorro
 */
export const calculateSavingGoalProgress = (goal: SavingGoal): number => {
  if (goal.targetAmount === 0) return 0;
  return (goal.currentAmount / goal.targetAmount) * 100;
};

/**
 * Calcula los días restantes para alcanzar una meta
 */
export const calculateDaysRemainingForGoal = (goal: SavingGoal): number => {
  const now = new Date();
  const timeDiff = goal.targetDate.getTime() - now.getTime();
  return Math.ceil(timeDiff / (1000 * 3600 * 24));
};

/**
 * Calcula la cantidad necesaria por mes para alcanzar una meta
 */
export const calculateMonthlyNeededForGoal = (goal: SavingGoal): number => {
  const remaining = goal.targetAmount - goal.currentAmount;
  const daysRemaining = calculateDaysRemainingForGoal(goal);
  const monthsRemaining = Math.max(1, Math.ceil(daysRemaining / 30));
  return remaining / monthsRemaining;
};

/**
 * Calcula gastos por categoría
 */
export const calculateExpensesByCategory = (
  movements: Movement[],
  monthsBack: number = 1
): Record<string, number> => {
  const now = new Date();
  const startDate = new Date(now.getFullYear(), now.getMonth() - monthsBack, 1);
  const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  const expenses: Record<string, number> = {};

  movements
    .filter(
      (m) =>
        m.type === MovementType.EXPENSE &&
        m.date >= startDate &&
        m.date <= endDate
    )
    .forEach((m) => {
      const category = String(m.category);
      expenses[category] = (expenses[category] || 0) + m.amount;
    });

  return expenses;
};

/**
 * Calcula ingresos por categoría
 */
export const calculateIncomeByCategory = (
  movements: Movement[],
  monthsBack: number = 1
): Record<string, number> => {
  const now = new Date();
  const startDate = new Date(now.getFullYear(), now.getMonth() - monthsBack, 1);
  const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  const income: Record<string, number> = {};

  movements
    .filter(
      (m) =>
        (m.type === MovementType.INCOME || m.type === MovementType.RETURN) &&
        m.date >= startDate &&
        m.date <= endDate
    )
    .forEach((m) => {
      const category = String(m.category);
      income[category] = (income[category] || 0) + m.amount;
    });

  return income;
};

/**
 * Calcula la evolución del patrimonio en los últimos N meses
 */
export const calculateNetWorthTrend = (
  accounts: Account[],
  debts: Debt[],
  investments: Investment[],
  months: number = 12
): Array<{ month: string; netWorth: number }> => {
  const trend: Array<{ month: string; netWorth: number }> = [];
  const now = new Date();

  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthName = date.toLocaleDateString('es-ES', { month: 'short', year: '2-digit' });

    // TODO: En una app real, esto vendría de un historial en la BD
    const netWorth = calculateNetWorth(accounts, debts, investments);
    trend.push({ month: monthName, netWorth });
  }

  return trend;
};

/**
 * Genera las métricas financieras completas
 */
export const generateFinancialMetrics = (
  accounts: Account[],
  movements: Movement[],
  investments: Investment[],
  debts: Debt[]
): FinancialMetrics => {
  const monthlyIncome = calculateIncome(movements, 1);
  const monthlyExpenses = calculateExpenses(movements, 1);
  const totalDebt = calculateTotalDebt(debts);

  return {
    netWorth: calculateNetWorth(accounts, debts, investments),
    totalAssets: calculateTotalBalance(accounts) + calculateTotalInvestments(investments),
    totalLiabilities: totalDebt,
    availableCash: calculateAvailableCash(accounts),
    monthlyIncome,
    monthlyExpenses,
    monthlyBalance: monthlyIncome - monthlyExpenses,
    accumulatedSavings: calculateAccumulatedSavings(movements),
    totalInvestments: calculateTotalInvestments(investments),
    totalDebt,
    savingsRate: calculateSavingsRate(monthlyIncome, monthlyExpenses),
    debtToIncomeRatio: calculateDebtToIncomeRatio(totalDebt, monthlyIncome),
  };
};
