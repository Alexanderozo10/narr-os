/**
 * @file HabitCard.tsx
 * @description Tarjeta individual de hábito mejorada con progreso visual y animaciones
 *
 * Componente principal para mostrar un hábito individual con visualización
 * de progreso, racha, estado y acciones disponibles.
 */

'use client';

import { motion } from 'framer-motion';
import { Trash2, Edit2, Check, Flame, TrendingUp } from 'lucide-react';
import { Habit, HabitStatus } from '@/types/habit';
import { Card } from '@/components/ui/Card';
import { translateCategory, translateFrequency } from '@/utils/habitTranslations';

export interface HabitCardProps {
  habit: Habit;
  onComplete: (habitId: string) => void;
  onEdit: (habitId: string) => void;
  onDelete: (habitId: string) => void;
}

export function HabitCard({
  habit,
  onComplete,
  onEdit,
  onDelete,
}: HabitCardProps) {
  const completionPercentage = Math.round(habit.completionRate);

  // Determinar color de progreso
  const getProgressColor = () => {
    if (completionPercentage >= 80) return 'from-green-400 to-emerald-600';
    if (completionPercentage >= 60) return 'from-blue-400 to-cyan-600';
    if (completionPercentage >= 40) return 'from-yellow-400 to-amber-600';
    return 'from-orange-400 to-red-600';
  };

  // Determinar estado visual
  const getStatusInfo = () => {
    if (isCompletedToday()) {
      return { label: 'Completado hoy', color: 'text-green-600', icon: '✓' };
    }
    if (habit.currentStreak >= 7) {
      return { label: 'En racha', color: 'text-amber-600', icon: '🔥' };
    }
    return { label: 'Pendiente', color: 'text-gray-600', icon: '○' };
  };

  const isCompletedToday = () => {
    if (!habit.lastLoggedDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const logDate = new Date(habit.lastLoggedDate);
    logDate.setHours(0, 0, 0, 0);
    return logDate.getTime() === today.getTime();
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
    >
      <Card
        className="relative overflow-hidden p-6 h-full flex flex-col hover:shadow-lg transition-shadow"
        style={{
          borderLeft: `4px solid ${habit.color}`,
        }}
      >
        {/* Fondo con gradiente sutil */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            background: `linear-gradient(135deg, ${habit.color}22, transparent)`,
          }}
        />

        <div className="relative z-10 flex-1 flex flex-col">
          {/* Header - Emoji + Título + Estado */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-start gap-3 flex-1">
              <motion.span
                className="text-3xl"
                animate={isCompletedToday() ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 0.6, repeat: isCompletedToday() ? 0 : 0 }}
              >
                {habit.emoji}
              </motion.span>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white line-clamp-2">
                    {habit.title}
                  </h3>
                  {isCompletedToday() && (
                    <motion.span
                      className="text-lg"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.5 }}
                    >
                      ✅
                    </motion.span>
                  )}
                </div>
                {habit.description && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-1">
                    {habit.description}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Badges - Categoría y Frecuencia */}
          <div className="flex gap-2 mb-4 flex-wrap">
            <span className="inline-flex items-center rounded-full bg-blue-100 dark:bg-blue-900 px-2.5 py-0.5 text-xs font-medium text-blue-800 dark:text-blue-200">
              {translateCategory(habit.category)}
            </span>
            <span className="inline-flex items-center rounded-full bg-purple-100 dark:bg-purple-900 px-2.5 py-0.5 text-xs font-medium text-purple-800 dark:text-purple-200">
              {translateFrequency(habit.frequency)}
            </span>
          </div>

          {/* Racha Actual - Mejorado */}
          <div className="mb-4 flex items-center gap-3">
            <div className="flex items-center gap-2 flex-1">
              <motion.div
                animate={habit.currentStreak > 0 ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Flame className={`w-5 h-5 ${habit.currentStreak > 0 ? 'text-red-500' : 'text-gray-400'}`} />
              </motion.div>
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                {habit.currentStreak} días
              </span>
              {habit.currentStreak > 0 && (
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  / Mejor: {habit.longestStreak}
                </span>
              )}
            </div>

            {/* Indicador de tendencia */}
            {habit.currentStreak > 0 && (
              <motion.div
                className="flex items-center gap-1 px-2 py-1 rounded-full bg-green-100 dark:bg-green-900/30"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <TrendingUp className="w-3 h-3 text-green-600" />
                <span className="text-xs font-semibold text-green-700 dark:text-green-400">
                  Activo
                </span>
              </motion.div>
            )}
          </div>

          {/* Barra de Progreso - Mejorada */}
          <div className="mb-4 w-full">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">
                Completitud
              </span>
              <motion.span
                className="text-sm font-bold text-gray-700 dark:text-gray-300"
                key={completionPercentage}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {completionPercentage}%
              </motion.span>
            </div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden shadow-inner">
              <motion.div
                className={`h-full bg-gradient-to-r ${getProgressColor()} shadow-lg`}
                initial={{ width: 0 }}
                animate={{ width: `${completionPercentage}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            </div>

            {/* Indicador de progreso - Mini estadísticas */}
            <div className="flex justify-between items-center mt-2 text-xs text-gray-500 dark:text-gray-400">
              <span>
                {Math.round((habit.totalCompleted / Math.max(habit.totalCompleted, 30)) * habit.totalCompleted || 0)} completados
              </span>
              {completionPercentage >= 80 && (
                <motion.span
                  className="text-green-600 font-semibold"
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Excelente
                </motion.span>
              )}
            </div>
          </div>

          {/* Espaciador flexible */}
          <div className="flex-1" />

          {/* Botones de Acción - Mejorados */}
          <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onComplete(habit.id)}
              className={`flex-1 flex items-center justify-center gap-2 rounded-lg py-2.5 px-3 font-semibold transition-all shadow-md hover:shadow-lg ${
                isCompletedToday()
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700'
                  : 'bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-900/30 text-gray-900 dark:text-white hover:from-blue-100 hover:to-cyan-100 dark:hover:from-blue-900/50 dark:hover:to-cyan-900/50'
              }`}
            >
              <motion.div
                animate={isCompletedToday() ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 0.5 }}
              >
                <Check className="w-4 h-4" />
              </motion.div>
              <span className="text-sm">
                {isCompletedToday() ? 'Completado' : 'Completar'}
              </span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onEdit(habit.id)}
              className="rounded-lg bg-blue-100 dark:bg-blue-900/30 p-2.5 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-all shadow-sm hover:shadow-md"
              title="Editar hábito"
            >
              <Edit2 className="w-4 h-4" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onDelete(habit.id)}
              className="rounded-lg bg-red-100 dark:bg-red-900/30 p-2.5 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 transition-all shadow-sm hover:shadow-md"
              title="Eliminar hábito"
            >
              <Trash2 className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
