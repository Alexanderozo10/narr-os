/**
 * @file components/tasks/KanbanView.tsx
 * @description Vista Kanban para gestión de tareas con drag & drop
 */

'use client';

import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KanbanColumn } from './KanbanColumn';
import type { Task, TaskStatus } from '@/types';

interface KanbanViewProps {
  tasks: Task[];
  onUpdateTask: (taskId: string, updates: Partial<Task>) => Promise<void>;
  onDeleteTask: (taskId: string) => Promise<void>;
  onEditTask: (task: Task) => void;
  isLoading?: boolean;
}

const KANBAN_COLUMNS: Array<{
  status: TaskStatus;
  label: string;
  icon: string;
  color: string;
  bgGradient: string;
  borderColor: string;
}> = [
  {
    status: 'pending',
    label: 'Pendiente',
    icon: '📋',
    color: 'text-yellow-400',
    bgGradient: 'from-yellow-500/15 to-orange-500/15',
    borderColor: 'border-yellow-400/40',
  },
  {
    status: 'in_progress',
    label: 'En Progreso',
    icon: '⚙️',
    color: 'text-purple-400',
    bgGradient: 'from-purple-500/15 to-pink-500/15',
    borderColor: 'border-purple-400/40',
  },
  {
    status: 'waiting',
    label: 'Esperando',
    icon: '⏳',
    color: 'text-blue-400',
    bgGradient: 'from-blue-500/15 to-cyan-500/15',
    borderColor: 'border-blue-400/40',
  },
  {
    status: 'completed',
    label: 'Completada',
    icon: '✅',
    color: 'text-green-400',
    bgGradient: 'from-green-500/15 to-emerald-500/15',
    borderColor: 'border-green-400/40',
  },
];

export function KanbanView({
  tasks,
  onUpdateTask,
  onDeleteTask,
  onEditTask,
  isLoading = false,
}: KanbanViewProps) {
  // Agrupar tareas por estado
  const tasksByStatus = useMemo(() => {
    const grouped = {} as Record<TaskStatus, Task[]>;

    KANBAN_COLUMNS.forEach((col) => {
      grouped[col.status] = tasks.filter((task) => task.status === col.status);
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

  const columnVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-muted-foreground">Cargando tareas...</p>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full overflow-x-auto"
    >
      <div className="flex gap-6 min-w-min pb-6 pr-6">
        <AnimatePresence mode="wait">
          {KANBAN_COLUMNS.map((column) => (
            <motion.div key={column.status} variants={columnVariants}>
              <KanbanColumn
                column={column}
                tasks={tasksByStatus[column.status] || []}
                onUpdateTask={onUpdateTask}
                onDeleteTask={onDeleteTask}
                onEditTask={onEditTask}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
