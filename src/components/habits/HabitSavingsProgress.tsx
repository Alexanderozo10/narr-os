/**
 * @file HabitSavingsProgress.tsx
 * @description Componente para mostrar el progreso de ahorro de un hábito
 *
 * Muestra:
 * - Total ahorrado ($X.XXX)
 * - Meta de ahorro ($Y.YYY)
 * - Barra de progreso visual
 * - Porcentaje de meta alcanzado
 * - Monto por día
 */

import React, { useEffect, useState } from 'react';
import { DollarSign, Trash2 } from 'lucide-react';
import { supabase } from '@/lib/supabase-client';
import * as habitIntegration from '@/services/habits/habitIntegrationService';

interface HabitSavingsProgressProps {
  habitId: string;
  savingsAccountId?: string;
  savingsAmountPerDay?: number;
  totalSaved?: number;
  savingsGoal?: number;
  onUnlink?: (habitId: string) => void;
  isLoading?: boolean;
}

interface SavingsAccount {
  id: string;
  name: string;
  currency: string;
  balance: number;
}

export const HabitSavingsProgress: React.FC<HabitSavingsProgressProps> = ({
  habitId,
  savingsAccountId,
  savingsAmountPerDay = 0,
  totalSaved = 0,
  savingsGoal,
  onUnlink,
  isLoading = false,
}) => {
  const [account, setAccount] = useState<SavingsAccount | null>(null);
  const [isLoadingAccount, setIsLoadingAccount] = useState(false);
  const [isUnlinking, setIsUnlinking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Cargar datos de la cuenta de ahorro
  useEffect(() => {
    if (!savingsAccountId) {
      setAccount(null);
      return;
    }

    const loadAccount = async () => {
      try {
        setIsLoadingAccount(true);
        const { data, error: err } = await supabase
          .from('accounts')
          .select('id, name, currency, balance')
          .eq('id', savingsAccountId)
          .single();

        if (err) throw err;

        setAccount({
          id: data.id,
          name: data.name,
          currency: data.currency || 'USD',
          balance: data.balance || 0,
        });
        setError(null);
      } catch (err: any) {
        console.error('Error loading account:', err);
        setError(err.message);
      } finally {
        setIsLoadingAccount(false);
      }
    };

    loadAccount();
  }, [savingsAccountId]);

  const handleUnlink = async () => {
    try {
      setIsUnlinking(true);
      await habitIntegration.unlinkHabitFromSavingsAccount(habitId);
      setAccount(null);
      onUnlink?.(habitId);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsUnlinking(false);
    }
  };

  // Si no hay cuenta de ahorro vinculada
  if (!savingsAccountId) {
    return null;
  }

  // Loading state
  if (isLoadingAccount) {
    return (
      <div className="rounded-lg border border-border bg-card/50 p-3 animate-pulse">
        <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-muted rounded w-1/2"></div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 dark:bg-red-950 p-3">
        <p className="text-sm text-red-600 dark:text-red-400">
          Error cargando cuenta: {error}
        </p>
      </div>
    );
  }

  // No account found
  if (!account) {
    return null;
  }

  const progressPercent = savingsGoal && savingsGoal > 0
    ? Math.min(100, (totalSaved / savingsGoal) * 100)
    : 0;

  const currencySymbol = account.currency === 'USD' ? '$' : account.currency;

  return (
    <div className="rounded-lg border border-border bg-gradient-to-r from-emerald-50 to-transparent dark:from-emerald-950/20 dark:to-transparent p-3 space-y-3">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 flex-1">
          <DollarSign className="h-4 w-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold text-foreground">
              Cuenta de Ahorro
            </p>
            <p className="text-xs text-muted-foreground">
              {account.name}
            </p>
          </div>
        </div>

        {/* Unlink button */}
        <button
          onClick={handleUnlink}
          disabled={isUnlinking || isLoading}
          className="p-1.5 rounded-md hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 transition-colors disabled:opacity-50"
          title="Desvincular cuenta"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Amounts */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Total Ahorrado</p>
          <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
            {currencySymbol}{totalSaved.toFixed(2)}
          </p>
        </div>
        {savingsGoal && (
          <div>
            <p className="text-xs text-muted-foreground mb-1">Meta</p>
            <p className="text-lg font-bold text-muted-foreground">
              {currencySymbol}{savingsGoal.toFixed(2)}
            </p>
          </div>
        )}
      </div>

      {/* Progress bar (if goal is set) */}
      {savingsGoal && savingsGoal > 0 && (
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">Progreso de Meta</span>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              {Math.round(progressPercent)}%
            </span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(100, progressPercent)}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Daily amount and message */}
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">
          Por cada día completado:
        </span>
        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
          +{currencySymbol}{savingsAmountPerDay.toFixed(2)}
        </span>
      </div>

      {/* Status message */}
      {savingsGoal && totalSaved >= savingsGoal ? (
        <p className="text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 rounded px-2 py-1">
          🎉 ¡Meta de ahorro alcanzada!
        </p>
      ) : savingsGoal ? (
        <p className="text-xs text-muted-foreground">
          Transfiere automáticamente cuando completas el hábito
        </p>
      ) : (
        <p className="text-xs text-muted-foreground">
          Ahorrando sin meta definida
        </p>
      )}
    </div>
  );
};

export default HabitSavingsProgress;
