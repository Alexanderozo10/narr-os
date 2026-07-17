/**
 * @file HabitProgressChart.tsx
 * @description Gráfico de progreso de hábitos con opciones de vista
 *
 * Muestra el progreso del hábito mediante gráficos de línea y barras.
 * Soporta vistas semanal, mensual y anual.
 */

'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
} from 'recharts';
import { Habit, HabitLog } from '@/types/habit';
import { Card } from '@/components/ui/Card';

export interface HabitProgressChartProps {
  /** El hábito a mostrar */
  habit: Habit;
  /** Logs del hábito */
  logs: HabitLog[];
  /** Vista inicial */
  initialView?: 'weekly' | 'monthly' | 'yearly';
}

/**
 * Generar datos para la vista semanal
 */
function generateWeeklyData(logs: HabitLog[]) {
  const weekDays = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
  const today = new Date();
  const data: Array<{ name: string; completions: number; value?: number; date: Date }> = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dayIndex = date.getDay() === 0 ? 6 : date.getDay() - 1;
    const dayLog = logs.find(
      log =>
        new Date(log.date).toDateString() === date.toDateString()
    );

    data.push({
      name: weekDays[dayIndex],
      completions: dayLog?.completed ? 1 : 0,
      value: dayLog?.value || 0,
      date,
    });
  }

  return data;
}

/**
 * Generar datos para la vista mensual
 */
function generateMonthlyData(logs: HabitLog[]) {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const data: Array<{ name: string; completions: number; value?: number; date: Date }> = [];

  for (let i = 1; i <= daysInMonth; i++) {
    const date = new Date(year, month, i);
    const dayLog = logs.find(
      log =>
        new Date(log.date).toDateString() === date.toDateString()
    );

    data.push({
      name: i.toString(),
      completions: dayLog?.completed ? 1 : 0,
      value: dayLog?.value || 0,
      date,
    });
  }

  return data;
}

/**
 * Generar datos para la vista anual
 */
function generateYearlyData(logs: HabitLog[]) {
  const today = new Date();
  const year = today.getFullYear();
  const data: Array<{ name: string; completions: number; value?: number }> = [];

  for (let month = 0; month < 12; month++) {
    const monthName = new Date(year, month, 1).toLocaleString('es-ES', { month: 'short' });
    const monthLogs = logs.filter(log => new Date(log.date).getMonth() === month);
    const completions = monthLogs.filter(l => l.completed).length;
    const totalValue = monthLogs.reduce((sum, l) => sum + (l.value || 0), 0);

    data.push({
      name: monthName,
      completions,
      value: totalValue,
    });
  }

  return data;
}

/**
 * HabitProgressChart - Gráfico de progreso del hábito
 *
 * @example
 * <HabitProgressChart
 *   habit={habit}
 *   logs={habitLogs}
 *   initialView="monthly"
 * />
 */
export function HabitProgressChart({
  habit,
  logs,
  initialView = 'weekly',
}: HabitProgressChartProps) {
  const [view, setView] = useState<'weekly' | 'monthly' | 'yearly'>(initialView);

  const chartData = useMemo(() => {
    switch (view) {
      case 'weekly':
        return generateWeeklyData(logs);
      case 'monthly':
        return generateMonthlyData(logs);
      case 'yearly':
        return generateYearlyData(logs);
    }
  }, [logs, view]);

  const stats = useMemo(() => {
    const completedCount = chartData.filter(d => d.completions > 0).length;
    const totalValue = chartData.reduce((sum, d) => sum + (d.value || 0), 0);
    const avgValue = totalValue / (completedCount || 1);

    return {
      completed: completedCount,
      total: chartData.length,
      completionRate: Math.round((completedCount / chartData.length) * 100),
      totalValue: totalValue.toFixed(1),
      avgValue: avgValue.toFixed(1),
    };
  }, [chartData]);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-900 dark:bg-gray-800 border border-gray-700 rounded-lg p-3 shadow-lg">
          <p className="text-white font-semibold">{payload[0].payload.name}</p>
          {payload[0].payload.completions !== undefined && (
            <p className="text-green-400 text-sm">
              Completado: {payload[0].payload.completions ? 'Sí' : 'No'}
            </p>
          )}
          {payload[0].payload.value !== undefined && payload[0].payload.value > 0 && (
            <p className="text-blue-400 text-sm">
              Valor: {payload[0].payload.value}
              {habit.unit ? ` ${habit.unit}` : ''}
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header con tabs */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
          Progreso del Hábito
        </h3>

        <div className="flex gap-2">
          {(['weekly', 'monthly', 'yearly'] as const).map(v => (
            <motion.button
              key={v}
              onClick={() => setView(v)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all text-sm ${
                view === v
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {v === 'weekly' ? 'Semana' : v === 'monthly' ? 'Mes' : 'Año'}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Stats rápidas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Completados', value: stats.completed, color: 'text-green-600' },
          { label: 'Total', value: stats.total, color: 'text-blue-600' },
          { label: 'Tasa', value: `${stats.completionRate}%`, color: 'text-amber-600' },
          ...(habit.unit ? [{ label: 'Promedio', value: stats.avgValue, color: 'text-purple-600' }] : []),
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
          >
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Gráfico */}
      <Card className="p-6 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={chartData}>
            <defs>
              <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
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
            <Bar
              dataKey="completions"
              fill="url(#colorCompleted)"
              name="Completado"
              radius={[8, 8, 0, 0]}
            />
            {habit.unit && (
              <Line
                type="monotone"
                dataKey="value"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ fill: '#3b82f6', r: 4 }}
                activeDot={{ r: 6 }}
                name={`Valor (${habit.unit})`}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </Card>
    </motion.div>
  );
}
