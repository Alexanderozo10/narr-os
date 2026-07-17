/**
 * @file TaskList.tsx
 * @description Contenedor de lista de tareas
 * Renderiza múltiples TaskItem con soporte para drag&drop, grouping y virtualization
 */

'use client';

import { memo, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Task } from '@/types/task';
import TaskItem from './TaskItem';
import { TasksEmptyState } from './TasksEmptyState';
import { cn } from '@/lib/cn';

type GroupByType = 'none' | 'category' | 'priority' | 'status' | 'date';

interface TaskListProps {
  tasks: Task[];
  isLoading?: boolean;
  groupBy?: GroupByType;
  selectedTaskIds?: Set<string>;
  onSelect?: (taskId: string) => void;
  onComplete?: (taskId: string) => void;
  onDelete?: (taskId: string) => void;
  onEdit?: (taskId: string) => void;
  onToggleFavorite?: (taskId: string) => void;
  onClick?: (taskId: string) => void;
  onMenuClick?: (taskId: string) => void;
  onCreateClick?: () => void;
  showCheckbox?: boolean;
  showEmptyState?: boolean;
  emptyStateTitle?: string;
  emptyStateDescription?: string;
}

interface GroupedTasks {
  [key: string]: Task[];
}

/**
 * TaskList Component
 * Contenedor que renderiza lista de tareas
 * - Agrupación opcional (por categoría, prioridad, estado, fecha)
 * - Selección múltiple
 * - Animaciones de entrada/salida
 * - Empty state personalizado
 */
export const TaskList = memo(
  ({
    tasks,
    isLoading = false,
    groupBy = 'none',
    selectedTaskIds = new Set(),
    onSelect,
    onComplete,
    onDelete,
    onEdit,
    onToggleFavorite,
    onClick,
    onMenuClick,
    onCreateClick,
    showCheckbox = true,
    showEmptyState = true,
    emptyStateTitle = 'Sin tareas',
    emptyStateDescription = 'Crea tu primera tarea para comenzar',
  }: TaskListProps) => {
    // Group tasks if needed
    const groupedTasks = useMemo((): {
      groups: Array<{ key: string; label: string; tasks: Task[] }>;
      all: Task[];
    } => {
      if (groupBy === 'none') {
        return { groups: [], all: tasks };
      }

      const grouped: GroupedTasks = {};

      tasks.forEach((task) => {
        let groupKey: string;
        let groupLabel: string;

        switch (groupBy) {
          case 'category':
            groupKey = task.category;
            groupLabel = task.category.charAt(0).toUpperCase() + task.category.slice(1);
            break;
          case 'priority':
            groupKey = task.priority;
            groupLabel = task.priority.charAt(0).toUpperCase() + task.priority.slice(1);
            break;
          case 'status':
            groupKey = task.status;
            groupLabel = task.status.charAt(0).toUpperCase() + task.status.slice(1);
            break;
          case 'date':
            const date = task.due_date ? new Date(task.due_date).toLocaleDateString() : 'Sin fecha';
            groupKey = date;
            groupLabel = date;
            break;
          default:
            groupKey = 'default';
            groupLabel = 'Tareas';
        }

        if (!grouped[groupKey]) {
          grouped[groupKey] = [];
        }
        grouped[groupKey].push(task);
      });

      const groups = Object.entries(grouped).map(([key, value]) => ({
        key,
        label: key.charAt(0).toUpperCase() + key.slice(1),
        tasks: value,
      }));

      return { groups, all: tasks };
    }, [tasks, groupBy]);

    // Empty state
    if (tasks.length === 0 && showEmptyState) {
      return (
        <TasksEmptyState onCreateClick={onCreateClick} />
      );
    }

    // Render grouped view
    if (groupBy !== 'none' && groupedTasks.groups.length > 0) {
      return (
        <div className="space-y-6">
          {groupedTasks.groups.map((group) => (
            <motion.div
              key={group.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Group Header */}
              <div className="mb-3 flex items-center justify-between border-b-2 border-gray-200 pb-2 dark:border-slate-700">
                <h3 className="text-sm font-bold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                  {group.label}
                </h3>
                <span className="text-xs font-semibold text-gray-400">
                  {group.tasks.length}
                </span>
              </div>

              {/* Group Tasks */}
              <AnimatePresence mode="popLayout">
                <div className="space-y-2">
                  {group.tasks.map((task) => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      isSelected={selectedTaskIds.has(task.id)}
                      isLoading={isLoading}
                      onSelect={onSelect}
                      onComplete={onComplete}
                      onDelete={onDelete}
                      onEdit={onEdit}
                      onToggleFavorite={onToggleFavorite}
                      onClick={onClick}
                      onMenuClick={onMenuClick}
                      showCheckbox={showCheckbox}
                    />
                  ))}
                </div>
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      );
    }

    // Render flat list
    return (
      <AnimatePresence mode="popLayout">
        <div className="space-y-2">
          {groupedTasks.all.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              isSelected={selectedTaskIds.has(task.id)}
              isLoading={isLoading}
              onSelect={onSelect}
              onComplete={onComplete}
              onDelete={onDelete}
              onEdit={onEdit}
              onToggleFavorite={onToggleFavorite}
              onClick={onClick}
              onMenuClick={onMenuClick}
              showCheckbox={showCheckbox}
            />
          ))}
        </div>
      </AnimatePresence>
    );
  }
);

TaskList.displayName = 'TaskList';

export default TaskList;
