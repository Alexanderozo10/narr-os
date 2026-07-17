'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ModulePage } from '@/components/ModulePage';
import { NewGoalModal } from '@/components/finance/NewGoalModal';
import { useSavingGoalsSupabase } from '@/hooks/finance/useSavingGoalsSupabase';
import { ClientOnly } from '@/components/finance/ClientOnly';
import { ArrowLeft, Target, Plus, Trash2, Edit2 } from 'lucide-react';

export default function GoalsPage() {
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  
  const {
    goals,
    addGoal,
    deleteGoal,
    addToGoal,
    isLoading: goalsLoading,
  } = useSavingGoalsSupabase([]);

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

  // Calcular progreso total
  const totalProgress = useMemo(() => {
    if (goals.length === 0) return 0;
    const avgProgress = goals.reduce((sum, goal) => {
      return sum + ((goal.currentAmount / goal.targetAmount) * 100);
    }, 0) / goals.length;
    return Math.round(avgProgress);
  }, [goals]);

  const completedGoals = useMemo(() => {
    return goals.filter(goal => goal.currentAmount >= goal.targetAmount).length;
  }, [goals]);

  return (
    <ModulePage
      title="Metas de Ahorro"
      description="Crea y monitorea tus metas financieras"
      icon={<Target size={40} className="text-emerald-600 dark:text-emerald-400" />}
      actions={
        <div className="flex gap-2">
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

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsGoalModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-500/30 hover:bg-emerald-500/40 border border-emerald-500/40 text-emerald-300 rounded-lg transition-colors text-sm"
          >
            <Plus className="w-4 h-4" />
            Nueva Meta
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
        {/* Modal */}
        <NewGoalModal
          isOpen={isGoalModalOpen}
          onClose={() => setIsGoalModalOpen(false)}
          onSubmit={addGoal}
        />

        {/* Estadísticas Summary */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Total Metas */}
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-br from-emerald-500/15 to-teal-500/15 border border-border/50 rounded-lg p-6"
          >
            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">
              Total de Metas
            </p>
            <p className="text-3xl font-bold text-foreground mt-2">{goals.length}</p>
          </motion.div>

          {/* Metas Completadas */}
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-br from-green-500/15 to-emerald-500/15 border border-border/50 rounded-lg p-6"
          >
            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">
              Metas Completadas
            </p>
            <p className="text-3xl font-bold text-foreground mt-2">{completedGoals}</p>
          </motion.div>

          {/* Progreso Promedio */}
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-br from-blue-500/15 to-cyan-500/15 border border-border/50 rounded-lg p-6"
          >
            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">
              Progreso Promedio
            </p>
            <p className="text-3xl font-bold text-foreground mt-2">{totalProgress}%</p>
          </motion.div>
        </motion.div>

        {/* Metas */}
        <ClientOnly>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              🎯 Mis Metas
            </h3>

            {goals.length > 0 ? (
              <div className="space-y-4 max-h-[calc(100vh-400px)] overflow-y-auto pr-4">
                {goals.map((goal, idx) => {
                  const progress = (goal.currentAmount / goal.targetAmount) * 100;
                  return (
                    <motion.div
                      key={goal.id}
                      variants={itemVariants}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <p className="text-xl font-bold text-gray-900 dark:text-white">
                            {goal.emoji} {goal.title}
                          </p>
                          {goal.description && (
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                              {goal.description}
                            </p>
                          )}
                        </div>
                        <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                          {progress.toFixed(0)}%
                        </span>
                      </div>

                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">
                            Progreso: ${goal.currentAmount.toFixed(2)} de ${goal.targetAmount.toFixed(2)}
                          </span>
                          {goal.targetDate && (
                            <span className="text-gray-600 dark:text-gray-400">
                              📅 {new Date(goal.targetDate).toLocaleDateString('es-ES')}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="h-3 w-full rounded-full bg-gray-200 dark:bg-slate-700 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(progress, 100)}%` }}
                          transition={{ duration: 0.8, delay: 0.3 + idx * 0.1 }}
                          className="h-full bg-gradient-to-r from-cyan-500 via-emerald-500 to-teal-600 rounded-full"
                        />
                      </div>

                      {progress >= 100 && (
                        <div className="mt-4 text-center text-sm font-semibold text-green-600 dark:text-green-400">
                          ✨ ¡Meta completada!
                        </div>
                      )}

                      {/* Botones de Acción */}
                      <div className="mt-4 flex gap-2 pt-4 border-t border-gray-200 dark:border-slate-700">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => deleteGoal(goal.id)}
                          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 text-red-600 dark:text-red-400 transition-colors text-sm font-medium"
                        >
                          <Trash2 className="w-4 h-4" />
                          Eliminar
                        </motion.button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-600 dark:text-gray-400">
                <Target size={48} className="mx-auto mb-4 opacity-50" />
                <p className="text-lg font-semibold">No hay metas aún</p>
                <p className="text-sm mt-2">Crea tu primera meta para comenzar a ahorrar</p>
              </div>
            )}
          </motion.div>
        </ClientOnly>
      </motion.div>
    </ModulePage>
  );
}
