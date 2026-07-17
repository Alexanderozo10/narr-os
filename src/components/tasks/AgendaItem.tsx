/**
 * @file components/tasks/AgendaItem.tsx
 * @description Ítem individual en la vista Agenda
 */

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Edit2, Clock, CheckCircle, Star } from 'lucide-react';
import type { Task } from '@/types';

interface AgendaItemProps {
  task: Task;
  onUpdateTask: (taskId: string, updates: Partial<Task>) => Promise<void>;
  onDeleteTask: (taskId: string) => Promise<void>;
  onEditTask: (task: Task) => void;
}

const PRIORITY_COLORS = {
  critical: 'bg-red-500/20 border-red-500/40 text-red-300',
  high: 'bg-orange-500/20 border-orange-500/40 text-orange-300',
  medium: 'bg-yellow-500/20 border-yellow-500/40 text-yellow-300',
  low: 'bg-green-500/20 border-green-500/40 text-green-300',
  someday: 'bg-gray-500/20 border-gray-500/40 text-gray-300',
};

const PRIORITY_EMOJI = {
  critical: '🔴',
  high: '🟠',
  medium: '🟡',
  low: '🟢',
  someday: '⚪',
};

export function AgendaItem({
  task,
  onUpdateTask,
  onDeleteTask,
  onEditTask,
}: AgendaItemProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onDeleteTask(task.id);
    } catch (err) {
      console.error('Error deleting task:', err);
      setIsDeleting(false);
    }
  };

  const handleComplete = async () => {
    await onUpdateTask(task.id, {
      status: task.status === 'completed' ? 'pending' : 'completed',
    });
  };

  const handleFavorite = async () => {
    await onUpdateTask(task.id, {
      isFavorite: !task.isFavorite,
    });
  };

  const timeRange =
    task.startTime && task.endTime
      ? `${task.startTime} - ${task.endTime}`
      : task.startTime
        ? `${task.startTime} - ?`
        : null;

  return (
    <motion.div
      layout
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.98 }}
      className="group bg-gradient-to-r from-slate-700/40 to-slate-600/30 border border-border/60 hover:border-blue-500/40 rounded-lg p-3 cursor-pointer transition-all duration-200 flex items-center gap-3"
    >
      {/* Checkbox */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleComplete}
        className="flex-shrink-0 p-1 hover:bg-green-500/20 rounded transition-colors"
      >
        <CheckCircle
          size={20}
          className={
            task.status === 'completed' ? 'fill-green-400 text-green-400' : 'text-muted-foreground'
          }
        />
      </motion.button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          {/* Título */}
          <h4 className="font-semibold text-sm text-foreground truncate group-hover:text-blue-300 transition-colors">
            {task.title}
          </h4>

          {/* Priority Badge */}
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium flex-shrink-0 border ${
              PRIORITY_COLORS[task.priority]
            }`}
          >
            <span>{PRIORITY_EMOJI[task.priority]}</span>
          </span>
        </div>

        {/* Time Range */}
        {timeRange && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
            <Clock size={12} />
            <span>{timeRange}</span>
          </div>
        )}

        {/* Descripción */}
        {task.description && (
          <p className="text-xs text-muted-foreground truncate">{task.description}</p>
        )}
      </div>

      {/* Acciones */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleFavorite()}
          className="p-1 hover:bg-yellow-500/20 rounded transition-colors"
          title={task.isFavorite ? 'Quitar favorito' : 'Añadir a favoritos'}
        >
          <Star
            size={14}
            className={task.isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}
          />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onEditTask(task)}
          className="p-1 hover:bg-blue-500/20 rounded transition-colors"
          title="Editar"
        >
          <Edit2 size={14} className="text-muted-foreground" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleDelete}
          disabled={isDeleting}
          className="p-1 hover:bg-red-500/20 rounded transition-colors disabled:opacity-50"
          title="Eliminar"
        >
          <Trash2 size={14} className="text-muted-foreground" />
        </motion.button>
      </div>
    </motion.div>
  );
}
