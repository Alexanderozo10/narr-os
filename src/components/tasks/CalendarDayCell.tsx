/**
 * @file components/tasks/CalendarDayCell.tsx
 * @description Celda individual en la vista Calendario
 */

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Edit2, CheckCircle, Plus } from 'lucide-react';
import type { Task } from '@/types';

interface CalendarDayCellProps {
  day: {
    date: Date;
    isCurrentMonth: boolean;
    dayOfMonth: number;
    tasks: Task[];
  };
  onUpdateTask: (taskId: string, updates: Partial<Task>) => Promise<void>;
  onDeleteTask: (taskId: string) => Promise<void>;
  onEditTask: (task: Task) => void;
  onCreateTask?: (date: Date) => void;
  isCurrentMonth: boolean;
  isToday: boolean;
}

const PRIORITY_COLORS = {
  critical: 'bg-red-500/20 border-red-500/40',
  high: 'bg-orange-500/20 border-orange-500/40',
  medium: 'bg-yellow-500/20 border-yellow-500/40',
  low: 'bg-green-500/20 border-green-500/40',
  someday: 'bg-gray-500/20 border-gray-500/40',
};

const PRIORITY_INDICATOR = {
  critical: '🔴',
  high: '🟠',
  medium: '🟡',
  low: '🟢',
  someday: '⚪',
};

export function CalendarDayCell({
  day,
  onUpdateTask,
  onDeleteTask,
  onEditTask,
  onCreateTask,
  isCurrentMonth,
  isToday,
}: CalendarDayCellProps) {
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  const handleDelete = async (taskId: string) => {
    setIsDeleting(taskId);
    try {
      await onDeleteTask(taskId);
    } catch (err) {
      console.error('Error deleting task:', err);
      setIsDeleting(null);
    }
  };

  const handleComplete = async (task: Task) => {
    await onUpdateTask(task.id, {
      status: task.status === 'completed' ? 'pending' : 'completed',
    });
  };

  return (
    <motion.div
      layout
      className={`
        min-h-24 p-2 rounded-lg border transition-all duration-200
        ${
          isCurrentMonth
            ? 'bg-slate-800/40 border-border/40'
            : 'bg-slate-900/20 border-border/20'
        }
        ${isToday ? 'ring-2 ring-blue-500/60 shadow-lg shadow-blue-500/20' : ''}
      `}
    >
      {/* Número del día */}
      <div className="flex items-center justify-between mb-1">
        <span
          className={`text-xs font-bold ${
            isCurrentMonth
              ? isToday
                ? 'text-blue-300 bg-blue-500/30 px-2 py-1 rounded'
                : 'text-foreground'
              : 'text-muted-foreground'
          }`}
        >
          {day.dayOfMonth}
        </span>
        {isCurrentMonth && onCreateTask && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onCreateTask(day.date)}
            className="p-1 hover:bg-blue-500/20 rounded opacity-0 group-hover:opacity-100 transition-opacity"
            title="Crear tarea"
          >
            <Plus className="w-3 h-3 text-blue-400" />
          </motion.button>
        )}
      </div>

      {/* Lista de tareas */}
      <div className="space-y-1 overflow-y-auto max-h-16 group">
        {day.tasks.map((task) => (
          <motion.div
            key={task.id}
            layout
            whileHover={{ scale: 1.02 }}
            className={`
              flex items-start gap-1 p-1 rounded text-xs border
              ${PRIORITY_COLORS[task.priority]}
              cursor-pointer transition-all duration-150
              hover:shadow-md
            `}
          >
            {/* Checkbox */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleComplete(task)}
              className="flex-shrink-0 pt-0.5"
            >
              <CheckCircle
                size={14}
                className={
                  task.status === 'completed'
                    ? 'fill-green-400 text-green-400'
                    : 'text-muted-foreground'
                }
              />
            </motion.button>

            {/* Contenido */}
            <div className="flex-1 min-w-0">
              <p
                className={`
                  text-xs font-medium truncate
                  ${
                    task.status === 'completed'
                      ? 'line-through text-muted-foreground'
                      : 'text-foreground'
                  }
                `}
              >
                {task.title}
              </p>
            </div>

            {/* Acciones - solo visible en hover */}
            <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onEditTask(task)}
                className="p-0.5 hover:bg-blue-500/20 rounded"
                title="Editar"
              >
                <Edit2 size={12} className="text-muted-foreground" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleDelete(task.id)}
                disabled={isDeleting === task.id}
                className="p-0.5 hover:bg-red-500/20 rounded disabled:opacity-50"
                title="Eliminar"
              >
                <Trash2 size={12} className="text-muted-foreground" />
              </motion.button>
            </div>
          </motion.div>
        ))}

        {day.tasks.length === 0 && isCurrentMonth && (
          <p className="text-xs text-muted-foreground/50 py-2 text-center">
            —
          </p>
        )}
      </div>
    </motion.div>
  );
}
