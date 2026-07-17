/**
 * @file useFinancialMovementsSupabase.ts
 * @description Hook para gestionar movimientos financieros desde Supabase
 */

import { useState, useCallback, useEffect, useRef } from 'react';
import { Movement } from '@/types/finance';
import { supabase } from '@/lib/supabase-client';

export interface DateRange {
  type: 'today' | 'yesterday' | 'week' | 'month' | '30days' | '3months' | 'year' | 'custom';
  startDate?: Date;
  endDate?: Date;
}

interface UseFinancialMovementsReturn {
  movements: Movement[];
  filteredMovements: Movement[];
  stats: {
    totalIncome: number;
    totalExpenses: number;
    balance: number;
    totalMovements: number;
  };
  filters: {
    dateRange: DateRange;
  };
  setDateRange: (range: DateRange) => void;
  addMovement: (movement: Movement) => Promise<void>;
  deleteMovement: (movementId: string) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

export function useFinancialMovementsSupabase(initialMovements: Movement[] = []): UseFinancialMovementsReturn {
  const [movements, setMovements] = useState<Movement[]>(initialMovements);
  const [dateRange, setDateRange] = useState<DateRange>({ type: 'month' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const initializedRef = useRef(false);

  // Cargar movimientos desde Supabase
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const loadMovements = async () => {
      try {
        setIsLoading(true);
        
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          setMovements(initialMovements);
          return;
        }

        const { data, error: dbError } = await supabase
          .from('movements')
          .select('*')
          .eq('user_id', user.id)
          .order('date', { ascending: false });

        if (dbError) throw dbError;

        if (data && data.length > 0) {
          // Mapear de snake_case a camelCase
          const mappedMovements = data.map((m: any) => ({
            id: m.id,
            userId: m.user_id,
            type: m.type,
            amount: m.amount,
            accountId: m.account_id,
            targetAccountId: m.target_account_id,
            category: m.category,
            subcategory: m.subcategory,
            date: new Date(m.date),
            paymentMethod: m.payment_method,
            description: m.description,
            tags: m.tags || [],
            attachments: m.attachments || [],
            isRecurring: m.is_recurring,
            recurrenceId: m.recurrence_id,
            notes: m.notes,
            createdAt: new Date(m.created_at),
            updatedAt: new Date(m.updated_at),
            frequency: m.frequency,
          }));
          setMovements(mappedMovements);
        } else {
          setMovements(initialMovements);
        }
      } catch (err) {
        console.error('Error cargando movimientos:', err);
        setMovements(initialMovements);
        setError(err instanceof Error ? err.message : 'Error cargando movimientos');
      } finally {
        setIsLoading(false);
      }
    };

    loadMovements();
  }, []);

  // Filtrar movimientos por rango de fecha
  const filteredMovements = movements.filter(m => {
    if (!dateRange.from && !dateRange.to) return true;
    const movementDate = new Date(m.date);
    if (dateRange.from && movementDate < dateRange.from) return false;
    if (dateRange.to && movementDate > dateRange.to) return false;
    return true;
  });

  // Calcular estadísticas
  const stats = {
    totalIncome: filteredMovements
      .filter(m => m.type === 'income' || m.type === 'return')
      .reduce((sum, m) => sum + m.amount, 0),
    totalExpenses: filteredMovements
      .filter(m => m.type === 'expense')
      .reduce((sum, m) => sum + m.amount, 0),
    balance: 0,
    totalMovements: filteredMovements.length,
  };

  stats.balance = stats.totalIncome - stats.totalExpenses;

  const addMovement = useCallback(async (movement: Movement) => {
    try {
      setIsLoading(true);

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('No autenticado');

      // Mapear camelCase a snake_case para Supabase
      const dbMovement = {
        user_id: user.id,
        type: movement.type,
        amount: movement.amount,
        account_id: movement.accountId || null,
        target_account_id: movement.targetAccountId || null,
        category: movement.category,
        subcategory: movement.subcategory,
        payment_method: movement.paymentMethod,
        date: movement.date,
        description: movement.description,
        tags: movement.tags,
        is_recurring: movement.isRecurring,
        frequency: movement.frequency,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      console.log('📤 Enviando movimiento:', dbMovement);

      const { data, error: dbError } = await supabase
        .from('movements')
        .insert([dbMovement])
        .select()
        .single();

      if (dbError) {
        console.error('❌ Error BD:', dbError.message, dbError.details);
        throw new Error(`Error BD: ${dbError.message} - ${dbError.details}`);
      }

      console.log('✅ Movimiento creado:', data);

      // Mapear de snake_case a camelCase
      if (data) {
        const mappedMovement: Movement = {
          id: data.id,
          userId: data.user_id,
          type: data.type,
          amount: data.amount,
          accountId: data.account_id,
          targetAccountId: data.target_account_id,
          category: data.category,
          subcategory: data.subcategory,
          date: new Date(data.date),
          paymentMethod: data.payment_method,
          description: data.description,
          tags: data.tags || [],
          attachments: data.attachments || [],
          isRecurring: data.is_recurring,
          recurrenceId: data.recurrence_id,
          notes: data.notes,
          createdAt: new Date(data.created_at),
          updatedAt: new Date(data.updated_at),
          frequency: data.frequency,
        };
        setMovements(prev => [mappedMovement, ...prev]);
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : JSON.stringify(err);
      console.error('❌ Error en addMovement:', errorMsg);
      setError(errorMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteMovement = useCallback(async (movementId: string) => {
    try {
      setIsLoading(true);
      
      const { error: dbError } = await supabase
        .from('movements')
        .delete()
        .eq('id', movementId);

      if (dbError) throw dbError;
      
      setMovements(prev => prev.filter(m => m.id !== movementId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error eliminando movimiento');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    movements,
    filteredMovements,
    stats,
    filters: { dateRange },
    setDateRange,
    addMovement,
    deleteMovement,
    isLoading,
    error,
  };
}
