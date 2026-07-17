'use client';

import { motion } from 'framer-motion';
import { Check, Trash2, Clock, Zap, AlertCircle } from 'lucide-react';
import type { Task } from '@/types';

interface TaskCardProps {
  task: Task;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
}

const priorityColors = {
  critical: 'from-red-500 to-rose-500',
  high: 'from-orange-500 to-red-400',
  medium: 'from-yellow-500 to-orange-400',
  low: 'from-green-500 to-emerald-400',
  someday: 'from-slate-500 to-slate-400',
};

const statusIcons = {
  pending: Clock,
  in_progress: Zap,
  completed: Check,
  overdue: AlertCircle,
};

export function TaskCard({ task, onComplete, onDelete, onEdit }: TaskCardProps) {
  const isCompleted = task.status === 'completed';
  const isOverdue = task.due_date && new Date(task.due_date) < new Date() && !isCompleted;
  const priorityColor = priorityColors[task.priority as keyof typeof priorityColors] || priorityColors.medium;
  
  const daysUntilDue = task.due_date ? Math.ceil((new Date(task.due_date).getTime() - Date.now()) / (1000 * 60 * 60 * 24)) : null;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -4 }}
      onClick={() => onEdit(task)}
      className={`group relative p-4 rounded-xl border-2 transition-all cursor-pointer ${
        isCompleted
          ? 'bg-slate-800/20 border-slate-600/30'
          : 'bg-gradient-to-br from-slate-800/40 to-slate-700/40 border-slate-600/50 hover:border-slate-500/50'
      }`}
    >
      {/* Priority Badge */}
      <div className={`absolute top-3 right-3 w-2 h-2 rounded-full bg-gradient-to-r ${priorityColor}`} />

      {/* Checkbox */}
      <div className="flex items-start gap-4">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onComplete(task.id);
          }}
          className={`mt-1 p-2 rounded-lg transition-all flex-shrink-0 ${
            isCompleted
              ? 'bg-green-500/20'
              : 'bg-slate-700/30 hover:bg-slate-700/50'
          }`}
        >
          <Check className={`w-4 h-4 ${isCompleted ? 'text-green-400' : 'text-muted-foreground'}`} />
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className={`font-medium truncate ${isCompleted ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
            {task.title}
          </h3>
          
          {task.description && (
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{task.description}</p>
          )}

          {/* Meta Info */}
          <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
            {task.due_date && (
              <div className={`flex items-center gap-1 ${isOverdue ? 'text-red-400' : ''}`}>
                <Clock className="w-3 h-3" />
                <span>{daysUntilDue === 0 ? 'Hoy' : `${daysUntilDue}d`}</span>
              </div>
            )}
            
            {task.estimatedTimeMinutes && (
              <div className="flex items-center gap-1">
                <Zap className="w-3 h-3" />
                <span>{task.estimatedTimeMinutes}m</span>
              </div>
            )}

            {task.timeSpentMinutes > 0 && (
              <div className="flex items-center gap-1 text-blue-400">
                <Clock className="w-3 h-3" />
                <span>{task.timeSpentMinutes}m spent</span>
              </div>
            )}
          </div>
        </div>

        {/* Delete Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(task.id);
          }}
          className="p-2 opacity-0 group-hover:opacity-100 hover:bg-red-500/20 rounded-lg transition-all flex-shrink-0"
        >
          <Trash2 className="w-4 h-4 text-red-400" />
        </button>
      </div>
    </motion.div>
  );
}
