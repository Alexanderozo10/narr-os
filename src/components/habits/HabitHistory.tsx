/**
 * @file HabitHistory.tsx
 * @description Historial y detalles expandidos de un hábito
 */

'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Flame, Target, TrendingUp } from 'lucide-react';
import { Habit } from '@/types/habit';
import { Card } from '@/components/ui/Card';

export interface HabitHistoryProps {
  habit: Habit;
  onClose: () => void;
  onUpdate: (habitId: string, updates: Partial<Habit>) => void;
}

export function HabitHistory({
  habit,
  onClose,
  onUpdate,
}: HabitHistoryProps) {
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  const [daysInMonth, setDaysInMonth] = useState<(Date | null)[]>([]);

  // Generar días del mes
  useEffect(() => {
    const year = selectedMonth.getFullYear();
    const month = selectedMonth.getMonth();

    // Primer día del mes
    const firstDay = new Date(year, month, 1);
    // Último día del mes
    const lastDay = new Date(year, month + 1, 0);

    // Día de la semana del primer día (0 = domingo)
    const startingDayOfWeek = firstDay.getDay();

    // Array de días
    const days: (Date | null)[] = [];

    // Agregar espacios en blanco para días antes del mes
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Agregar todos los días del mes
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i));
    }

    setDaysInMonth(days);
  }, [selectedMonth]);

  const monthName = selectedMonth.toLocaleString('es-ES', {
    month: 'long',
    year: 'numeric',
  });

  const previousMonth = () => {
    setSelectedMonth(
      new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() - 1)
    );
  };

  const nextMonth = () => {
    setSelectedMonth(
      new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1)
    );
  };

  const getDayColor = (day: Date | null) => {
    if (!day) return 'bg-gray-100 dark:bg-gray-800';

    // Simulación: hoy está completado
    const today = new Date();
    if (
      day.getDate() === today.getDate() &&
      day.getMonth() === today.getMonth() &&
      day.getFullYear() === today.getFullYear()
    ) {
      return 'bg-green-500 text-white font-bold';
    }

    // Días anteriores: alternancia simple para demo
    if (day.getDate() % 2 === 0) {
      return 'bg-green-200 dark:bg-green-900 text-green-900 dark:text-green-100';
    }

    return 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
    >
      <Card className="p-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <span className="text-4xl">{habit.emoji}</span>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {habit.title}
              </h2>
              {habit.description && (
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {habit.description}
                </p>
              )}
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </motion.button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-orange-100 to-red-100 dark:from-orange-900 dark:to-red-900 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Flame className="w-5 h-5 text-red-600 dark:text-red-400" />
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Racha Actual
              </span>
            </div>
            <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">
              {habit.currentStreak}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              días consecutivos
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-900 dark:to-cyan-900 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Mejor Racha
              </span>
            </div>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
              {habit.longestStreak}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              días en total
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900 dark:to-emerald-900 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Completitud
              </span>
            </div>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">
              {Math.round(habit.completionRate)}%
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              de todas las veces
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Total
              </span>
            </div>
            <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
              {habit.totalCompleted}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              veces completado
            </p>
          </div>
        </div>

        {/* Calendario */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white capitalize">
              {monthName}
            </h3>
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={previousMonth}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={nextMonth}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          {/* Días de la semana */}
          <div className="grid grid-cols-7 gap-2 mb-4">
            {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map((day) => (
              <div
                key={day}
                className="text-center text-xs font-bold text-gray-600 dark:text-gray-400 py-2"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Días del mes */}
          <div className="grid grid-cols-7 gap-2">
            {daysInMonth.map((day, index) => (
              <motion.div
                key={index}
                whileHover={day ? { scale: 1.1 } : {}}
                className={`aspect-square flex items-center justify-center rounded-lg text-sm font-semibold transition-all cursor-pointer ${getDayColor(
                  day
                )}`}
              >
                {day && day.getDate()}
              </motion.div>
            ))}
          </div>

          <div className="flex items-center gap-4 mt-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-green-500" />
              <span className="text-gray-700 dark:text-gray-300">Completado</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-green-200 dark:bg-green-900" />
              <span className="text-gray-700 dark:text-gray-300">Intentado</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-gray-200 dark:bg-gray-700" />
              <span className="text-gray-700 dark:text-gray-300">No registrado</span>
            </div>
          </div>
        </div>

        {/* Botón Cerrar */}
        <div className="flex justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="px-6 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-semibold hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            Cerrar Detalles
          </motion.button>
        </div>
      </Card>
    </motion.div>
  );
}
