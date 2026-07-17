/**
 * @file components/tasks/CalendarView.tsx
 * @description Vista Calendario para gestión de tareas por mes
 */

'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { CalendarDayCell } from './CalendarDayCell';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Task } from '@/types';

interface CalendarViewProps {
  tasks: Task[];
  onUpdateTask: (taskId: string, updates: Partial<Task>) => Promise<void>;
  onDeleteTask: (taskId: string) => Promise<void>;
  onEditTask: (task: Task) => void;
  onCreateTask?: (date: Date) => void;
  isLoading?: boolean;
}

const DAYS_OF_WEEK = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

const PRIORITY_COLORS = {
  critical: 'from-red-500/20 to-red-600/20 border-red-500/40',
  high: 'from-orange-500/20 to-orange-600/20 border-orange-500/40',
  medium: 'from-yellow-500/20 to-yellow-600/20 border-yellow-500/40',
  low: 'from-green-500/20 to-green-600/20 border-green-500/40',
  someday: 'from-gray-500/20 to-gray-600/20 border-gray-500/40',
};

interface Day {
  date: Date;
  isCurrentMonth: boolean;
  dayOfMonth: number;
  tasks: Task[];
}

export function CalendarView({
  tasks,
  onUpdateTask,
  onDeleteTask,
  onEditTask,
  onCreateTask,
  isLoading = false,
}: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // Primer día del mes
    const firstDayOfMonth = new Date(year, month, 1);
    // Último día del mes
    const lastDayOfMonth = new Date(year, month + 1, 0);

    // Encontrar el lunes de la semana que contiene el primer día del mes
    const firstDayOfWeek = new Date(firstDayOfMonth);
    firstDayOfWeek.setDate(firstDayOfMonth.getDate() - firstDayOfMonth.getDay() + 1);

    const days: Day[] = [];

    // Generar 6 semanas (máximo de semanas en un mes + bordes)
    for (let i = 0; i < 42; i++) {
      const date = new Date(firstDayOfWeek);
      date.setDate(firstDayOfWeek.getDate() + i);

      const isCurrentMonth = date.getMonth() === month;
      const dayOfMonth = date.getDate();

      // Encontrar tareas para este día
      const dayTasks = tasks.filter((task) => {
        if (!task.due_date) return false;
        const taskDate = new Date(task.due_date);
        return (
          taskDate.getDate() === date.getDate() &&
          taskDate.getMonth() === date.getMonth() &&
          taskDate.getFullYear() === date.getFullYear()
        );
      });

      days.push({
        date,
        isCurrentMonth,
        dayOfMonth,
        tasks: dayTasks.sort((a, b) => {
          const priorityOrder = {
            critical: 0,
            high: 1,
            medium: 2,
            low: 3,
            someday: 4,
          };
          return priorityOrder[a.priority] - priorityOrder[b.priority];
        }),
      });
    }

    return days;
  }, [currentDate, tasks]);

  const handlePrevMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const monthName = currentDate.toLocaleString('es-ES', {
    month: 'long',
    year: 'numeric',
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-muted-foreground">Cargando calendario...</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header con navegación */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between bg-gradient-to-r from-slate-700/30 to-slate-600/20 border border-border/40 rounded-xl p-4"
      >
        <button
          onClick={handlePrevMonth}
          className="p-2 hover:bg-slate-600/30 rounded-lg transition-colors"
          title="Mes anterior"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="text-center flex-1">
          <h2 className="text-2xl font-bold text-foreground capitalize">
            {monthName}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleToday}
            className="px-4 py-1 text-sm bg-blue-500/30 hover:bg-blue-500/40 border border-blue-500/40 text-blue-300 rounded-lg transition-colors"
          >
            Hoy
          </button>
          <button
            onClick={handleNextMonth}
            className="p-2 hover:bg-slate-600/30 rounded-lg transition-colors"
            title="Próximo mes"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </motion.div>

      {/* Encabezados de días de la semana */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS_OF_WEEK.map((day) => (
          <div
            key={day}
            className="text-center text-sm font-semibold text-muted-foreground py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Grid de calendario */}
      <div className="grid grid-cols-7 gap-1 bg-slate-800/20 p-1 rounded-xl border border-border/20">
        {calendarDays.map((day, index) => (
          <CalendarDayCell
            key={`${day.date.toISOString()}`}
            day={day}
            onUpdateTask={onUpdateTask}
            onDeleteTask={onDeleteTask}
            onEditTask={onEditTask}
            onCreateTask={onCreateTask}
            isCurrentMonth={day.isCurrentMonth}
            isToday={
              day.date.toDateString() === new Date().toDateString()
            }
          />
        ))}
      </div>

      {/* Leyenda de colores */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 md:grid-cols-5 gap-3 text-xs"
      >
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-red-500/60" />
          <span className="text-muted-foreground">Crítica</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-orange-500/60" />
          <span className="text-muted-foreground">Alta</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-yellow-500/60" />
          <span className="text-muted-foreground">Media</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-green-500/60" />
          <span className="text-muted-foreground">Baja</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-gray-500/60" />
          <span className="text-muted-foreground">Someday</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
