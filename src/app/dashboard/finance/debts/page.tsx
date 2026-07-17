'use client';

import { motion } from 'framer-motion';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { ANIMATION } from '@/constants/theme';
import { Plus } from 'lucide-react';

export default function DebtsPage() {
  const debts = [
    { id: '1', creditor: 'Banco A', emoji: '🏦', amount: 3000, paid: 1200, interestRate: 8.5 },
    { id: '2', creditor: 'Tarjeta Crédito', emoji: '💳', amount: 1500, paid: 800, interestRate: 18.9 },
    { id: '3', creditor: 'Prestamista', emoji: '👤', amount: 2000, paid: 500, interestRate: 12.0 },
  ];

  const totalDebt = debts.reduce((sum, d) => sum + d.amount, 0);
  const totalPaid = debts.reduce((sum, d) => sum + d.paid, 0);
  const remaining = totalDebt - totalPaid;
  const averageInterest = (debts.reduce((sum, d) => sum + d.interestRate, 0) / debts.length).toFixed(1);

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="max-w-7xl mx-auto space-y-8">

            {/* Banner */}
            <motion.div
              className="bg-gradient-to-br from-rose-600 via-red-500 to-orange-600 rounded-2xl p-8 md:p-12 shadow-xl"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-2 text-white drop-shadow-lg">
                📋 Deudas
              </h1>
              <p className="text-lg text-slate-100 drop-shadow-md">
                Gestiona y liquida tus deudas
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-4 gap-6"
              initial="hidden"
              animate="visible"
              variants={ANIMATION.staggerContainer}
            >
              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Deudas Activas</p>
                  <p className="text-3xl font-bold text-red-600 dark:text-red-400">{debts.length}</p>
                </Card>
              </motion.div>
              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Deuda Total</p>
                  <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">${totalDebt.toLocaleString()}</p>
                </Card>
              </motion.div>
              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Ya Pagado</p>
                  <p className="text-3xl font-bold text-green-600 dark:text-green-400">${totalPaid.toLocaleString()}</p>
                </Card>
              </motion.div>
              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Interés Promedio</p>
                  <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">{averageInterest}%</p>
                </Card>
              </motion.div>
            </motion.div>

            {/* Debts */}
            <motion.div className="space-y-4" initial="hidden" animate="visible" variants={ANIMATION.staggerContainer}>
              {debts.map((debt) => {
                const progress = (debt.paid / debt.amount) * 100;
                const remaining = debt.amount - debt.paid;

                return (
                  <motion.div key={debt.id} variants={ANIMATION.staggerItem} className="rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white text-lg">{debt.emoji} {debt.creditor}</p>
                        <div className="flex gap-4 mt-1">
                          <p className="text-sm text-gray-600 dark:text-gray-400">Deuda: ${debt.amount.toLocaleString()}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Interés: {debt.interestRate}%</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{progress.toFixed(0)}%</p>
                        <p className="text-xs text-gray-500 dark:text-gray-500">Falta: ${remaining.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="h-3 w-full rounded-full bg-gray-200 dark:bg-slate-700 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="h-full bg-gradient-to-r from-rose-500 via-red-500 to-orange-500 rounded-full"
                      />
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Info Box */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="rounded-lg border border-amber-200 dark:border-amber-900 bg-amber-50 dark:bg-amber-950 p-4"
            >
              <p className="text-sm text-amber-900 dark:text-amber-100">
                <strong>Monto Pendiente:</strong> ${remaining.toLocaleString()} |
                <strong className="ml-3">Pago Realizado:</strong> ${totalPaid.toLocaleString()} ({((totalPaid / totalDebt) * 100).toFixed(0)}%)
              </p>
            </motion.div>

            {/* Create Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-rose-600 to-orange-600 px-6 py-3 font-semibold text-white hover:from-rose-700 hover:to-orange-700 transition-all shadow-lg"
            >
              <Plus size={20} />
              Nueva Deuda
            </motion.button>

          </div>
        </motion.div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
