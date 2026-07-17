/**
 * @file useSavingGoalsSupabase.ts
 * @description Hook para gestionar metas de ahorro desde Supabase
 */

import { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { SavingGoal } from '@/types/finance';
import { supabase } from '@/lib/supabase-client';

interface UseSavingGoalsReturn {
  goals: SavingGoal[];
  stats: {
    activeGoals: number;
    achievedGoals: number;
    totalSaved: number;
    totalTarget: number;
    overallProgress: number;
    averageProgress: number;
  };
  addGoal: (goal: SavingGoal) => Promise<void>;
  deleteGoal: (goalId: string) => Promise<void>;
  updateGoal: (goalId: string, data: Partial<SavingGoal>) => Promise<void>;
  addToGoal: (goalId: string, amount: number) => Promise<void>;
  getGoalProgress: (goalId: string) => number;
  getDaysRemaining: (goalId: string) => number;
  getMonthlyNeeded: (goalId: string) => number;
  isLoading: boolean;
  error: string | null;
}

export function useSavingGoalsSupabase(initialGoals: SavingGoal[] = []): UseSavingGoalsReturn {
  const [goals, setGoals] = useState<SavingGoal[]>(initialGoals);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const initializedRef = useRef(false);

  // Cargar metas desde Supabase
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const loadGoals = async () => {
      try {
        setIsLoading(true);
        
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          setGoals(initialGoals);
          return;
        }

        const { data, error: dbError } = await supabase
          .from('saving_goals')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (dbError) throw dbError;

        if (data && data.length > 0) {
          // Mapear de snake_case a camelCase
          const mappedGoals = data.map((goal: any) => ({
            id: goal.id,
            userId: goal.user_id,
            title: goal.title,
            description: goal.description,
            targetAmount: goal.target_amount,
            currentAmount: goal.current_amount,
            targetDate: new Date(goal.target_date),
            priority: goal.priority,
            status: goal.status,
            emoji: goal.emoji,
            createdAt: new Date(goal.created_at),
            updatedAt: new Date(goal.updated_at),
          }));
          setGoals(mappedGoals);
        } else {
          setGoals(initialGoals);
        }
      } catch (err) {
        console.error('Error cargando metas:', err);
        setGoals(initialGoals);
        setError(err instanceof Error ? err.message : 'Error cargando metas');
      } finally {
        setIsLoading(false);
      }
    };

    loadGoals();
  }, []);

  // Calcular estadísticas
  const stats = useMemo(() => {
    const activeGoals = goals.filter(g => g.status === 'active').length;
    const achievedGoals = goals.filter(g => g.status === 'achieved').length;
    const totalSaved = goals.reduce((sum, g) => sum + g.currentAmount, 0);
    const totalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);
    const overallProgress = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;

    // Calcular progreso promedio
    const progressArray = goals.map(g => (g.currentAmount / g.targetAmount) * 100);
    const averageProgress = progressArray.length > 0
      ? progressArray.reduce((a, b) => a + b, 0) / progressArray.length
      : 0;

    return {
      activeGoals,
      achievedGoals,
      totalSaved,
      totalTarget,
      overallProgress,
      averageProgress,
    };
  }, [goals]);

  const addGoal = useCallback(async (goal: SavingGoal) => {
    try {
      setIsLoading(true);

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('No autenticado');

      // Mapear camelCase a snake_case para Supabase
      const dbGoal = {
        user_id: user.id,
        title: goal.title,
        target_amount: goal.targetAmount,
        current_amount: goal.currentAmount,
        target_date: goal.targetDate,
        priority: goal.priority,
        status: goal.status,
        emoji: goal.emoji,
        description: goal.description,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      const { data, error: dbError } = await supabase
        .from('saving_goals')
        .insert([dbGoal])
        .select()
        .single();

      if (dbError) throw dbError;

      setGoals(prev => [data as SavingGoal, ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error agregando meta');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteGoal = useCallback(async (goalId: string) => {
    try {
      setIsLoading(true);
      
      const { error: dbError } = await supabase
        .from('saving_goals')
        .delete()
        .eq('id', goalId);

      if (dbError) throw dbError;
      
      setGoals(prev => prev.filter(g => g.id !== goalId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error eliminando meta');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateGoal = useCallback(async (goalId: string, data: Partial<SavingGoal>) => {
    try {
      setIsLoading(true);
      
      const { error: dbError } = await supabase
        .from('saving_goals')
        .update({ ...data, updated_at: new Date().toISOString() })
        .eq('id', goalId);

      if (dbError) throw dbError;
      
      setGoals(prev => prev.map(g => {
        if (g.id === goalId) {
          return { ...g, ...data, updatedAt: new Date() };
        }
        return g;
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error actualizando meta');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addToGoal = useCallback(async (goalId: string, amount: number) => {
    try {
      setIsLoading(true);

      const goal = goals.find(g => g.id === goalId);
      if (!goal) throw new Error('Meta no encontrada');

      // Asegurar que currentAmount sea un número
      const currentAmount = typeof goal.currentAmount === 'number' ? goal.currentAmount : 0;
      const newAmount = Math.max(0, currentAmount + amount); // No permitir valores negativos
      const newStatus = newAmount >= goal.targetAmount ? 'achieved' : goal.status;

      console.log('💰 Actualizando meta:', { goalId, currentAmount, amount, newAmount, newStatus });

      const { error: dbError } = await supabase
        .from('saving_goals')
        .update({
          current_amount: newAmount,
          status: newStatus,
          updated_at: new Date().toISOString(),
        })
        .eq('id', goalId);

      if (dbError) throw dbError;

      setGoals(prev => prev.map(g => {
        if (g.id === goalId) {
          return {
            ...g,
            currentAmount: newAmount,
            status: newStatus as any,
            updatedAt: new Date(),
          };
        }
        return g;
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error actualizando meta');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [goals]);

  const getGoalProgress = useCallback((goalId: string): number => {
    const goal = goals.find(g => g.id === goalId);
    if (!goal) return 0;
    return (goal.currentAmount / goal.targetAmount) * 100;
  }, [goals]);

  const getDaysRemaining = useCallback((goalId: string): number => {
    const goal = goals.find(g => g.id === goalId);
    if (!goal) return 0;
    const today = new Date();
    const targetDate = new Date(goal.targetDate);
    const diffTime = targetDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  }, [goals]);

  const getMonthlyNeeded = useCallback((goalId: string): number => {
    const goal = goals.find(g => g.id === goalId);
    if (!goal) return 0;
    const remaining = goal.targetAmount - goal.currentAmount;
    const daysRemaining = getDaysRemaining(goalId);
    const monthsRemaining = daysRemaining / 30;
    return monthsRemaining > 0 ? remaining / monthsRemaining : 0;
  }, [goals, getDaysRemaining]);

  return {
    goals,
    stats,
    addGoal,
    deleteGoal,
    updateGoal,
    addToGoal,
    getGoalProgress,
    getDaysRemaining,
    getMonthlyNeeded,
    isLoading,
    error,
  };
}
