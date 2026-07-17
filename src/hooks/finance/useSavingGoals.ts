/**
 * @file useSavingGoals.ts
 * @description Hook para gestionar metas de ahorro
 */

import { useState, useCallback, useMemo } from 'react';
import { SavingGoal } from '@/types/finance';

export interface SavingGoalFormData {
  title: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: Date;
  priority: 'high' | 'medium' | 'low';
  emoji: string;
  description?: string;
}

export interface GoalStats {
  totalGoals: number;
  activeGoals: number;
  completedGoals: number;
  totalTarget: number;
  totalSaved: number;
  averageProgress: number;
}

/**
 * Hook para gestionar metas de ahorro
 */
export function useSavingGoals(initialGoals: SavingGoal[] = []) {
  const [goals, setGoals] = useState<SavingGoal[]>(initialGoals);

  /**
   * Calcular estadísticas
   */
  const stats = useMemo((): GoalStats => {
    const activeGoals = goals.filter(g => g.status === 'active');
    const completedGoals = goals.filter(g => g.status === 'completed');
    const totalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);
    const totalSaved = goals.reduce((sum, g) => sum + g.currentAmount, 0);
    const averageProgress = goals.length > 0
      ? goals.reduce((sum, g) => sum + ((g.currentAmount / g.targetAmount) * 100), 0) / goals.length
      : 0;

    return {
      totalGoals: goals.length,
      activeGoals: activeGoals.length,
      completedGoals: completedGoals.length,
      totalTarget,
      totalSaved,
      averageProgress,
    };
  }, [goals]);

  /**
   * Agregar nueva meta
   */
  const addGoal = useCallback((goalData: SavingGoalFormData) => {
    const newGoal: SavingGoal = {
      id: `goal_${Date.now()}`,
      userId: 'user-1',
      title: goalData.title,
      targetAmount: goalData.targetAmount,
      currentAmount: goalData.currentAmount,
      targetDate: goalData.targetDate,
      priority: goalData.priority,
      status: 'active',
      emoji: goalData.emoji,
      description: goalData.description,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setGoals(prev => [newGoal, ...prev]);
    return newGoal;
  }, []);

  /**
   * Actualizar meta
   */
  const updateGoal = useCallback((id: string, updates: Partial<SavingGoal>) => {
    setGoals(prev =>
      prev.map(g =>
        g.id === id
          ? { ...g, ...updates, updatedAt: new Date() }
          : g
      )
    );
  }, []);

  /**
   * Eliminar meta
   */
  const deleteGoal = useCallback((id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  }, []);

  /**
   * Agregar dinero a una meta
   */
  const addToGoal = useCallback((id: string, amount: number) => {
    setGoals(prev =>
      prev.map(g => {
        if (g.id === id) {
          const newAmount = g.currentAmount + amount;
          const isCompleted = newAmount >= g.targetAmount;
          return {
            ...g,
            currentAmount: Math.min(newAmount, g.targetAmount),
            status: isCompleted ? 'completed' : g.status,
            updatedAt: new Date(),
          };
        }
        return g;
      })
    );
  }, []);

  /**
   * Retirar dinero de una meta
   */
  const withdrawFromGoal = useCallback((id: string, amount: number) => {
    setGoals(prev =>
      prev.map(g => {
        if (g.id === id) {
          return {
            ...g,
            currentAmount: Math.max(g.currentAmount - amount, 0),
            status: 'active',
            updatedAt: new Date(),
          };
        }
        return g;
      })
    );
  }, []);

  /**
   * Calcular progreso de una meta
   */
  const getGoalProgress = useCallback((id: string) => {
    const goal = goals.find(g => g.id === id);
    if (!goal) return 0;
    return (goal.currentAmount / goal.targetAmount) * 100;
  }, [goals]);

  /**
   * Calcular días restantes
   */
  const getDaysRemaining = useCallback((id: string) => {
    const goal = goals.find(g => g.id === id);
    if (!goal) return 0;
    const today = new Date();
    const targetDate = new Date(goal.targetDate);
    const diff = targetDate.getTime() - today.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }, [goals]);

  /**
   * Calcular cantidad mensual necesaria
   */
  const getMonthlyNeeded = useCallback((id: string) => {
    const goal = goals.find(g => g.id === id);
    if (!goal) return 0;

    const remaining = goal.targetAmount - goal.currentAmount;
    const today = new Date();
    const targetDate = new Date(goal.targetDate);
    const monthsRemaining = (targetDate.getFullYear() - today.getFullYear()) * 12
      + (targetDate.getMonth() - today.getMonth());

    if (monthsRemaining <= 0) return remaining;
    return remaining / monthsRemaining;
  }, [goals]);

  return {
    goals,
    stats,
    addGoal,
    updateGoal,
    deleteGoal,
    addToGoal,
    withdrawFromGoal,
    getGoalProgress,
    getDaysRemaining,
    getMonthlyNeeded,
  };
}
