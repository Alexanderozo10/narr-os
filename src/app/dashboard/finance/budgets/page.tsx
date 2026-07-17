'use client';

import { motion } from 'framer-motion';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { ANIMATION } from '@/constants/theme';
import { Plus } from 'lucide-react';

export default function BudgetsPage() {
  const budgets = [
    { category: 'Comida', limit: 500, spent: 380, icon: '🍔' },
    { category: 'Transporte', limit: 200, spent: 180, icon: '🚗' },
    { category: 'Entretenimiento', limit: 150, spent: 120, icon: '🎬' },
  ];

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
              className="bg-gradient-to-br from-amber-600 via-orange-500 to-red-600 rounded-2xl p-8 md:p-12 shadow-xl"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-2 text-white drop-shadow-lg">
                📊 Presupuestos
              </h1>
              <p className="text-lg text-slate-100 drop-shadow-md">
                Controla tus gastos por categoría
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              initial="hidden"
              animate="visible"
              variants={ANIMATION.staggerContainer}
            >
              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Presupuestos Activos</p>
                  <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">{budgets.length}</p>
                </Card>
              </motion.div>
              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Total Presupuestado</p>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">${budgets.reduce((s, b) => s + b.limit, 0)}</p>
                </Card>
              </motion.div>
              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Total Gastado</p>
                  <p className="text-3xl font-bold text-red-600 dark:text-red-400">${budgets.reduce((s, b) => s + b.spent, 0)}</p>
                </Card>
              </motion.div>
            </motion.div>

            {/* Budgets */}
            <motion.div className="space-y-4" initial="hidden" animate="visible" variants={ANIMATION.staggerContainer}>
              {budgets.map((budget, idx) => {
                const progress = (budget.spent / budget.limit) * 100;
                const status = progress > 90 ? 'exceeded' : progress > 80 ? 'warning' : 'ok';

                return (
                  <motion.div key={idx} variants={ANIMATION.staggerItem} className="rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">{budget.icon} {budget.category}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">${budget.spent} de ${budget.limit}</p>
                      </div>
                      <span className={`text-lg font-bold ${status === 'ok' ? 'text-green-600 dark:text-green-400' : status === 'warning' ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400'}`}>
                        {progress.toFixed(0)}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-700 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className={`h-full ${status === 'ok' ? 'bg-green-500' : status === 'warning' ? 'bg-amber-500' : 'bg-red-500'}`}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Create Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-orange-600 to-red-600 px-6 py-3 font-semibold text-white hover:from-orange-700 hover:to-red-700 transition-all shadow-lg"
            >
              <Plus size={20} />
              Nuevo Presupuesto
            </motion.button>

          </div>
        </motion.div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
