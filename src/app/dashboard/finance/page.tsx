'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ModulePage } from '@/components/ModulePage';
import { Card } from '@/components/ui/Card';
import { FinanceCard } from '@/components/finance';
import { AccountCard } from '@/components/finance';
import { MovementCard } from '@/components/finance';
import { DateRangeSelector } from '@/components/finance/DateRangeSelector';
import { NewMovementModal } from '@/components/finance/NewMovementModal';
import { NewGoalModal } from '@/components/finance/NewGoalModal';
import { ANIMATION } from '@/constants/theme';
import { Account, Movement } from '@/types/finance';
import { DUMMY_ACCOUNTS, DUMMY_MOVEMENTS } from '@/constants/finance';
import { useFinancialMovementsSupabase } from '@/hooks/finance/useFinancialMovementsSupabase';
import { useSavingGoalsSupabase } from '@/hooks/finance/useSavingGoalsSupabase';
import type { DateRange } from '@/hooks/finance/useFinancialMovements';
import {
  calculateTotalDebt,
  calculateTotalInvestments,
} from '@/lib/finance/calculations';
import { FinanceNav } from '@/components/finance/FinanceNav';
import { ClientOnly } from '@/components/finance/ClientOnly';
import { useSidebar } from '@/hooks/useSidebar';
import { Plus, DollarSign, History, Target } from 'lucide-react';

export default function FinancePage() {
  const [isMovementModalOpen, setIsMovementModalOpen] = useState(false);
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [accounts] = useState<Account[]>(DUMMY_ACCOUNTS as any);
  const { setCollapsed } = useSidebar();

  // Expandir sidebar para que sea uniforme
  useEffect(() => {
    setCollapsed(false);
  }, [setCollapsed]);

  // Hook con movimientos
  const {
    movements,
    filteredMovements,
    stats,
    filters,
    setDateRange,
    addMovement,
    isLoading: movementsLoading,
  } = useFinancialMovementsSupabase([]);

  // Hook con metas de ahorro
  const {
    goals,
    addGoal,
    deleteGoal,
    addToGoal,
    isLoading: goalsLoading,
  } = useSavingGoalsSupabase([]);

  // Cálculos automáticos
  const metrics = useMemo(() => {
    const income = movements.filter(m => m.type === 'income' || m.type === 'return');
    const expenses = movements.filter(m => m.type === 'expense');

    const availableBalance = movements.reduce((balance, movement) => {
      if (movement.type === 'income' || movement.type === 'return') {
        return balance + movement.amount;
      } else if (movement.type === 'expense' || movement.type === 'savings' || movement.type === 'investment') {
        return balance - movement.amount;
      } else if (movement.type === 'transfer') {
        return balance;
      }
      return balance;
    }, 0);

    const totalInvestments = calculateTotalInvestments(movements);
    const totalDebt = 0; // TODO: calculateTotalDebt needs Debt[] not Movement[]
    const netWorth = availableBalance + totalInvestments - totalDebt;

    const ingressosTotal = income.reduce((sum, m) => sum + m.amount, 0);
    const gastosTotal = expenses.reduce((sum, m) => sum + m.amount, 0);

    return {
      netWorth,
      totalBalance: availableBalance,
      monthlyIncome: stats.totalIncome,
      monthlyExpenses: stats.totalExpenses,
      monthlyBalance: stats.balance,
      totalInvestments,
      totalDebt,
      savingsRate: stats.totalIncome > 0 ? (stats.balance / stats.totalIncome) * 100 : 0,
    };
  }, [movements, stats]);

  // Últimos 5 movimientos
  const recentMovements = useMemo(() => {
    return [...filteredMovements]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);
  }, [filteredMovements]);

  // Actualizar cuentas con balance dinámico
  const dynamicAccounts = useMemo(() => {
    return accounts.map(acc => {
      const accountMovements = movements.filter(m => m.fromAccountId === acc.id);
      const accountBalance = accountMovements.reduce((bal, m) => {
        if (m.type === 'income' || m.type === 'return') return bal + m.amount;
        if (m.type === 'expense' || m.type === 'savings' || m.type === 'investment') return bal - m.amount;
        if (m.type === 'transfer') return bal;
        return bal;
      }, 0);
      return { ...acc, balance: accountBalance };
    });
  }, [movements, accounts]);

  const handleMovementSubmit = async (movement: Movement) => {
    try {
      await addMovement(movement);

      // ✅ Si es un ahorro, también actualizar la meta
      if (movement.type === 'savings' && movement.tags && movement.tags.length > 0) {
        console.log('🔍 Detectado ahorro. Extrayendo goalId de tags:', movement.tags);

        // Buscar tag con formato "goalId:uuid"
        const goalIdTag = movement.tags.find(tag => typeof tag === 'string' && tag.startsWith('goalId:'));

        if (goalIdTag) {
          const goalId = goalIdTag.replace('goalId:', '');
          console.log('💾 ENCONTRADO goalId:', goalId, '- Actualizando meta con monto:', movement.amount);

          try {
            await addToGoal(goalId, movement.amount);
            console.log('✅ Meta actualizada exitosamente');
          } catch (goalErr) {
            console.error('❌ Error actualizando meta:', goalErr);
          }
        } else {
          console.warn('⚠️ No se encontró goalId en las tags');
        }
      }

      setIsMovementModalOpen(false);
    } catch (err) {
      console.error('❌ Error:', err);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <ModulePage
      title="Finanzas"
      description="Gestiona todas tus finanzas, inversiones y objetivos en un solo lugar"
      icon={<DollarSign size={40} className="text-emerald-600 dark:text-emerald-400" />}
      actions={
        <div className="flex gap-2 flex-wrap">
          <Link href="/dashboard/finance/history">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-slate-700/30 hover:bg-slate-700/50 border border-border/40 text-foreground rounded-lg transition-colors text-sm"
            >
              <History className="w-4 h-4" />
              Historial
            </motion.button>
          </Link>

          <Link href="/dashboard/finance/goals">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-slate-700/30 hover:bg-slate-700/50 border border-border/40 text-foreground rounded-lg transition-colors text-sm"
            >
              <Target className="w-4 h-4" />
              Metas
            </motion.button>
          </Link>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsGoalModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-500/30 hover:bg-emerald-500/40 border border-emerald-500/40 text-emerald-300 rounded-lg transition-colors text-sm"
          >
            <Plus className="w-4 h-4" />
            Metas
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMovementModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500/30 hover:bg-blue-500/40 border border-blue-500/40 text-blue-300 rounded-lg transition-colors text-sm"
          >
            <Plus className="w-4 h-4" />
            Movimiento
          </motion.button>
        </div>
      }
    >
      <motion.div
        className="space-y-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >

        {/* Modals */}
        <NewMovementModal
          isOpen={isMovementModalOpen}
          onClose={() => setIsMovementModalOpen(false)}
          onSubmit={handleMovementSubmit}
          accounts={dynamicAccounts}
          savingGoals={goals}
        />

        <NewGoalModal
          isOpen={isGoalModalOpen}
          onClose={() => setIsGoalModalOpen(false)}
          onSubmit={addGoal}
        />

        {/* Período Selector - Horizontal */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex items-center gap-2 flex-wrap"
        >
          <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">
            📅 Período:
          </span>
          <DateRangeSelector
            selectedRange={filters.dateRange}
            onRangeChange={setDateRange}
          />
        </motion.div>

        {/* STATISTICS - Igual a Tareas */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-5 gap-3"
        >
          <motion.div variants={itemVariants}>
            <FinanceCard
              label="Patrimonio Neto"
              value={`$${metrics.netWorth.toLocaleString('es-ES', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}`}
              icon="💎"
              color="#10b981"
              variation={5.2}
              trend="up"
              subtitle="Total de activos - pasivos"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <FinanceCard
              label="Dinero Disponible"
              value={`$${metrics.totalBalance.toLocaleString('es-ES', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}`}
              icon="💵"
              color="#3b82f6"
              variation={-2.1}
              trend="down"
              subtitle="Cuentas de transacción + efectivo"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <FinanceCard
              label="Ingresos del Período"
              value={`$${metrics.monthlyIncome.toLocaleString('es-ES', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}`}
              icon="📈"
              color="#06b6d4"
              variation={8.5}
              trend="up"
              subtitle="Total ingresos y bonificaciones"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <FinanceCard
              label="Gastos del Período"
              value={`$${metrics.monthlyExpenses.toLocaleString('es-ES', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}`}
              icon="📉"
              color="#ef4444"
              variation={12.3}
              trend="down"
              subtitle="Total de egresos"
            />
          </motion.div>
        </motion.div>

        {/* SECONDARY METRICS - Continuación */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
        >
          <motion.div variants={itemVariants}>
            <FinanceCard
              label="Balance del Período"
              value={`$${metrics.monthlyBalance.toLocaleString('es-ES', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}`}
              icon="⚖️"
              color="#8b5cf6"
              variation={metrics.monthlyBalance > 0 ? 3.2 : -1.5}
              trend={metrics.monthlyBalance > 0 ? 'up' : 'down'}
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <FinanceCard
              label="Inversiones"
              value={`$${metrics.totalInvestments.toLocaleString('es-ES', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}`}
              icon="📊"
              color="#f59e0b"
              variation={6.4}
              trend="up"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <FinanceCard
              label="Deudas"
              value={`$${metrics.totalDebt.toLocaleString('es-ES', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}`}
              icon="📋"
              color="#64748b"
              variation={-5.0}
              trend="down"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <FinanceCard
              label="Tasa de Ahorro"
              value={`${metrics.savingsRate.toFixed(1)}%`}
              icon="📈"
              color="#ec4899"
              variation={2.1}
              trend="up"
              format="percentage"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <FinanceCard
              label="Metas Activas"
              value={goals.filter(g => g.status === 'active').length}
              icon="🎯"
              color="#06b6d4"
              subtitle="Metas de ahorro en progreso"
              format="number"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <FinanceCard
              label="Movimientos"
              value={stats.totalMovements}
              icon="📝"
              color="#3b82f6"
              subtitle="En este período"
              format="number"
            />
          </motion.div>
        </motion.div>

        {/* ACCOUNTS SECTION */}
        <ClientOnly>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
              🏦 Mis Cuentas
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {dynamicAccounts.map((account, idx) => (
                <motion.div
                  key={account.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                >
                  <AccountCard
                    account={account}
                    currencySymbol="$"
                    showPercentage={metrics.totalBalance > 0 ? (account.balance / metrics.totalBalance) * 100 : 0}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </ClientOnly>

        {/* RECENT MOVEMENTS */}
        <ClientOnly>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                📝 Movimientos Recientes
              </h3>
              <Link href="/dashboard/finance/history" className="text-xs text-primary hover:underline font-semibold">
                Ver historial →
              </Link>
            </div>
            <div className="space-y-3">
              {recentMovements.length > 0 ? (
                recentMovements.map((movement, idx) => (
                  <motion.div
                    key={movement.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + idx * 0.05 }}
                  >
                    <MovementCard movement={movement} currencySymbol="$" />
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-600 dark:text-gray-400">
                  <p className="text-lg">📭 No hay movimientos en este período</p>
                </div>
              )}
            </div>
          </motion.div>
        </ClientOnly>

        {/* SAVING GOALS */}
        <ClientOnly>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                🎯 Metas de Ahorro
              </h3>
              {goals.length > 0 && (
                <span className="text-xs font-semibold text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-slate-700 px-2 py-1 rounded">
                  {goals.length}
                </span>
              )}
            </div>

            {goals.length > 0 ? (
              <div className="space-y-4">
                {goals.map((goal, idx) => {
                  const currentAmount = goal.currentAmount || 0;
                  const targetAmount = goal.targetAmount || 0;
                  const progress = targetAmount > 0 ? (currentAmount / targetAmount) * 100 : 0;
                  return (
                    <motion.div
                      key={goal.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + idx * 0.1 }}
                      className="rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white">
                            {goal.emoji} {goal.title}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400" suppressHydrationWarning>
                            ${currentAmount.toFixed(2)} de ${targetAmount.toFixed(2)}
                          </p>
                          {goal.description && (
                            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                              {goal.description}
                            </p>
                          )}
                        </div>
                        <span className="text-lg font-bold text-blue-600 dark:text-blue-400" suppressHydrationWarning>
                          {progress.toFixed(0)}%
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-700 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 0.8, delay: 0.6 + idx * 0.1 }}
                          className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 rounded-full"
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-600 dark:text-gray-400">
                <p className="text-lg">📭 No hay metas aún</p>
                <p className="text-sm mt-1">Crea tu primera meta para comenzar a ahorrar</p>
              </div>
            )}
          </motion.div>
        </ClientOnly>

      </motion.div>
    </ModulePage>
  );
}
