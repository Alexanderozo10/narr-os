'use client';

import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { TaskStatus, TaskPriority, TaskType } from '@/types';

interface TaskFiltersProps {
  activeFilters: {
    status?: TaskStatus[];
    priority?: TaskPriority[];
    type?: TaskType[];
  };
  onFilterChange: (filters: any) => void;
}

const statusOptions: { value: TaskStatus; label: string; color: string }[] = [
  { value: 'pending', label: 'Pendiente', color: 'from-blue-500 to-cyan-500' },
  { value: 'in_progress', label: 'En Progreso', color: 'from-yellow-500 to-orange-500' },
  { value: 'completed', label: 'Completada', color: 'from-green-500 to-emerald-500' },
  { value: 'blocked', label: 'Bloqueada', color: 'from-red-500 to-rose-500' },
];

const priorityOptions: { value: TaskPriority; label: string; emoji: string }[] = [
  { value: 'critical', label: 'Crítica', emoji: '🔴' },
  { value: 'high', label: 'Alta', emoji: '🟠' },
  { value: 'medium', label: 'Media', emoji: '🟡' },
  { value: 'low', label: 'Baja', emoji: '🟢' },
];

export function TaskFilters({ activeFilters, onFilterChange }: TaskFiltersProps) {
  const toggleFilter = (type: 'status' | 'priority', value: any) => {
    const current = activeFilters[type] || [];
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];

    onFilterChange({
      ...activeFilters,
      [type]: updated.length > 0 ? updated : undefined,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4 p-4 bg-slate-800/30 border border-border/40 rounded-xl"
    >
      {/* Status Filter */}
      <div>
        <h4 className="text-sm font-semibold text-foreground mb-2">Estado</h4>
        <div className="flex flex-wrap gap-2">
          {statusOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => toggleFilter('status', option.value)}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                activeFilters.status?.includes(option.value)
                  ? `bg-gradient-to-r ${option.color} text-white`
                  : 'bg-slate-700/50 text-muted-foreground hover:bg-slate-700/70'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Priority Filter */}
      <div>
        <h4 className="text-sm font-semibold text-foreground mb-2">Prioridad</h4>
        <div className="flex flex-wrap gap-2">
          {priorityOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => toggleFilter('priority', option.value)}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                activeFilters.priority?.includes(option.value)
                  ? 'bg-blue-500/30 text-blue-300 border border-blue-500/50'
                  : 'bg-slate-700/50 text-muted-foreground hover:bg-slate-700/70'
              }`}
            >
              {option.emoji} {option.label}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
