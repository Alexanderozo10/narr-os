/**
 * @file HabitsSummary.tsx
 * @description Componente de resumen de hábitos para el dashboard
 * Muestra hábitos activos, racha actual, tasa de completitud
 */

'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ANIMATION } from '@/constants/theme';
import { useHabitsSupabase } from '@/hooks/habits/useHabitsSupabase';
import { translateCategory } from '@/utils/habitTranslations';

interface HabitsSummaryProps {
  variant?: 'compact' | 'expanded';
}

export function HabitsSummary({ variant = 'compact' }: HabitsSummaryProps) {
  const { habits, stats, isLoading } = useHabitsSupabase();

  // Obtener hábitos activos
  const activeHabits = useMemo(() => {
    return habits.filter((h) => h.status === 'active').slice(0, 3);
  }, [habits]);

  // Calcular cuántos hábitos se completaron hoy
  const completedToday = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Por ahora usamos currentStreak como indicador, en una versión mejorada
    // consultaremos los logs del día actual
    return activeHabits.filter((h) => h.currentStreak > 0).length;
  }, [activeHabits]);

  const totalHabits = stats.total;

  if (variant === 'compact') {
    return (
      <motion.div variants={ANIMATION.staggerItem}>
        <Card className="p-6 h-full">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span>🎯</span> Hábitos
          </h2>

          {isLoading ? (
            <div className="animate-pulse">
              <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-32 mb-3" />
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
            </div>
          ) : (
            <>
              {activeHabits.length > 0 ? (
                <>
                  <div className="space-y-3 mb-4">
                    {activeHabits.map((habit) => (
                      <div key={habit.id} className="flex justify-between items-center">
                        <span className="text-slate-700 dark:text-slate-300 flex items-center gap-2">
                          <span>{habit.emoji || '🎯'}</span>
                          {habit.title}
                        </span>
                        <Badge
                          variant={habit.currentStreak > 0 ? 'success' : 'warning'}
                          size="sm"
                        >
                          {habit.currentStreak}🔥
                        </Badge>
                      </div>
                    ))}
                  </div>

                  <div className="mb-4">
                    <div className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      {completedToday}/{stats.active} completados hoy
                    </div>
                    <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-success-500 to-success-600"
                        initial={{ width: 0 }}
                        animate={{ width: `${stats.active > 0 ? (completedToday / stats.active) * 100 : 0}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-6">
                  <p className="text-slate-600 dark:text-slate-400 mb-3">
                    No tienes hábitos aún
                  </p>
                </div>
              )}

              <Link href="/dashboard/habits">
                <button className="w-full px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition">
                  Ver Hábitos →
                </button>
              </Link>
            </>
          )}
        </Card>
      </motion.div>
    );
  }

  // Versión expandida
  return (
    <motion.div
      variants={ANIMATION.staggerItem}
      className="space-y-6"
    >
      {/* Tarjeta de Estadísticas */}
      <Card className="p-6 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/10">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <span>🎯</span> Mis Hábitos
          </h2>
          <Link href="/dashboard/habits">
            <button className="text-primary-600 dark:text-primary-400 hover:underline text-sm font-medium">
              Ver más →
            </button>
          </Link>
        </div>

        {isLoading ? (
          <div className="animate-pulse space-y-3">
            <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded" />
            <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {/* Total */}
              <div className="bg-white dark:bg-slate-800 p-4 rounded-lg">
                <div className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">
                  Total
                </div>
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                  {stats.total}
                </div>
              </div>

              {/* Activos */}
              <div className="bg-white dark:bg-slate-800 p-4 rounded-lg">
                <div className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">
                  Activos
                </div>
                <div className="text-3xl font-bold text-success-600 dark:text-success-400">
                  {stats.active}
                </div>
              </div>
            </div>

            {/* Hábitos Activos */}
            {activeHabits.length > 0 && (
              <div className="space-y-3">
                {activeHabits.map((habit) => (
                  <motion.div
                    key={habit.id}
                    className="bg-white dark:bg-slate-800 p-4 rounded-lg hover:shadow-md transition"
                    whileHover={{ y: -2 }}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{habit.emoji || '🎯'}</span>
                        <div>
                          <div className="font-medium text-slate-900 dark:text-white">
                            {habit.title}
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-400">
                            {translateCategory(habit.category)}
                          </div>
                        </div>
                      </div>
                      <Badge
                        variant={habit.currentStreak > 0 ? 'success' : 'warning'}
                        size="md"
                      >
                        {habit.currentStreak}🔥
                      </Badge>
                    </div>

                    {/* Progreso de completitud */}
                    <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-primary-500 to-primary-600"
                        initial={{ width: 0 }}
                        animate={{ width: `${habit.completionRate}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mt-1 text-right">
                      {Math.round(habit.completionRate)}% completado
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </>
        )}
      </Card>

      {/* Tarjeta de Progreso General */}
      {!isLoading && habits.length > 0 && (
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span>📊</span> Progreso General
          </h3>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Racha Más Larga
                </span>
                <span className="text-sm font-bold text-success-600 dark:text-success-400">
                  {stats.longestCurrentStreak}🔥
                </span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Completitud Promedio
                </span>
                <span className="text-sm font-bold text-primary-600 dark:text-primary-400">
                  {stats.averageCompletion}%
                </span>
              </div>
              <div className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary-500 to-primary-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${stats.averageCompletion}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-lg text-center">
                <div className="text-xs text-slate-600 dark:text-slate-400">Pausados</div>
                <div className="text-lg font-bold text-warning-600 dark:text-warning-400">
                  {stats.paused}
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-lg text-center">
                <div className="text-xs text-slate-600 dark:text-slate-400">Completados</div>
                <div className="text-lg font-bold text-success-600 dark:text-success-400">
                  {stats.completed}
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}
    </motion.div>
  );
}
