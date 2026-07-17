/**
 * @file components/tasks/KanbanColumn.tsx
 * @description Columna individual en la vista Kanban
 */

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { KanbanCard } from './KanbanCard';
import type { Task, TaskStatus } from '@/types';

interface ColumnConfig {
  status: TaskStatus;
  label: string;
  icon: string;
  color: string;
  bgGradient: string;
  borderColor: string;
}

interface KanbanColumnProps {
  column: ColumnConfig;
  tasks: Task[];
  onUpdateTask: (taskId: string, updates: Partial<Task>) => Promise<void>;
  onDeleteTask: (taskId: string) => Promise<void>;
  onEditTask: (task: Task) => void;
}

export function KanbanColumn({
  column,
  tasks,
  onUpdateTask,
  onDeleteTask,
  onEditTask,
}: KanbanColumnProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
    exit: { opacity: 0, y: -10 },
  };

  return (
    <div className="w-80 flex flex-col bg-slate-800/30 backdrop-blur-sm border-2 border-border/40 rounded-2xl overflow-hidden">
      {/* Column Header */}
      <div
        className={`bg-gradient-to-r ${column.bgGradient} border-b-2 ${column.borderColor} px-6 py-4`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{column.icon}</span>
            <div>
              <h3 className="font-bold text-foreground">{column.label}</h3>
              <p className="text-xs text-muted-foreground">{tasks.length} tarea(s)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Cards Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex-1 overflow-y-auto p-4 space-y-3 min-h-96"
      >
        <AnimatePresence mode="popLayout">
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <motion.div key={task.id} variants={cardVariants}>
                <KanbanCard
                  task={task}
                  onUpdateTask={onUpdateTask}
                  onDeleteTask={onDeleteTask}
                  onEditTask={onEditTask}
                />
              </motion.div>
            ))
          ) : (
            <motion.div
              variants={cardVariants}
              className="flex items-center justify-center py-8 text-center"
            >
              <p className="text-xs text-muted-foreground">No hay tareas</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
