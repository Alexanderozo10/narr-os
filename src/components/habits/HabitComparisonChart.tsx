/**
 * @file HabitComparisonChart.tsx
 * @description Gráfico comparativo de múltiples hábitos
 *
 * Muestra la comparación visual de múltiples hábitos usando gráficos de área y radar.
 * Ideal para analizar el desempeño relativo de varios hábitos.
 */

'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import { Habit } from '@/types/habit';
import { Card } from '@/components/ui/Card';

export interface HabitComparisonChartProps {
  /** Lista de hábitos a comparar */
  habits: Habit[];
  /** Mostrar solo los top N hábitos */
  topN?: number;
  /** Tipo de gráfico inicial */
  initialChartType?: 'area' | 'radar' | 'bar';
}

/**
 * Generar datos de comparación
 */
function generateComparisonData(habits: Habit[], topN?: number) {
  let selected = habits;

  if (topN) {
    selected = habits
      .sort((a, b) => b.completionRate - a.completionRate)
      .slice(0, topN);
  }

  return selected.map(h => ({
    name: h.title,
    completionRate: Math.round(h.completionRate),
    streak: h.currentStreak,
    xpReward: h.xpReward,
    emoji: h.emoji || '🎯',
  }));
}

/**
 * Generar datos de radar
 */
function generateRadarData(habits: Habit[], topN?: number) {
  let selected = habits;

  if (topN) {
    selected = habits
      .sort((a, b) => b.completionRate - a.completionRate)
      .slice(0, topN);
  }

  const metrics = ['Completitud', 'Racha', 'Recompensa'];
  const data: Array<{
    metric: string;
    [key: string]: string | number;
  }> = [];

  selected.forEach(habit => {
    metrics.forEach(metric => {
      const existing = data.find(d => d.metric === metric);
      let value = 0;

      if (metric === 'Completitud') {
        value = Math.round(habit.completionRate);
      } else if (metric === 'Racha') {
        value = habit.currentStreak;
      } else if (metric === 'Recompensa') {
        value = Math.round(habit.xpReward / 10);
      }

      if (existing) {
        existing[habit.title] = value;
      } else {
        data.push({
          metric,
          [habit.title]: value,
        });
      }
    });
  });

  return data;
}

const COLORS = [
  '#ef4444',
  '#f97316',
  '#eab308',
  '#22c55e',
  '#06b6d4',
  '#3b82f6',
  '#8b5cf6',
  '#ec4899',
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900 dark:bg-gray-800 border border-gray-700 rounded-lg p-3 shadow-lg">
        <p className="text-white font-semibold">{payload[0].payload.name}</p>
        {payload.map((entry: any, idx: number) => (
          <p key={idx} style={{ color: entry.color }} className="text-sm">
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

/**
 * HabitComparisonChart - Comparación visual de hábitos
 *
 * @example
 * <HabitComparisonChart
 *   habits={habits}
 *   topN={5}
 *   initialChartType="area"
 * />
 */
export function HabitComparisonChart({
  habits,
  topN = 5,
  initialChartType = 'area',
}: HabitComparisonChartProps) {
  const [chartType, setChartType] = useState<'area' | 'radar' | 'bar'>(initialChartType);

  const comparisonData = useMemo(
    () => generateComparisonData(habits, topN),
    [habits, topN]
  );

  const radarData = useMemo(
    () => generateRadarData(habits, topN),
    [habits, topN]
  );

  const topHabits = useMemo(
    () =>
      habits
        .sort((a, b) => b.completionRate - a.completionRate)
        .slice(0, 3),
    [habits]
  );

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            Comparación de Hábitos
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Análisis comparativo de tus mejores hábitos
          </p>
        </div>

        <div className="flex gap-2">
          {(['area', 'radar', 'bar'] as const).map(type => (
            <motion.button
              key={type}
              onClick={() => setChartType(type)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all text-sm ${
                chartType === type
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {type === 'area' ? 'Área' : type === 'radar' ? 'Radar' : 'Barras'}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Top 3 Hábitos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {topHabits.map((habit, idx) => (
          <motion.div
            key={habit.id}
            className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-lg p-4 border border-gray-200 dark:border-gray-700"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <div className="flex items-start gap-3">
              <span className="text-3xl">{habit.emoji || '🎯'}</span>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 dark:text-white line-clamp-2">
                  {habit.title}
                </h4>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-2xl font-bold text-green-600">
                    {Math.round(habit.completionRate)}%
                  </span>
                  <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">
                    Completitud
                  </span>
                </div>
                <div className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                  <span>🔥 {habit.currentStreak} días</span>
                </div>
              </div>
              {idx === 0 && (
                <span className="text-xl">🏆</span>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Gráfico */}
      <Card className="p-6 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
        {chartType === 'area' && (
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={comparisonData}>
              <defs>
                {comparisonData.map((_, idx) => (
                  <linearGradient key={idx} id={`color${idx}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS[idx % COLORS.length]} stopOpacity={0.8} />
                    <stop offset="95%" stopColor={COLORS[idx % COLORS.length]} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.5} />
              <XAxis
                dataKey="name"
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
              />
              <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Area
                type="monotone"
                dataKey="completionRate"
                stroke={COLORS[0]}
                fill={`url(#color0)`}
                name="Completitud %"
              />
              <Area
                type="monotone"
                dataKey="streak"
                stroke={COLORS[1]}
                fill={`url(#color1)`}
                name="Racha (días)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {chartType === 'radar' && (
          <ResponsiveContainer width="100%" height={350}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="metric" stroke="#6b7280" />
              <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#6b7280" />
              <Radar
                name={comparisonData[0]?.name || 'Hábito 1'}
                dataKey={comparisonData[0]?.name || 'Hábito 1'}
                stroke={COLORS[0]}
                fill={COLORS[0]}
                fillOpacity={0.6}
              />
              {comparisonData[1] && (
                <Radar
                  name={comparisonData[1]?.name || 'Hábito 2'}
                  dataKey={comparisonData[1]?.name || 'Hábito 2'}
                  stroke={COLORS[1]}
                  fill={COLORS[1]}
                  fillOpacity={0.4}
                />
              )}
              {comparisonData[2] && (
                <Radar
                  name={comparisonData[2]?.name || 'Hábito 3'}
                  dataKey={comparisonData[2]?.name || 'Hábito 3'}
                  stroke={COLORS[2]}
                  fill={COLORS[2]}
                  fillOpacity={0.2}
                />
              )}
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
            </RadarChart>
          </ResponsiveContainer>
        )}

        {chartType === 'bar' && (
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={comparisonData}>
              <defs>
                {comparisonData.map((_, idx) => (
                  <linearGradient key={idx} id={`gradient${idx}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS[idx % COLORS.length]} stopOpacity={0.8} />
                    <stop offset="95%" stopColor={COLORS[idx % COLORS.length]} stopOpacity={0.6} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.5} />
              <XAxis dataKey="name" stroke="#6b7280" style={{ fontSize: '12px' }} />
              <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Bar dataKey="completionRate" fill="url(#gradient0)" name="Completitud %" radius={[8, 8, 0, 0]} />
              <Bar dataKey="streak" fill="url(#gradient1)" name="Racha (días)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </Card>
    </motion.div>
  );
}
