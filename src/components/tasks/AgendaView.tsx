/**
 * @file components/tasks/AgendaView.tsx
 * @description Vista Agenda para gestión de tareas por fecha
 */

'use client';

import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AgendaSection } from './AgendaSection';
import type { Task } from '@/types';

interface AgendaViewProps {
  tasks: Task[];
  onUpdateTask: (taskId: string, updates: Partial<Task>) => Promise<void>;
  onDeleteTask: (taskId: string) => Promise<void>;
  onEditTask: (task: Task) => void;
  isLoading?: boolean;
}

type DateCategory = 'overdue' | 'today' | 'tomorrow' | 'thisWeek' | 'later';

interface GroupedTasks {
  overdue: Task[];
  today: Task[];
  tomorrow: Task[];
  thisWeek: Task[];
  later: Task[];
}

const DATE_GROUPS: Array<{
  key: DateCategory;
  label: string;
  icon: string;
  color: string;
  bgGradient: string;
  borderColor: string;
}> = [
  {
    key: 'overdue',
    label: 'Vencidas',
    icon: '⚠️',
    color: 'text-red-400',
    bgGradient: 'from-red-500/15 to-pink-500/15',
    borderColor: 'border-red-400/40',
  },
  {
    key: 'today',
    label: 'Hoy',
    icon: '📅',
    color: 'text-blue-400',
    bgGradient: 'from-blue-500/15 to-cyan-500/15',
    borderColor: 'border-blue-400/40',
  },
  {
    key: 'tomorrow',
    label: 'Mañana',
    icon: '🌅',
    color: 'text-orange-400',
    bgGradient: 'from-orange-500/15 to-yellow-500/15',
    borderColor: 'border-orange-400/40',
  },
  {
    key: 'thisWeek',
    label: 'Esta Semana',
    icon: '📆',
    color: 'text-purple-400',
    bgGradient: 'from-purple-500/15 to-pink-500/15',
    borderColor: 'border-purple-400/40',
  },
  {
    key: 'later',
    label: 'Más Adelante',
    icon: '🚀',
    color: 'text-green-400',
    bgGradient: 'from-green-500/15 to-emerald-500/15',
    borderColor: 'border-green-400/40',
  },
];

export function AgendaView({
  tasks,
  onUpdateTask,
  onDeleteTask,
  onEditTask,
  isLoading = false,
}: AgendaViewProps) {
  // Agrupar tareas por fecha
  const groupedTasks = useMemo(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);

    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const endOfWeek = new Date(now);
    endOfWeek.setDate(endOfWeek.getDate() + (6 - now.getDay()));

    const grouped: GroupedTasks = {
      overdue: [],
      today: [],
      tomorrow: [],
      thisWeek: [],
      later: [],
    };

    tasks.forEach((task) => {
      // Si no tiene fecha de vencimiento, ir a "later"
      if (!task.due_date) {
        grouped.later.push(task);
        return;
      }

      const taskDate = new Date(task.due_date);
      taskDate.setHours(0, 0, 0, 0);

      if (task.status === 'completed') {
        // Las tareas completadas no se muestran en agenda
        return;
      }

      if (taskDate < now) {
        grouped.overdue.push(task);
      } else if (taskDate.getTime() === now.getTime()) {
        grouped.today.push(task);
      } else if (taskDate.getTime() === tomorrow.getTime()) {
        grouped.tomorrow.push(task);
      } else if (taskDate <= endOfWeek) {
        grouped.thisWeek.push(task);
      } else {
        grouped.later.push(task);
      }
    });

    // Ordenar por hora dentro de cada grupo
    Object.keys(grouped).forEach((key) => {
      grouped[key as DateCategory].sort((a, b) => {
        const timeA = a.startTime || '23:59';
        const timeB = b.startTime || '23:59';
        return timeA.localeCompare(timeB);
      });
    });

    return grouped;
  }, [tasks]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-muted-foreground">Cargando agenda...</p>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-4"
    >
      <AnimatePresence mode="wait">
        {DATE_GROUPS.map((group) => {
          const groupTasks = groupedTasks[group.key];
          // Solo mostrar grupos que tengan tareas
          if (groupTasks.length === 0) return null;

          return (
            <motion.div key={group.key} variants={sectionVariants}>
              <AgendaSection
                group={group}
                tasks={groupTasks}
                onUpdateTask={onUpdateTask}
                onDeleteTask={onDeleteTask}
                onEditTask={onEditTask}
              />
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* Empty State */}
      {Object.values(groupedTasks).every((arr) => arr.length === 0) && (
        <motion.div
          variants={sectionVariants}
          className="bg-gradient-to-br from-slate-700/20 to-slate-600/20 border-2 border-dashed border-border/40 rounded-2xl p-12 text-center"
        >
          <div className="text-5xl mb-4">✨</div>
          <h3 className="text-xl font-bold text-foreground mb-2">Sin tareas pendientes</h3>
          <p className="text-muted-foreground">¡Excelente! Has completado todo para hoy</p>
        </motion.div>
      )}
    </motion.div>
  );
}
