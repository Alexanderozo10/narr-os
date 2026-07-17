'use client';

import { motion } from 'framer-motion';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { ANIMATION } from '@/constants/theme';
import { Plus, TrendingUp, TrendingDown } from 'lucide-react';

export default function InvestmentsPage() {
  const investments = [
    { id: '1', name: 'Acciones Tecnología', emoji: '📈', initial: 5000, current: 6200, type: 'stocks' },
    { id: '2', name: 'Fondos Mutuos', emoji: '💼', initial: 3000, current: 3450, type: 'mutual_funds' },
    { id: '3', name: 'Crypto (Bitcoin)', emoji: '₿', initial: 2000, current: 2800, type: 'crypto' },
    { id: '4', name: 'Bonos', emoji: '🏛️', initial: 4000, current: 4120, type: 'bonds' },
  ];

  const totalInvested = investments.reduce((sum, i) => sum + i.initial, 0);
  const totalCurrent = investments.reduce((sum, i) => sum + i.current, 0);
  const totalGain = totalCurrent - totalInvested;
  const totalGainPercent = ((totalGain / totalInvested) * 100).toFixed(2);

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
              className="bg-gradient-to-br from-emerald-600 via-teal-500 to-green-600 rounded-2xl p-8 md:p-12 shadow-xl"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-2 text-white drop-shadow-lg">
                📊 Inversiones
              </h1>
              <p className="text-lg text-slate-100 drop-shadow-md">
                Monitorea tu cartera de inversión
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
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Activos</p>
                  <p className="text-3xl font-bold text-teal-600 dark:text-teal-400">{investments.length}</p>
                </Card>
              </motion.div>
              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Invertido</p>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">${totalInvested.toLocaleString()}</p>
                </Card>
              </motion.div>
              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Valor Actual</p>
                  <p className="text-3xl font-bold text-green-600 dark:text-green-400">${totalCurrent.toLocaleString()}</p>
                </Card>
              </motion.div>
              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Ganancia Total</p>
                  <div className="flex items-center gap-2">
                    <p className={`text-3xl font-bold ${totalGain >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                      ${Math.abs(totalGain).toLocaleString()}
                    </p>
                    {totalGain >= 0 ? <TrendingUp className="text-green-600" /> : <TrendingDown className="text-red-600" />}
                  </div>
                </Card>
              </motion.div>
            </motion.div>

            {/* Investments */}
            <motion.div className="space-y-4" initial="hidden" animate="visible" variants={ANIMATION.staggerContainer}>
              {investments.map((inv) => {
                const gain = inv.current - inv.initial;
                const gainPercent = ((gain / inv.initial) * 100).toFixed(2);

                return (
                  <motion.div key={inv.id} variants={ANIMATION.staggerItem} className="rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white text-lg">{inv.emoji} {inv.name}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Invertido: ${inv.initial.toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 justify-end mb-1">
                          <p className={`text-2xl font-bold ${gain >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                            {gain >= 0 ? '+' : ''}{gainPercent}%
                          </p>
                          {gain >= 0 ? <TrendingUp size={24} className="text-green-600" /> : <TrendingDown size={24} className="text-red-600" />}
                        </div>
                        <p className={`text-sm font-semibold ${gain >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                          {gain >= 0 ? '+' : ''}${gain.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="bg-gray-100 dark:bg-slate-700 rounded-lg p-3">
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        Valor Actual: <span className="font-bold">${inv.current.toLocaleString()}</span>
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Summary */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className={`rounded-lg border p-4 ${totalGain >= 0 ? 'border-green-200 dark:border-green-900 bg-green-50 dark:bg-green-950' : 'border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950'}`}
            >
              <p className={`text-sm font-semibold ${totalGain >= 0 ? 'text-green-900 dark:text-green-100' : 'text-red-900 dark:text-red-100'}`}>
                Tu cartera ha ganado <strong>${Math.abs(totalGain).toLocaleString()}</strong> ({totalGainPercent}%) desde tus inversiones iniciales.
              </p>
            </motion.div>

            {/* Create Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-600 to-green-600 px-6 py-3 font-semibold text-white hover:from-emerald-700 hover:to-green-700 transition-all shadow-lg"
            >
              <Plus size={20} />
              Nueva Inversión
            </motion.button>

          </div>
        </motion.div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
