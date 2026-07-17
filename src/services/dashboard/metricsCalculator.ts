/**
 * @file metricsCalculator.ts
 * @description Calcula métricas derivadas del Dashboard basadas en datos reales
 */

import { DashboardData, DashboardMetrics } from '@/types/dashboard/dashboard.types';

/**
 * Calcula el Life Score del usuario
 *
 * Fórmula:
 * - 40% del cumplimiento de hábitos diarios
 * - 30% del cumplimiento de tareas
 * - 20% de salud financiera
 * - 10% de equilibrio del calendario (tiempo libre)
 *
 * @param data - Datos del dashboard
 * @returns Score de 0 a 100
 */
export function calculateLifeScore(data: DashboardData): number {
  try {
    // Componente 1: Hábitos (40%)
    const habitsComponent =
      (data.habits.completed / Math.max(data.habits.todayHabits, 1)) * 40;

    // Componente 2: Tareas (30%)
    const tasksCompletion =
      data.tasks.total > 0
        ? (data.tasks.completed / data.tasks.total) * 100
        : 100;
    const tasksComponent = (tasksCompletion / 100) * 30;

    // Componente 3: Finanzas (20%)
    // Basado en balance positivo, ahorros y ratio ingresos/gastos
    let financesComponent = 0;
    if (data.finance.totalIncome > 0) {
      const savingsRatio = data.finance.savingsAmount / data.finance.totalIncome;
      const incomeToExpenseRatio =
        data.finance.totalIncome / Math.max(data.finance.totalExpenses, 1);

      // Score si tienes balance positivo y ahorras
      financesComponent =
        (Math.min(savingsRatio, 0.3) / 0.3) * 10 +
        (Math.min(incomeToExpenseRatio, 2) / 2) * 10;
    } else {
      financesComponent = 20; // Neutral si no hay ingresos
    }

    // Componente 4: Tiempo libre (10%)
    // Si tienes al menos 4 horas libres, score completo
    const timeComponent = Math.min((data.calendar.timeFree / 4) * 10, 10);

    // Suma total (máximo 100)
    const totalScore =
      Math.round(habitsComponent + tasksComponent + financesComponent + timeComponent) *
      100;
    return Math.min(Math.max(totalScore, 0), 100);
  } catch (error) {
    return 0;
  }
}

/**
 * Calcula el XP total del usuario
 *
 * Fuentes:
 * - XP de hábitos completados
 * - XP de tareas completadas
 * - Bonificación por racha
 *
 * @param data - Datos del dashboard
 * @returns Total de XP acumulado
 */
export function calculateTotalXP(data: DashboardData): number {
  try {
    // XP base de hábitos
    const habitsXP = data.habits.xpEarned;

    // XP de tareas (estimado: 10 XP por tarea completada)
    const tasksXP = data.tasks.completed * 10;

    // Bonificación por racha (1 XP por día de racha)
    const streakBonus = data.habits.currentStreak;

    return Math.round(habitsXP + tasksXP + streakBonus);
  } catch (error) {
    return 0;
  }
}

/**
 * Calcula la racha diaria actual
 *
 * @param data - Datos del dashboard
 * @returns Número de días en racha
 */
export function calculateDailyStreak(data: DashboardData): number {
  try {
    return data.habits.currentStreak;
  } catch (error) {
    return 0;
  }
}

/**
 * Calcula el nivel del usuario basado en XP total
 *
 * Escala: 100 XP = 1 nivel
 *
 * @param xpTotal - XP total acumulado
 * @returns Nivel actual
 */
export function calculateLevel(xpTotal: number): number {
  return Math.floor(xpTotal / 100) + 1;
}

/**
 * Calcula el progreso hacia el siguiente nivel (0-100%)
 *
 * @param xpTotal - XP total acumulado
 * @returns Porcentaje de progreso (0-100)
 */
export function calculateLevelProgress(xpTotal: number): number {
  const xpForCurrentLevel = (Math.floor(xpTotal / 100) * 100);
  const xpInCurrentLevel = xpTotal - xpForCurrentLevel;
  return Math.round((xpInCurrentLevel / 100) * 100);
}

/**
 * Calcula el estado de salud financiera (0-100)
 *
 * Factores:
 * - Balance positivo
 * - Ratio ahorros/ingresos
 * - Ratio ingresos/gastos
 * - Deudas
 *
 * @param data - Datos del dashboard
 * @returns Score de salud financiera (0-100)
 */
export function calculateFinancialHealth(data: DashboardData): number {
  try {
    let score = 50; // Base neutral

    // Balance positivo (+30 puntos)
    if (data.finance.monthlyBalance > 0) {
      score += Math.min(
        (data.finance.monthlyBalance / data.finance.totalIncome) * 30,
        30
      );
    } else {
      score -= 20; // Penalidad por balance negativo
    }

    // Ahorros (+20 puntos)
    if (data.finance.totalIncome > 0) {
      const savingsRatio = data.finance.savingsAmount / data.finance.totalIncome;
      score += Math.min(savingsRatio * 20, 20);
    }

    // Deudas (-20 puntos)
    if (data.finance.debts > 0 && data.finance.totalIncome > 0) {
      const debtRatio = data.finance.debts / data.finance.totalIncome;
      score -= Math.min(debtRatio * 20, 20);
    }

    return Math.max(0, Math.min(score, 100));
  } catch (error) {
    return 50;
  }
}

/**
 * Calcula el porcentaje de cumplimiento de objetivos del día
 *
 * @param data - Datos del dashboard
 * @returns Porcentaje (0-100)
 */
export function calculateDailyCompletionPercentage(data: DashboardData): number {
  try {
    const totalTasks = data.tasks.total;
    const totalHabits = data.habits.todayHabits;
    const totalItems = totalTasks + totalHabits;

    if (totalItems === 0) return 0;

    const completedItems =
      data.tasks.completed + data.habits.completed;

    return Math.round((completedItems / totalItems) * 100);
  } catch (error) {
    return 0;
  }
}

/**
 * Calcula el promedio de tareas completadas por día (últimos 7 días)
 *
 * Este es un estimado. En producción, incluiría datos históricos.
 *
 * @param data - Datos del dashboard
 * @returns Promedio de tareas/día
 */
export function calculateDailyTaskAverage(data: DashboardData): number {
  try {
    // Estimado: completadas en el período
    return data.tasks.completed > 0 ? Math.round(data.tasks.completed / 7) : 0;
  } catch (error) {
    return 0;
  }
}

/**
 * Calcula el porcentaje de presupuesto gastado del mes
 *
 * @param data - Datos del dashboard
 * @returns Porcentaje (0-100)
 */
export function calculateBudgetUsage(data: DashboardData): number {
  try {
    if (data.finance.totalIncome === 0) return 0;

    const budgetUsed = (data.finance.totalExpenses / data.finance.totalIncome) * 100;
    return Math.min(budgetUsed, 100);
  } catch (error) {
    return 0;
  }
}

/**
 * Calcula todas las métricas principales de una vez
 *
 * @param data - Datos del dashboard
 * @returns Objeto con todas las métricas
 */
export function calculateAllMetrics(data: DashboardData): DashboardMetrics {
  return {
    lifeScore: calculateLifeScore(data),
    xpTotal: calculateTotalXP(data),
    dailyStreak: calculateDailyStreak(data),
  };
}

/**
 * Obtiene información extendida de un nivel
 *
 * @param xpTotal - XP total
 * @returns Información del nivel
 */
export function getLevelInfo(xpTotal: number) {
  const level = calculateLevel(xpTotal);
  const progress = calculateLevelProgress(xpTotal);
  const xpForNext = 100 - progress;

  return {
    level,
    progress,
    xpForNext,
    totalXP: xpTotal,
  };
}
