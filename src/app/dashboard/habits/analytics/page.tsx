/**
 * @file dashboard/habits/analytics/page.tsx
 * @description Dashboard de analíticas y estadísticas de hábitos
 *
 * Página completa de análisis con múltiples visualizaciones,
 * gráficos interactivos y KPIs principales.
 */

'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  Zap,
  Calendar,
  Award,
  Flame,
  Target,
} from 'lucide-react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { ANIMATION } from '@/constants/theme';
import { useHabitsSupabase } from '@/hooks/habits/useHabitsSupabase';
import { Habit, HabitStatus } from '@/types/habit';

// Componentes de visualización
import { StatsCard } from '@/components/habits/StatsCard';
import { CompletionPercentage } from '@/components/habits/CompletionPercentage';
import { HabitProgressChart } from '@/components/habits/HabitProgressChart';
import { HabitComparisonChart } from '@/components/habits/HabitComparisonChart';
import { StreakBadge, StreaksBadges } from '@/components/habits/StreakBadge';
import { AchievementGrid } from '@/components/habits/AchievementBadge';
import { TrendIndicator, TrendBadgeSimple } from '@/components/habits/TrendIndicator';
import { ContributionGraph } from '@/components/habits/ContributionGraph';

/**
 * Calcular datos de contribución (GitHub-style)
 */
function generateContributionData(habits: Habit[], days = 365) {
  const today = new Date();
  const data = [];

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);

    const habitsScheduledForDay = habits.filter(h => {
      if (h.status !== HabitStatus.ACTIVE) return false;
      if (new Date(h.startDate) > date) return false;
      return true;
    }).length;

    const habitsCompletedForDay = habits.filter(h => {
      if (h.status !== HabitStatus.ACTIVE) return false;
      if (new Date(h.startDate) > date) return false;
      // Simular completitud basada en racha y stats
      const completionChance = Math.random() * 100;
      return completionChance < (h.completionRate || 0);
    }).length;

    data.push({
      date,
      count: habitsCompletedForDay,
      habitsCompleted: habitsCompletedForDay,
      habitsScheduled: habitsScheduledForDay,
    });
  }

  return data;
}

/**
 * HabitsAnalyticsPage - Dashboard principal de analíticas
 */
export default function HabitsAnalyticsPage() {
  const [selectedHabitId, setSelectedHabitId] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');

  // Datos de hábitos
  const { habits, stats, isLoading } = useHabitsSupabase();

  const activeHabits = useMemo(() => habits.filter(h => h.status === HabitStatus.ACTIVE), [habits]);

  const contributionData = useMemo(() => generateContributionData(habits), [habits]);

  const selectedHabit = useMemo(
    () => habits.find(h => h.id === selectedHabitId) || activeHabits[0],
    [selectedHabitId, habits, activeHabits]
  );

  // Calcular estadísticas
  const analyticsStats = useMemo(
    () => ({
      totalHabits: activeHabits.length,
      averageCompletion: activeHabits.length > 0
        ? Math.round(activeHabits.reduce((sum, h) => sum + h.completionRate, 0) / activeHabits.length)
        : 0,
      topStreak: Math.max(0, ...activeHabits.map(h => h.currentStreak)),
      bestHabit: activeHabits.reduce((best, h) => (h.completionRate > best.completionRate ? h : best), activeHabits[0]),
      habitsCompletedToday: activeHabits.filter(h => {
        if (!h.lastLoggedDate) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const logDate = new Date(h.lastLoggedDate);
        logDate.setHours(0, 0, 0, 0);
        return logDate.getTime() === today.getTime();
      }).length,
      improvingHabits: activeHabits.filter(h => h.currentStreak > h.longestStreak / 2).length,
      declineHabits: activeHabits.filter(h => h.completionRate < 50).length,
    }),
    [activeHabits]
  );

  const topHabits = useMemo(
    () => activeHabits.sort((a, b) => b.completionRate - a.completionRate).slice(0, 5),
    [activeHabits]
  );

  const streakBadgesData = useMemo(
    () => activeHabits
      .sort((a, b) => b.currentStreak - a.currentStreak)
      .slice(0, 5)
      .map(h => ({
        habitTitle: h.title,
        current: h.currentStreak,
        best: h.longestStreak,
      })),
    [activeHabits]
  );

  if (isLoading) {
    return (
      <ProtectedRoute>
        <DashboardLayout>
          <div className="flex items-center justify-center h-96">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            >
              <Zap className="w-12 h-12 text-blue-600" />
            </motion.div>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <motion.div
          className="space-y-8 pb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Header Banner */}
            <motion.div
              className="bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-600 rounded-2xl p-8 md:p-12 shadow-xl"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-2 text-white drop-shadow-lg">
                    📊 Analíticas de Hábitos
                  </h1>
                  <p className="text-lg text-blue-50 drop-shadow-md">
                    Visualiza tu progreso y tendencias en detalle
                  </p>
                </div>

                {/* Time Range Selector */}
                <div className="hidden md:flex gap-2">
                  {(['week', 'month', 'year'] as const).map(range => (
                    <motion.button
                      key={range}
                      onClick={() => setTimeRange(range)}
                      className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                        timeRange === range
                          ? 'bg-white text-blue-600 shadow-lg'
                          : 'bg-white/20 text-white hover:bg-white/30'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {range === 'week' ? 'Semana' : range === 'month' ? 'Mes' : 'Año'}
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* KPI Cards */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              initial="hidden"
              animate="visible"
              variants={ANIMATION.staggerContainer}
            >
              <motion.div variants={ANIMATION.staggerItem}>
                <StatsCard
                  value={analyticsStats.totalHabits}
                  label="Hábitos Activos"
                  icon={Target}
                  color="blue"
                  description="Hábitos que sigues activamente"
                />
              </motion.div>

              <motion.div variants={ANIMATION.staggerItem}>
                <StatsCard
                  value={analyticsStats.averageCompletion}
                  label="Completitud Promedio"
                  icon={BarChart3}
                  color="green"
                  description="Promedio de todos tus hábitos"
                  changePercent={12}
                />
              </motion.div>

              <motion.div variants={ANIMATION.staggerItem}>
                <StatsCard
                  value={analyticsStats.habitsCompletedToday}
                  label="Completados Hoy"
                  icon={Calendar}
                  color="amber"
                  description={`de ${analyticsStats.totalHabits} hábitos`}
                />
              </motion.div>

              <motion.div variants={ANIMATION.staggerItem}>
                <StatsCard
                  value={analyticsStats.topStreak}
                  label="Racha Máxima"
                  icon={Flame}
                  color="red"
                  description="Días consecutivos"
                  changePercent={25}
                />
              </motion.div>
            </motion.div>

            {/* Tendencias y Progreso */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Tendencia General */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="p-6 h-full">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Tendencia General
                  </h3>
                  <TrendIndicator
                    trend={analyticsStats.averageCompletion > 70 ? 'improving' : analyticsStats.averageCompletion > 50 ? 'stable' : 'declining'}
                    percentChange={analyticsStats.averageCompletion > 70 ? 15 : analyticsStats.averageCompletion > 50 ? 0 : -10}
                    label="vs mes anterior"
                  />

                  <div className="mt-6 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Mejorando</span>
                      <span className="font-semibold text-green-600">{analyticsStats.improvingHabits} hábitos</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Necesitan atención</span>
                      <span className="font-semibold text-red-600">{analyticsStats.declineHabits} hábitos</span>
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* Progreso Circular */}
              <motion.div
                className="flex items-center justify-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="p-6 w-full">
                  <CompletionPercentage
                    percentage={analyticsStats.averageCompletion}
                    size={200}
                    label="Completitud Total"
                    color="#10b981"
                  />
                </Card>
              </motion.div>

              {/* Racha Top */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Card className="p-6 h-full">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    🏆 Mejor Hábito
                  </h3>
                  {analyticsStats.bestHabit && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="text-4xl">{analyticsStats.bestHabit.emoji}</span>
                        <div>
                          <h4 className="font-bold text-gray-900 dark:text-white">
                            {analyticsStats.bestHabit.title}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {Math.round(analyticsStats.bestHabit.completionRate)}% completitud
                          </p>
                        </div>
                      </div>
                      <StreakBadge
                        streak={analyticsStats.bestHabit.currentStreak}
                        bestStreak={analyticsStats.bestHabit.longestStreak}
                        size="lg"
                      />
                    </div>
                  )}
                </Card>
              </motion.div>
            </div>

            {/* Gráficos principales */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Calendario de contribuciones */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Card className="p-6">
                  <ContributionGraph
                    data={contributionData}
                    title="Actividad Anual"
                    showLegend
                  />
                </Card>
              </motion.div>

              {/* Comparación de hábitos */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Card className="p-6">
                  <HabitComparisonChart
                    habits={activeHabits}
                    topN={3}
                    initialChartType="area"
                  />
                </Card>
              </motion.div>
            </div>

            {/* Gráfico de progreso detallado */}
            {selectedHabit && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <Card className="p-6">
                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      Progreso Detallado
                    </h3>

                    {/* Selector de hábito */}
                    <div className="flex gap-2 mt-4 flex-wrap">
                      {activeHabits.map(habit => (
                        <motion.button
                          key={habit.id}
                          onClick={() => setSelectedHabitId(habit.id)}
                          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                            selectedHabit.id === habit.id
                              ? 'bg-blue-600 text-white shadow-lg'
                              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                          }`}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {habit.emoji} {habit.title}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <HabitProgressChart
                    habit={selectedHabit}
                    logs={[]} // Los logs deberían venir del hook
                    initialView="monthly"
                  />
                </Card>
              </motion.div>
            )}

            {/* Rachas y Logros */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Rachas */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <Card className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
                    🔥 Tus Mejores Rachas
                  </h3>
                  <StreaksBadges streaks={streakBadgesData} maxItems={5} />
                </Card>
              </motion.div>

              {/* Logros */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
              >
                <Card className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
                    🏅 Logros Desbloqueados
                  </h3>
                  <AchievementGrid
                    achievements={[
                      {
                        title: 'Primer Paso',
                        icon: '🎯',
                        unlocked: true,
                        rarity: 'common',
                      },
                      {
                        title: '7 Días Consecutivos',
                        icon: '🔥',
                        unlocked: analyticsStats.topStreak >= 7,
                        rarity: 'rare',
                      },
                      {
                        title: 'Un Mes Completo',
                        icon: '🌟',
                        unlocked: analyticsStats.topStreak >= 30,
                        rarity: 'epic',
                      },
                      {
                        title: '10 Hábitos',
                        icon: '📚',
                        unlocked: analyticsStats.totalHabits >= 10,
                        rarity: 'rare',
                      },
                    ]}
                  />
                </Card>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
