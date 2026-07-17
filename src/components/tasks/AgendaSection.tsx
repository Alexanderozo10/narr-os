/**
 * @file components/tasks/AgendaSection.tsx
 * @description Sección individual en la vista Agenda
 */

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { AgendaItem } from './AgendaItem';
import type { Task } from '@/types';

interface GroupConfig {
  key: string;
  label: string;
  icon: string;
  color: string;
  bgGradient: string;
  borderColor: string;
}

interface AgendaSectionProps {
  group: GroupConfig;
  tasks: Task[];
  onUpdateTask: (taskId: string, updates: Partial<Task>) => Promise<void>;
  onDeleteTask: (taskId: string) => Promise<void>;
  onEditTask: (task: Task) => void;
}

export function AgendaSection({
  group,
  tasks,
  onUpdateTask,
  onDeleteTask,
  onEditTask,
}: AgendaSectionProps) {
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

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
    exit: { opacity: 0, x: -10 },
  };

  return (
    <div className="space-y-3">
      {/* Header */}
      <div
        className={`bg-gradient-to-r ${group.bgGradient} border-l-4 ${group.borderColor} px-6 py-3 rounded-lg`}
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{group.icon}</span>
          <div>
            <h3 className="font-bold text-foreground">{group.label}</h3>
            <p className="text-xs text-muted-foreground">{tasks.length} tarea(s)</p>
          </div>
        </div>
      </div>

      {/* Items Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-2 pl-4"
      >
        <AnimatePresence mode="popLayout">
          {tasks.map((task) => (
            <motion.div key={task.id} variants={itemVariants}>
              <AgendaItem
                task={task}
                onUpdateTask={onUpdateTask}
                onDeleteTask={onDeleteTask}
                onEditTask={onEditTask}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
