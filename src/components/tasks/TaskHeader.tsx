/**
 * @file TaskHeader.tsx
 * @description Header de la sección de tareas
 * Incluye selector de vistas, búsqueda, botón crear y estadísticas
 */

'use client';

import { memo, useState } from 'react';
import { motion } from 'framer-motion';
import { TaskViewType } from '@/types/task';
import { VIEW_LABELS } from '@/constants/tasks';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { cn } from '@/lib/cn';
import {
  Plus,
  Search,
  List,
  LayoutGrid,
  Calendar,
  Clock,
  Table2,
  Settings,
} from 'lucide-react';

interface TaskHeaderProps {
  currentView: TaskViewType;
  onViewChange: (view: TaskViewType) => void;
  onCreateClick: () => void;
  onSearchChange: (query: string) => void;
  onSettingsClick?: () => void;
  totalTasks?: number;
  completedTasks?: number;
  pendingTasks?: number;
  overdueTasks?: number;
  searchQuery?: string;
  isSearching?: boolean;
}

const VIEW_ICONS: Record<TaskViewType, React.ReactNode> = {
  list: <List size={18} />,
  kanban: <LayoutGrid size={18} />,
  calendar: <Calendar size={18} />,
  agenda: <Clock size={18} />,
  table: <Table2 size={18} />,
};

/**
 * TaskHeader Component
 * Header con:
 * - Selector de vista (List, Kanban, Calendar, Agenda, Table)
 * - Búsqueda global
 * - Botón crear tarea
 * - Indicadores de estadísticas
 */
export const TaskHeader = memo(
  ({
    currentView,
    onViewChange,
    onCreateClick,
    onSearchChange,
    onSettingsClick,
    totalTasks = 0,
    completedTasks = 0,
    pendingTasks = 0,
    overdueTasks = 0,
    searchQuery = '',
    isSearching = false,
  }: TaskHeaderProps) => {
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onSearchChange(e.target.value);
    };

    const handleSearchFocus = () => {
      setIsSearchOpen(true);
    };

    const handleSearchBlur = () => {
      if (!searchQuery) {
        setIsSearchOpen(false);
      }
    };

    const handleClearSearch = () => {
      onSearchChange('');
      setIsSearchOpen(false);
    };

    return (
      <div className="space-y-4">
        {/* Top Row: Title + Actions */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              📋 Tareas
            </h1>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              {totalTasks} {totalTasks === 1 ? 'tarea' : 'tareas'}
            </p>
          </div>

          {/* Right Actions */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Create Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onCreateClick}
              className="flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 font-semibold text-white hover:bg-primary-700 transition-colors dark:bg-primary-500 dark:hover:bg-primary-600"
            >
              <Plus size={20} />
              <span className="hidden sm:inline">Nueva Tarea</span>
            </motion.button>

            {/* Settings Button */}
            {onSettingsClick && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onSettingsClick}
                className="flex items-center gap-2 rounded-lg border-2 border-gray-300 px-4 py-2 font-semibold text-gray-700 hover:bg-gray-100 transition-colors dark:border-slate-600 dark:text-gray-300 dark:hover:bg-slate-700"
              >
                <Settings size={20} />
                <span className="hidden sm:inline">Filtros</span>
              </motion.button>
            )}
          </div>
        </div>

        {/* Statistics Bar */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-lg bg-blue-50 p-3 dark:bg-blue-950"
          >
            <p className="text-xs text-blue-600 dark:text-blue-400">Total</p>
            <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
              {totalTasks}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="rounded-lg bg-green-50 p-3 dark:bg-green-950"
          >
            <p className="text-xs text-green-600 dark:text-green-400">Completadas</p>
            <p className="text-2xl font-bold text-green-700 dark:text-green-300">
              {completedTasks}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-lg bg-amber-50 p-3 dark:bg-amber-950"
          >
            <p className="text-xs text-amber-600 dark:text-amber-400">Pendientes</p>
            <p className="text-2xl font-bold text-amber-700 dark:text-amber-300">
              {pendingTasks}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-lg bg-red-50 p-3 dark:bg-red-950"
          >
            <p className="text-xs text-red-600 dark:text-red-400">Vencidas</p>
            <p className="text-2xl font-bold text-red-700 dark:text-red-300">
              {overdueTasks}
            </p>
          </motion.div>
        </div>

        {/* Second Row: Search + View Selector */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Search Bar */}
          <motion.div
            animate={{ width: isSearchOpen ? '100%' : 'auto' }}
            className="relative flex-1 sm:max-w-xs"
          >
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            />
            <Input
              placeholder="Buscar tareas..."
              value={searchQuery}
              onChange={handleSearchChange}
              onFocus={handleSearchFocus}
              onBlur={handleSearchBlur}
              className="pl-10"
              disabled={isSearching}
              aria-label="Buscar tareas"
            />
            {searchQuery && (
              <button
                onClick={handleClearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                aria-label="Limpiar búsqueda"
              >
                ✕
              </button>
            )}
          </motion.div>

          {/* View Selector */}
          <div className="flex items-center gap-1 rounded-lg border border-gray-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-800">
            {(Object.keys(VIEW_ICONS) as TaskViewType[]).map((view) => (
              <motion.button
                key={view}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onViewChange(view)}
                className={cn(
                  'flex items-center justify-center rounded p-2 transition-all duration-200',
                  currentView === view
                    ? 'bg-primary-500 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-slate-700'
                )}
                title={VIEW_LABELS[view]}
                aria-label={`Vista ${VIEW_LABELS[view]}`}
                aria-pressed={currentView === view}
              >
                {VIEW_ICONS[view]}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Search Results Info */}
        {searchQuery && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between rounded-lg bg-blue-50 px-4 py-2 dark:bg-blue-950"
          >
            <p className="text-sm text-blue-700 dark:text-blue-300">
              Buscando: <span className="font-semibold">"{searchQuery}"</span>
            </p>
            <button
              onClick={handleClearSearch}
              className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
            >
              Limpiar
            </button>
          </motion.div>
        )}
      </div>
    );
  }
);

TaskHeader.displayName = 'TaskHeader';

export default TaskHeader;
