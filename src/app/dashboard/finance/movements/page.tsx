'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { MovementCard } from '@/components/finance';
import { ANIMATION } from '@/constants/theme';
import { DUMMY_MOVEMENTS } from '@/constants/finance';
import { Movement } from '@/types/finance';
import { Plus, Filter } from 'lucide-react';

export default function MovementsPage() {
  const [movements, setMovements] = useState<Movement[]>(DUMMY_MOVEMENTS as any);
  const [filterType, setFilterType] = useState<string>('all');

  const filteredMovements = movements.filter(m =>
    filterType === 'all' || m.type === filterType
  );

  const totalIncome = movements
    .filter(m => m.type === 'income')
    .reduce((sum, m) => sum + m.amount, 0);

  const totalExpenses = movements
    .filter(m => m.type === 'expense')
    .reduce((sum, m) => sum + m.amount, 0);

  const handleDeleteMovement = (movementId: string) => {
    setMovements(movements.filter(m => m.id !== movementId));
  };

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
              className="bg-gradient-to-br from-purple-600 via-purple-500 to-pink-600 rounded-2xl p-8 md:p-12 shadow-xl"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-2 text-white drop-shadow-lg">
                📝 Movimientos
              </h1>
              <p className="text-lg text-slate-100 drop-shadow-md">
                Historial completo de ingresos y gastos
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
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                    Total Movimientos
                  </p>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                    {movements.length}
                  </p>
                </Card>
              </motion.div>

              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                    Total Ingresos
                  </p>
                  <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                    ${totalIncome.toFixed(2)}
                  </p>
                </Card>
              </motion.div>

              <motion.div variants={ANIMATION.staggerItem}>
                <Card className="p-6">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                    Total Gastos
                  </p>
                  <p className="text-3xl font-bold text-red-600 dark:text-red-400">
                    ${totalExpenses.toFixed(2)}
                  </p>
                </Card>
              </motion.div>
            </motion.div>

            {/* Controls */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              {/* Filter */}
              <div className="flex gap-2 flex-wrap">
                {['all', 'income', 'expense', 'transfer'].map(type => (
                  <button
                    key={type}
                    onClick={() => setFilterType(type)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      filterType === type
                        ? 'bg-purple-600 text-white shadow-lg'
                        : 'bg-gray-200 text-gray-700 dark:bg-slate-700 dark:text-gray-300 hover:bg-gray-300'
                    }`}
                  >
                    {type === 'all' ? 'Todos' : type === 'income' ? 'Ingresos' : type === 'expense' ? 'Gastos' : 'Transferencias'}
                  </button>
                ))}
              </div>

              {/* Create Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="ml-auto flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-2 font-semibold text-white hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
              >
                <Plus size={20} />
                Nuevo Movimiento
              </motion.button>
            </motion.div>

            {/* Movements List */}
            <motion.div
              className="space-y-3"
              initial="hidden"
              animate="visible"
              variants={ANIMATION.staggerContainer}
            >
              <AnimatePresence mode="popLayout">
                {filteredMovements.map((movement, idx) => (
                  <motion.div
                    key={movement.id}
                    variants={ANIMATION.staggerItem}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    <MovementCard
                      movement={movement}
                      onDelete={handleDeleteMovement}
                      currencySymbol="$"
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Empty State */}
            {filteredMovements.length === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-xl border-2 border-dashed border-gray-300 dark:border-slate-600 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 p-16 text-center"
              >
                <p className="text-2xl mb-2">📝</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  No hay movimientos
                </p>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  Registra tu primer movimiento para comenzar
                </p>
              </motion.div>
            )}

          </div>
        </motion.div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
