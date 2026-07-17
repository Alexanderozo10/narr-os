/**
 * @file components/tasks/TableView.tsx
 * @description Vista Tabla para gestión de tareas tipo Excel/Spreadsheet
 */

'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown, Trash2, Edit2, Download } from 'lucide-react';
import type { Task } from '@/types';

interface TableViewProps {
  tasks: Task[];
  onUpdateTask: (taskId: string, updates: Partial<Task>) => Promise<void>;
  onDeleteTask: (taskId: string) => Promise<void>;
  onEditTask: (task: Task) => void;
  isLoading?: boolean;
}

type SortField = 'title' | 'priority' | 'status' | 'due_date' | 'createdAt';
type SortDirection = 'asc' | 'desc';

const PRIORITY_ORDER = {
  critical: 0,
  high: 1,
  medium: 2,
  low: 3,
  someday: 4,
};

const PRIORITY_EMOJI = {
  critical: '🔴',
  high: '🟠',
  medium: '🟡',
  low: '🟢',
  someday: '⚪',
};

const STATUS_LABELS = {
  pending: 'Pendiente',
  in_progress: 'En Progreso',
  waiting: 'Esperando',
  completed: 'Completada',
};

const STATUS_COLORS = {
  pending: 'text-yellow-400',
  in_progress: 'text-purple-400',
  waiting: 'text-blue-400',
  completed: 'text-green-400',
};

export function TableView({
  tasks,
  onUpdateTask,
  onDeleteTask,
  onEditTask,
  isLoading = false,
}: TableViewProps) {
  const [sortField, setSortField] = useState<SortField>('due_date');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [selectedTasks, setSelectedTasks] = useState<Set<string>>(new Set());

  const sortedTasks = useMemo(() => {
    const sorted = [...tasks].sort((a, b) => {
      let aVal: any = a[sortField];
      let bVal: any = b[sortField];

      if (sortField === 'priority') {
        aVal = PRIORITY_ORDER[a.priority];
        bVal = PRIORITY_ORDER[b.priority];
      }

      if (sortField === 'due_date' || sortField === 'createdAt') {
        aVal = aVal ? new Date(aVal).getTime() : Infinity;
        bVal = bVal ? new Date(bVal).getTime() : Infinity;
      }

      if (aVal === bVal) return 0;

      const comparison = aVal < bVal ? -1 : 1;
      return sortDirection === 'asc' ? comparison : -comparison;
    });

    return sorted;
  }, [tasks, sortField, sortDirection]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleSelectAll = () => {
    if (selectedTasks.size === tasks.length) {
      setSelectedTasks(new Set());
    } else {
      setSelectedTasks(new Set(tasks.map((t) => t.id)));
    }
  };

  const handleSelectTask = (taskId: string) => {
    const newSelected = new Set(selectedTasks);
    if (newSelected.has(taskId)) {
      newSelected.delete(taskId);
    } else {
      newSelected.add(taskId);
    }
    setSelectedTasks(newSelected);
  };

  const handleDeleteTask = async (taskId: string) => {
    if (confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
      try {
        await onDeleteTask(taskId);
        const newSelected = new Set(selectedTasks);
        newSelected.delete(taskId);
        setSelectedTasks(newSelected);
      } catch (err) {
        console.error('Error deleting task:', err);
      }
    }
  };

  const handleExportCSV = () => {
    const headers = ['Título', 'Estado', 'Prioridad', 'Categoría', 'Fecha Vencimiento', 'Creada'];
    const rows = sortedTasks.map((task) => [
      task.title,
      STATUS_LABELS[task.status],
      task.priority,
      task.category,
      task.due_date ? new Date(task.due_date).toLocaleDateString('es-ES') : '—',
      new Date(task.createdAt).toLocaleDateString('es-ES'),
    ]);

    const csv = [
      headers.join(','),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tareas-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <div className="w-4 h-4" />;
    return sortDirection === 'asc' ? (
      <ChevronUp className="w-4 h-4 text-blue-400" />
    ) : (
      <ChevronDown className="w-4 h-4 text-blue-400" />
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-muted-foreground">Cargando tabla...</p>
      </div>
    );
  }

  if (sortedTasks.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gradient-to-br from-slate-700/20 to-slate-600/20 border-2 border-dashed border-border/40 rounded-2xl p-12 text-center"
      >
        <div className="text-5xl mb-4">📊</div>
        <h3 className="text-xl font-bold text-foreground mb-2">Sin tareas</h3>
        <p className="text-muted-foreground">No hay tareas que mostrar en la tabla</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4"
    >
      {/* Controles */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between bg-slate-800/30 border border-border/40 rounded-lg p-4"
      >
        <div className="text-sm text-muted-foreground">
          {selectedTasks.size > 0 && (
            <span>{selectedTasks.size} seleccionada(s)</span>
          )}
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-4 py-2 bg-green-500/30 hover:bg-green-500/40 border border-green-500/40 text-green-300 rounded-lg transition-colors text-sm"
        >
          <Download className="w-4 h-4" />
          Exportar CSV
        </motion.button>
      </motion.div>

      {/* Tabla */}
      <div className="overflow-x-auto rounded-lg border border-border/40">
        <table className="w-full text-sm">
          {/* Header */}
          <thead>
            <tr className="bg-slate-800/50 border-b border-border/40">
              <th className="px-4 py-3 text-left">
                <input
                  type="checkbox"
                  checked={selectedTasks.size === tasks.length && tasks.length > 0}
                  onChange={handleSelectAll}
                  className="rounded border-border/40"
                />
              </th>
              <th
                className="px-4 py-3 text-left cursor-pointer hover:bg-slate-700/30 transition-colors"
                onClick={() => handleSort('title')}
              >
                <div className="flex items-center gap-2">
                  Título
                  <SortIcon field="title" />
                </div>
              </th>
              <th
                className="px-4 py-3 text-left cursor-pointer hover:bg-slate-700/30 transition-colors"
                onClick={() => handleSort('status')}
              >
                <div className="flex items-center gap-2">
                  Estado
                  <SortIcon field="status" />
                </div>
              </th>
              <th
                className="px-4 py-3 text-left cursor-pointer hover:bg-slate-700/30 transition-colors"
                onClick={() => handleSort('priority')}
              >
                <div className="flex items-center gap-2">
                  Prioridad
                  <SortIcon field="priority" />
                </div>
              </th>
              <th className="px-4 py-3 text-left">Categoría</th>
              <th
                className="px-4 py-3 text-left cursor-pointer hover:bg-slate-700/30 transition-colors"
                onClick={() => handleSort('due_date')}
              >
                <div className="flex items-center gap-2">
                  Vencimiento
                  <SortIcon field="due_date" />
                </div>
              </th>
              <th className="px-4 py-3 text-center">Acciones</th>
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            <AnimatePresence mode="popLayout">
              {sortedTasks.map((task, index) => (
                <motion.tr
                  key={task.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className={`
                    border-b border-border/20 hover:bg-slate-700/20 transition-colors
                    ${index % 2 === 0 ? 'bg-slate-800/10' : 'bg-slate-800/5'}
                  `}
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedTasks.has(task.id)}
                      onChange={() => handleSelectTask(task.id)}
                      className="rounded border-border/40"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`
                        font-medium
                        ${task.status === 'completed' ? 'line-through text-muted-foreground' : 'text-foreground'}
                      `}
                    >
                      {task.title}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={STATUS_COLORS[task.status]}>
                      {STATUS_LABELS[task.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1">
                      <span>{PRIORITY_EMOJI[task.priority]}</span>
                      <span className="capitalize text-xs">{task.priority}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground capitalize">
                    {task.category || '—'}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {task.due_date ? new Date(task.due_date).toLocaleDateString('es-ES') : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onEditTask(task)}
                        className="p-1 hover:bg-blue-500/20 rounded transition-colors"
                        title="Editar"
                      >
                        <Edit2 className="w-4 h-4 text-blue-400" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleDeleteTask(task.id)}
                        className="p-1 hover:bg-red-500/20 rounded transition-colors"
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4 text-red-400" />
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Footer de tabla */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center justify-between text-xs text-muted-foreground bg-slate-800/20 border border-border/20 rounded-lg px-4 py-3"
      >
        <span>Total: {sortedTasks.length} tarea(s)</span>
        <div className="flex gap-4">
          <span>
            Completadas: {sortedTasks.filter((t) => t.status === 'completed').length}
          </span>
          <span>
            Pendientes:{' '}
            {sortedTasks.filter(
              (t) => t.status === 'pending' || t.status === 'in_progress'
            ).length}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
