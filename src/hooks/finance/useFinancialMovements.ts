/**
 * @file useFinancialMovements.ts
 * @description Hook personalizado para gestionar movimientos financieros
 * Proporciona CRUD operations, filtering y cálculos automáticos
 */

import { useState, useCallback, useMemo } from 'react';
import { Movement, Account } from '@/types/finance';

export interface DateRange {
  type: 'today' | 'yesterday' | 'week' | 'month' | '30days' | '3months' | 'year' | 'custom';
  startDate?: Date;
  endDate?: Date;
}

export interface MovementFilters {
  dateRange: DateRange;
  account?: string;
  category?: string;
  type?: string;
  minAmount?: number;
  maxAmount?: number;
  tags?: string[];
}

export interface MovementStats {
  totalMovements: number;
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  avgTransaction: number;
  largestIncome: Movement | null;
  largestExpense: Movement | null;
}

/**
 * Hook para gestionar movimientos financieros
 * - Almacena movimientos en memoria (puede conectarse a Supabase)
 * - Filtra por rango de fecha, cuenta, categoría, etc.
 * - Calcula estadísticas automáticamente
 * - Emite eventos para actualizar dashboard
 */
export function useFinancialMovements(initialMovements: Movement[] = []) {
  const [movements, setMovements] = useState<Movement[]>(initialMovements);
  const [filters, setFilters] = useState<MovementFilters>({
    dateRange: { type: 'month' },
  });
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Calcula el rango de fechas basado en el tipo seleccionado
   */
  const getDateRange = useCallback((range: DateRange): [Date, Date] => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    switch (range.type) {
      case 'today':
        return [today, new Date(today.getTime() + 24 * 60 * 60 * 1000)];

      case 'yesterday':
        const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000);
        return [yesterday, today];

      case 'week': {
        const firstDay = new Date(today);
        firstDay.setDate(today.getDate() - today.getDay());
        const lastDay = new Date(firstDay.getTime() + 7 * 24 * 60 * 60 * 1000);
        return [firstDay, lastDay];
      }

      case 'month': {
        const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
        const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);
        return [firstDay, new Date(lastDay.getTime() + 24 * 60 * 60 * 1000)];
      }

      case '30days':
        return [new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000), today];

      case '3months':
        return [new Date(today.getTime() - 90 * 24 * 60 * 60 * 1000), today];

      case 'year': {
        const firstDay = new Date(today.getFullYear(), 0, 1);
        const lastDay = new Date(today.getFullYear(), 11, 31);
        return [firstDay, new Date(lastDay.getTime() + 24 * 60 * 60 * 1000)];
      }

      case 'custom':
        return [range.startDate || today, range.endDate || today];

      default:
        return [today, new Date(today.getTime() + 24 * 60 * 60 * 1000)];
    }
  }, []);

  /**
   * Filtra movimientos según los criterios aplicados
   */
  const filteredMovements = useMemo(() => {
    const [startDate, endDate] = getDateRange(filters.dateRange);

    return movements.filter((movement) => {
      // Filtro por fecha
      const movementDate = new Date(movement.date);
      if (movementDate < startDate || movementDate >= endDate) {
        return false;
      }

      // Filtro por cuenta
      if (
        filters.account &&
        movement.accountId !== filters.account &&
        movement.targetAccountId !== filters.account
      ) {
        return false;
      }

      // Filtro por categoría
      if (filters.category && movement.category !== filters.category) {
        return false;
      }

      // Filtro por tipo
      if (filters.type && movement.type !== filters.type) {
        return false;
      }

      // Filtro por monto
      const amount = Math.abs(movement.amount);
      if (filters.minAmount && amount < filters.minAmount) {
        return false;
      }
      if (filters.maxAmount && amount > filters.maxAmount) {
        return false;
      }

      // Filtro por etiquetas
      if (filters.tags && filters.tags.length > 0) {
        const hasTags = filters.tags.some((tag) =>
          movement.tags?.includes(tag)
        );
        if (!hasTags) return false;
      }

      return true;
    });
  }, [movements, filters, getDateRange]);

  /**
   * Calcula estadísticas del período seleccionado
   */
  const stats = useMemo((): MovementStats => {
    const income = filteredMovements
      .filter((m) => m.type === 'income')
      .reduce((sum, m) => sum + m.amount, 0);

    const expenses = Math.abs(
      filteredMovements
        .filter((m) => m.type === 'expense')
        .reduce((sum, m) => sum - m.amount, 0)
    );

    const movements_sorted = [...filteredMovements].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    const largestIncome = movements_sorted.find((m) => m.type === 'income') || null;
    const largestExpense = movements_sorted.find((m) => m.type === 'expense') || null;

    return {
      totalMovements: filteredMovements.length,
      totalIncome: income,
      totalExpenses: expenses,
      balance: income - expenses,
      avgTransaction: filteredMovements.length > 0
        ? (income + expenses) / filteredMovements.length
        : 0,
      largestIncome,
      largestExpense,
    };
  }, [filteredMovements]);

  /**
   * Agregar un nuevo movimiento
   */
  const addMovement = useCallback((movement: Movement) => {
    setMovements((prev) => [movement, ...prev]);
  }, []);

  /**
   * Editar un movimiento existente
   */
  const updateMovement = useCallback((id: string, movement: Partial<Movement>) => {
    setMovements((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ...movement } : m))
    );
  }, []);

  /**
   * Eliminar un movimiento
   */
  const deleteMovement = useCallback((id: string) => {
    setMovements((prev) => prev.filter((m) => m.id !== id));
  }, []);

  /**
   * Actualizar filtros
   */
  const applyFilters = useCallback((newFilters: Partial<MovementFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  /**
   * Cambiar rango de fecha
   */
  const setDateRange = useCallback((range: DateRange) => {
    setFilters((prev) => ({ ...prev, dateRange: range }));
  }, []);

  return {
    // Data
    movements,
    filteredMovements,
    stats,
    filters,

    // Actions
    addMovement,
    updateMovement,
    deleteMovement,
    applyFilters,
    setDateRange,
  };
}
