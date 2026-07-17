'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ModulePage } from '@/components/ModulePage';
import { MovementCard } from '@/components/finance';
import { DateRangeSelector } from '@/components/finance/DateRangeSelector';
import { useFinancialMovementsSupabase } from '@/hooks/finance/useFinancialMovementsSupabase';
import type { DateRange } from '@/hooks/finance/useFinancialMovements';
import { ClientOnly } from '@/components/finance/ClientOnly';
import { ArrowLeft, History, Trash2 } from 'lucide-react';

export default function HistoryPage() {
  const {
    movements,
    filteredMovements,
    filters,
    setDateRange,
    deleteMovement,
  } = useFinancialMovementsSupabase([]);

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
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  // Ordenar movimientos por fecha (más reciente primero)
  const sortedMovements = useMemo(() => {
    return [...filteredMovements]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [filteredMovements]);

  return (
    <ModulePage
      title="Historial Financiero"
      description="Todos tus movimientos en orden cronológico"
      icon={<History size={40} className="text-blue-600 dark:text-blue-400" />}
      actions={
        <Link href="/dashboard/finance">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 bg-slate-700/30 hover:bg-slate-700/50 border border-border/40 text-foreground rounded-lg transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Atrás
          </motion.button>
        </Link>
      }
    >
      <motion.div
        className="space-y-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Período Selector */}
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

        {/* Información Summary */}
        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-r from-blue-500/15 via-cyan-500/15 to-indigo-500/15 border border-border/50 rounded-lg p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                Total de Movimientos
              </p>
              <p className="text-3xl font-bold text-foreground mt-2">{sortedMovements.length}</p>
            </div>
            <History size={48} className="text-blue-600 dark:text-blue-400 opacity-20" />
          </div>
        </motion.div>

        {/* Movimientos */}
        <ClientOnly>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              📝 Historial Completo
            </h3>

            {sortedMovements.length > 0 ? (
              <div className="space-y-3 max-h-[calc(100vh-300px)] overflow-y-auto pr-4">
                {sortedMovements.map((movement, idx) => (
                  <motion.div
                    key={movement.id}
                    variants={itemVariants}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="group"
                  >
                    <div className="flex gap-3 items-start">
                      <div className="flex-1">
                        <MovementCard movement={movement} currencySymbol="$" />
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          if (confirm('¿Estás seguro de que deseas eliminar este movimiento?')) {
                            deleteMovement(movement.id);
                          }
                        }}
                        className="mt-1 p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 text-red-600 dark:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                        title="Eliminar movimiento"
                      >
                        <Trash2 className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-600 dark:text-gray-400">
                <History size={48} className="mx-auto mb-4 opacity-50" />
                <p className="text-lg font-semibold">No hay movimientos</p>
                <p className="text-sm mt-2">No hay movimientos en el período seleccionado</p>
              </div>
            )}
          </motion.div>
        </ClientOnly>
      </motion.div>
    </ModulePage>
  );
}
