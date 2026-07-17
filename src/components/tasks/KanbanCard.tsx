/**
 * @file components/tasks/KanbanCard.tsx
 * @description Tarjeta de tarea en la vista Kanban
 */

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Edit2, CheckCircle, Star } from 'lucide-react';
import type { Task } from '@/types';

interface KanbanCardProps {
  task: Task;
  onUpdateTask: (taskId: string, updates: Partial<Task>) => Promise<void>;
  onDeleteTask: (taskId: string) => Promise<void>;
  onEditTask: (task: Task) => void;
}

// Priority colors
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

const PRIORITY_LABEL = {
  critical: 'Crítica',
  high: 'Alta',
  medium: 'Media',
  low: 'Baja',
  someday: 'Algún día',
};

// Category colors
const CATEGORY_COLORS = {
  work: 'bg-blue-500/20 text-blue-300',
  personal: 'bg-pink-500/20 text-pink-300',
  university: 'bg-purple-500/20 text-purple-300',
  finance: 'bg-green-500/20 text-green-300',
  health: 'bg-red-500/20 text-red-300',
  crm: 'bg-cyan-500/20 text-cyan-300',
  project: 'bg-indigo-500/20 text-indigo-300',
  other: 'bg-gray-500/20 text-gray-300',
};

const CATEGORY_EMOJI = {
  work: '💼',
  personal: '👤',
  university: '🎓',
  finance: '💰',
  health: '❤️',
  crm: '👥',
  project: '📁',
  other: '📌',
};

export function KanbanCard({
  task,
  onUpdateTask,
  onDeleteTask,
  onEditTask,
}: KanbanCardProps) {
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

  const truncateText = (text: string, maxLength: number) => {
    return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
  };

  return (
    <motion.div
      layout
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="group bg-gradient-to-br from-slate-700/40 to-slate-600/30 border border-border/60 hover:border-blue-500/40 rounded-lg p-4 cursor-pointer transition-all duration-200"
    >
      {/* Header con título y acciones rápidas */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex-1">
          {/* Título */}
          <h4 className="font-semibold text-sm text-foreground group-hover:text-blue-300 transition-colors line-clamp-2">
            {truncateText(task.title, 45)}
          </h4>
        </div>

        {/* Acciones rápidas */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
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
      </div>

      {/* Descripción corta */}
      {task.description && (
        <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
          {truncateText(task.description, 60)}
        </p>
      )}

      {/* Tags: Prioridad y Categoría */}
      <div className="flex flex-wrap gap-2 mb-3">
        {/* Prioridad */}
        <span
          className={`inline-flex items-center gap-1 px-2 py-1 rounded-md border text-xs font-medium ${
            PRIORITY_COLORS[task.priority]
          }`}
        >
          <span>{PRIORITY_EMOJI[task.priority]}</span>
          <span>{PRIORITY_LABEL[task.priority]}</span>
        </span>

        {/* Categoría */}
        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium ${CATEGORY_COLORS[task.category]}`}>
          <span>{CATEGORY_EMOJI[task.category]}</span>
        </span>
      </div>

      {/* Footer: Información adicional */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        {/* Fecha de vencimiento */}
        {task.due_date && (
          <span className="flex items-center gap-1">
            📅{' '}
            {new Date(task.due_date).toLocaleDateString('es-ES', {
              month: 'short',
              day: 'numeric',
            })}
          </span>
        )}

        {/* Checkbox de completado */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleComplete}
          className="p-1 hover:bg-green-500/20 rounded transition-colors"
          title={task.status === 'completed' ? 'Marcar como pendiente' : 'Marcar como completada'}
        >
          <CheckCircle
            size={16}
            className={
              task.status === 'completed' ? 'fill-green-400 text-green-400' : 'text-muted-foreground'
            }
          />
        </motion.button>
      </div>
    </motion.div>
  );
}
