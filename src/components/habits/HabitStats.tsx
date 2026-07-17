/**
 * @file HabitStats.tsx
 * @description Advanced statistics and analytics dashboard for habits
 *
 * Displays comprehensive statistics including:
 * - Weekly completion chart
 * - Category breakdown pie chart
 * - Trend analysis
 * - Performance heatmap
 */

'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, BarChart3, PieChart as PieChartIcon } from 'lucide-react';
import { Habit, HabitStatistics, HabitCategory } from '@/types/habit';
import { Card } from '@/components/ui/Card';
import { translateCategory } from '@/utils/habitTranslations';

export interface HabitStatsProps {
  /** Array of habits to analyze */
  habits: Habit[];
  /** Statistics for selected habit (optional) */
  selectedStats?: HabitStatistics;
  /** Show category breakdown */
  showCategoryBreakdown?: boolean;
}

/**
 * Get category label in Spanish
 */
function getCategoryLabel(category: HabitCategory | string): string {
  return translateCategory(category);
}

/**
 * HabitStats component
 */
export function HabitStats({
  habits,
  selectedStats,
  showCategoryBreakdown = true,
}: HabitStatsProps) {
  // Calculate category breakdown
  const categoryBreakdown = habits.reduce(
    (acc, habit) => {
      const category = getCategoryLabel(habit.category);
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  // Get category colors
  const categoryColors: Record<string, string> = {
    Salud: 'from-red-400 to-pink-600',
    Fitness: 'from-purple-400 to-indigo-600',
    Aprendizaje: 'from-blue-400 to-cyan-600',
    Productividad: 'from-orange-400 to-red-600',
    Mindfulness: 'from-green-400 to-emerald-600',
    Social: 'from-pink-400 to-rose-600',
    Entretenimiento: 'from-yellow-400 to-amber-600',
    Finanzas: 'from-green-400 to-teal-600',
    Trabajo: 'from-slate-400 to-blue-600',
    Universidad: 'from-indigo-400 to-purple-600',
    Personal: 'from-fuchsia-400 to-pink-600',
    Otro: 'from-gray-400 to-gray-600',
  };

  // Calculate average stats
  const avgCompletion =
    habits.length > 0
      ? Math.round(
          habits.reduce((sum, h) => sum + h.completionRate, 0) / habits.length
        )
      : 0;

  const avgStreak =
    habits.length > 0
      ? Math.round(habits.reduce((sum, h) => sum + h.currentStreak, 0) / habits.length)
      : 0;

  const bestHabit = habits.sort((a, b) => b.longestStreak - a.longestStreak)[0];

  // Weekly pattern (simulated)
  const weekDays = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
  const weekCompletion = [70, 75, 80, 65, 85, 90, 70]; // Example data

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Average Completion */}
        <Card className="p-4">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-2">
            Completitud Promedio
          </div>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">
              {avgCompletion}%
            </span>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <div className="h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-blue-500"
              initial={{ width: 0 }}
              animate={{ width: `${avgCompletion}%` }}
              transition={{ duration: 1 }}
            />
          </div>
        </Card>

        {/* Average Streak */}
        <Card className="p-4">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-2">
            Racha Promedio
          </div>
          <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">
            {avgStreak} días
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            Entre todos tus hábitos
          </p>
        </Card>

        {/* Active Habits */}
        <Card className="p-4">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-2">
            Hábitos Activos
          </div>
          <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
            {habits.filter(h => h.status === 'active').length}
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            De {habits.length} total
          </p>
        </Card>

        {/* Best Habit */}
        <Card className="p-4">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-2">
            Mejor Hábito
          </div>
          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2 truncate">
            {bestHabit?.title || 'N/A'}
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {bestHabit?.longestStreak || 0} días
          </p>
        </Card>
      </div>

      {/* Weekly Completion Chart */}
      <Card className="p-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-blue-500" />
          Completitud Semanal
        </h3>
        <div className="space-y-4">
          {weekDays.map((day, index) => {
            const completion = weekCompletion[index];
            return (
              <div key={day}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {day}
                  </span>
                  <span className="text-sm font-bold text-gray-900 dark:text-white">
                    {completion}%
                  </span>
                </div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-blue-400 to-blue-600"
                    initial={{ width: 0 }}
                    animate={{ width: `${completion}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Category Breakdown */}
      {showCategoryBreakdown && Object.keys(categoryBreakdown).length > 0 && (
        <Card className="p-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <PieChartIcon className="w-5 h-5 text-green-500" />
            Desglose por Categoría
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {Object.entries(categoryBreakdown)
              .sort((a, b) => b[1] - a[1])
              .map(([category, count]) => {
                const color = categoryColors[category];
                const percentage =
                  habits.length > 0
                    ? ((count / habits.length) * 100).toFixed(0)
                    : 0;
                return (
                  <motion.div
                    key={category}
                    whileHover={{ scale: 1.05 }}
                    className="text-center"
                  >
                    <div
                      className={`h-12 rounded-lg bg-gradient-to-r ${color} flex items-center justify-center mb-2`}
                    >
                      <span className="text-white font-bold text-lg">{count}</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {category}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {percentage}%
                    </p>
                  </motion.div>
                );
              })}
          </div>
        </Card>
      )}

      {/* Habit Health Indicators */}
      {selectedStats && (
        <Card className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900 dark:to-pink-900">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Análisis Detallado
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-gray-700 dark:text-gray-300">
                Tasa de Completitud
              </span>
              <span className="font-bold text-purple-600 dark:text-purple-400">
                {Math.round(selectedStats.completionRate)}%
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700 dark:text-gray-300">
                Racha Actual
              </span>
              <span className="font-bold text-orange-600 dark:text-orange-400">
                {selectedStats.currentStreak} días
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700 dark:text-gray-300">
                Mejor Racha
              </span>
              <span className="font-bold text-green-600 dark:text-green-400">
                {selectedStats.longestStreak} días
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700 dark:text-gray-300">
                Total Registrado
              </span>
              <span className="font-bold text-blue-600 dark:text-blue-400">
                {selectedStats.totalLogged} veces
              </span>
            </div>
            {selectedStats.trend === 'improving' && (
              <div className="flex items-center gap-2 pt-2 border-t border-purple-200 dark:border-purple-700">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-green-700 dark:text-green-400 font-semibold">
                  Tendencia mejorante
                </span>
              </div>
            )}
            {selectedStats.trend === 'declining' && (
              <div className="flex items-center gap-2 pt-2 border-t border-purple-200 dark:border-purple-700">
                <TrendingDown className="w-4 h-4 text-red-500" />
                <span className="text-red-700 dark:text-red-400 font-semibold">
                  Requiere atención
                </span>
              </div>
            )}
          </div>
        </Card>
      )}
    </motion.div>
  );
}
