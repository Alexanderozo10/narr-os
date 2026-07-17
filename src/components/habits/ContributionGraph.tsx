/**
 * @file ContributionGraph.tsx
 * @description GitHub-style contribution calendar for habit tracking
 *
 * Displays a visual calendar showing daily habit completion rates
 * with color intensity indicating how many habits were completed.
 */

'use client';

import { motion } from 'framer-motion';
import { ContributionDay } from '@/types/habit';

export interface ContributionGraphProps {
  /** Array of contribution days (last 365 days) */
  data: ContributionDay[];
  /** Title for the graph */
  title?: string;
  /** Show legend */
  showLegend?: boolean;
}

/**
 * Get color intensity based on completion rate
 */
function getContributionColor(day: ContributionDay): string {
  if (!day || day.count === 0) {
    return 'bg-gray-100 dark:bg-gray-800';
  }

  const completionRate = day.habitsCompleted / (day.habitsScheduled || 1);

  if (completionRate >= 0.9) return 'bg-green-600 dark:bg-green-500';
  if (completionRate >= 0.7) return 'bg-green-500 dark:bg-green-400';
  if (completionRate >= 0.5) return 'bg-green-400 dark:bg-green-300';
  if (completionRate >= 0.3) return 'bg-yellow-400 dark:bg-yellow-300';
  return 'bg-orange-400 dark:bg-orange-300';
}

/**
 * Get tooltip text for a day
 */
function getTooltip(day: ContributionDay): string {
  const rate = ((day.habitsCompleted / day.habitsScheduled) * 100).toFixed(0);
  return `${day.habitsCompleted}/${day.habitsScheduled} completados (${rate}%) - ${day.date.toLocaleDateString('es-ES')}`;
}

/**
 * ContributionGraph - displays GitHub-style contribution calendar
 */
export function ContributionGraph({
  data,
  title = 'Actividad de Hábitos (Últimos 12 meses)',
  showLegend = true,
}: ContributionGraphProps) {
  // Group data by week and day
  const weeks: ContributionDay[][] = [];
  const sorted = [...data].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  for (let i = 0; i < sorted.length; i += 7) {
    weeks.push(sorted.slice(i, i + 7));
  }

  const weekDays = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

  return (
    <motion.div
      className="space-y-4"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {title && (
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
          {title}
        </h3>
      )}

      <div className="overflow-x-auto">
        <div className="flex gap-1">
          {/* Day labels */}
          <div className="flex flex-col gap-1 pr-2">
            {weekDays.map((day) => (
              <div
                key={day}
                className="w-12 h-4 text-xs font-medium text-gray-600 dark:text-gray-400 flex items-center"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Contribution grid */}
          <div className="flex gap-1">
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-1">
                {week.map((day, dayIndex) => {
                  if (!day) {
                    return (
                      <div
                        key={`empty-${dayIndex}`}
                        className="w-4 h-4 rounded-sm bg-gray-100 dark:bg-gray-800"
                      />
                    );
                  }

                  return (
                    <motion.div
                      key={day.date.toISOString()}
                      whileHover={{ scale: 1.3, zIndex: 10 }}
                      className={`w-4 h-4 rounded-sm cursor-pointer transition-colors ${getContributionColor(day)}`}
                      title={getTooltip(day)}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {showLegend && (
        <div className="flex items-center gap-2 mt-6 text-xs text-gray-600 dark:text-gray-400">
          <span>Menos</span>
          <div className="flex gap-1">
            <div className="w-3 h-3 rounded-sm bg-gray-100 dark:bg-gray-800" />
            <div className="w-3 h-3 rounded-sm bg-orange-400 dark:bg-orange-300" />
            <div className="w-3 h-3 rounded-sm bg-yellow-400 dark:bg-yellow-300" />
            <div className="w-3 h-3 rounded-sm bg-green-400 dark:bg-green-300" />
            <div className="w-3 h-3 rounded-sm bg-green-600 dark:bg-green-500" />
          </div>
          <span>Más</span>
        </div>
      )}

      <div className="text-xs text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-gray-700">
        {data.length} días rastreados • Promedio completitud:{' '}
        {data.length > 0
          ? (
              (data.reduce((acc, d) => acc + (d.habitsCompleted / d.habitsScheduled), 0) /
                data.length) *
              100
            ).toFixed(0)
          : 0}
        %
      </div>
    </motion.div>
  );
}
