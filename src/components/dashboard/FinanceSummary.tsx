/**
 * @file FinanceSummary.tsx
 * @description Componente de resumen de finanzas para el dashboard
 * Muestra saldo total, últimos movimientos, metas activas
 */

'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ANIMATION } from '@/constants/theme';
import { useFinancialMovementsSupabase } from '@/hooks/finance/useFinancialMovementsSupabase';
import { useSavingGoalsSupabase } from '@/hooks/finance/useSavingGoalsSupabase';

interface FinanceSummaryProps {
  variant?: 'compact' | 'expanded';
}

export function FinanceSummary({ variant = 'expanded' }: FinanceSummaryProps) {
  const { movements, stats: movementStats, isLoading: movementsLoading } = useFinancialMovementsSupabase();
  const { goals, stats: goalStats, isLoading: goalsLoading } = useSavingGoalsSupabase();

  // Calcular saldo total
  const totalBalance = useMemo(() => {
    if (movementsLoading) return 0;
    return movementStats.totalIncome - movementStats.totalExpenses;
  }, [movementStats, movementsLoading]);

  // Obtener últimos 3 movimientos
  const lastMovements = useMemo(() => {
    return movements.slice(0, 3);
  }, [movements]);

  // Obtener metas activas
  const activeGoals = useMemo(() => {
    return goals.filter(g => g.status === 'active').slice(0, 2);
  }, [goals]);

  const isLoading = movementsLoading || goalsLoading;

  if (variant === 'compact') {
    return (
      <motion.div variants={ANIMATION.staggerItem}>
        <Card className="p-6 h-full">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span>💰</span> Finanzas
          </h2>

          {isLoading ? (
            <div className="animate-pulse">
              <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-32 mb-3" />
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
            </div>
          ) : (
            <>
              <div className="mb-4">
                <div className="text-3xl font-bold text-success-600 dark:text-success-400">
                  ${totalBalance.toFixed(2)}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Saldo disponible
                </p>
              </div>

              {movementStats.totalIncome > 0 && (
                <Badge variant="success" size="md">
                  📈 +${movementStats.totalIncome.toFixed(2)} ingresos
                </Badge>
              )}

              {movementStats.totalExpenses > 0 && (
                <Badge variant="error" size="md" className="ml-2">
                  📉 -${movementStats.totalExpenses.toFixed(2)} gastos
                </Badge>
              )}

              <Link href="/dashboard/finance/accounts">
                <button className="w-full mt-4 px-4 py-2 bg-success-600 hover:bg-success-700 text-white rounded-lg font-medium transition">
                  Ver Detalles →
                </button>
              </Link>
            </>
          )}
        </Card>
      </motion.div>
    );
  }

  // Versión expandida
  return (
    <motion.div
      variants={ANIMATION.staggerItem}
      className="space-y-6"
    >
      {/* Tarjeta de Saldo */}
      <Card className="p-6 bg-gradient-to-br from-success-50 to-success-100 dark:from-success-900/20 dark:to-success-800/10">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <span>💰</span> Finanzas
          </h2>
          <Link href="/dashboard/finance/accounts">
            <button className="text-success-600 dark:text-success-400 hover:underline text-sm font-medium">
              Ver más →
            </button>
          </Link>
        </div>

        {isLoading ? (
          <div className="animate-pulse space-y-3">
            <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded w-40" />
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {/* Ingresos */}
              <div className="bg-white dark:bg-slate-800 p-4 rounded-lg">
                <div className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">
                  Ingresos
                </div>
                <div className="text-2xl font-bold text-success-600 dark:text-success-400">
                  +${movementStats.totalIncome.toFixed(2)}
                </div>
              </div>

              {/* Gastos */}
              <div className="bg-white dark:bg-slate-800 p-4 rounded-lg">
                <div className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">
                  Gastos
                </div>
                <div className="text-2xl font-bold text-error-600 dark:text-error-400">
                  -${movementStats.totalExpenses.toFixed(2)}
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border-2 border-success-200 dark:border-success-800">
              <div className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">
                Saldo Total
              </div>
              <div className="text-4xl font-bold text-success-600 dark:text-success-400">
                ${totalBalance.toFixed(2)}
              </div>
            </div>
          </>
        )}
      </Card>

      {/* Últimos Movimientos */}
      {lastMovements.length > 0 && (
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span>📊</span> Últimos Movimientos
          </h3>

          <div className="space-y-3">
            {lastMovements.map((movement) => (
              <motion.div
                key={movement.id}
                className={`p-3 rounded-lg flex justify-between items-center ${
                  movement.type === 'income'
                    ? 'bg-success-50 dark:bg-success-900/20 border-l-4 border-l-success-500'
                    : 'bg-error-50 dark:bg-error-900/20 border-l-4 border-l-error-500'
                }`}
                whileHover={{ x: 4 }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">
                    {movement.type === 'income' ? '💵' : '💸'}
                  </span>
                  <div>
                    <div className="font-medium text-slate-900 dark:text-white">
                      {movement.description || 'Movimiento'}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">
                      {new Date(movement.date).toLocaleDateString('es-MX', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </div>
                  </div>
                </div>
                <div
                  className={`font-bold ${
                    movement.type === 'income'
                      ? 'text-success-600 dark:text-success-400'
                      : 'text-error-600 dark:text-error-400'
                  }`}
                >
                  {movement.type === 'income' ? '+' : '-'}${Math.abs(movement.amount).toFixed(2)}
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      )}

      {/* Metas Activas */}
      {activeGoals.length > 0 && (
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span>🎯</span> Metas Activas
          </h3>

          <div className="space-y-4">
            {activeGoals.map((goal) => {
              const progress = (goal.currentAmount / goal.targetAmount) * 100;
              return (
                <motion.div
                  key={goal.id}
                  className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{goal.emoji || '🎯'}</span>
                    <div className="flex-1">
                      <div className="font-medium text-slate-900 dark:text-white">
                        {goal.title}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400">
                        ${goal.currentAmount.toFixed(2)} / ${goal.targetAmount.toFixed(2)}
                      </div>
                    </div>
                  </div>

                  <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-primary-500 to-primary-600"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>

                  <div className="text-xs text-slate-600 dark:text-slate-400 mt-2 text-right">
                    {progress.toFixed(0)}% completado
                  </div>
                </motion.div>
              );
            })}
          </div>

          <Link href="/dashboard/finance/recommendations">
            <button className="w-full mt-4 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition">
              Ver Todas las Metas →
            </button>
          </Link>
        </Card>
      )}
    </motion.div>
  );
}
