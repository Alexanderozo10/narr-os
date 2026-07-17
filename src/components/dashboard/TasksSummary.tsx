/**
 * @file TasksSummary.tsx
 * @description Componente de resumen de tareas para el dashboard
 * Muestra tareas pendientes, completadas, por vencer
 */

'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ANIMATION } from '@/constants/theme';
import { useTasksSupabase } from '@/hooks/tasks/useTasksSupabase';

interface TasksSummaryProps {
  variant?: 'compact' | 'expanded';
}

export function TasksSummary({ variant = 'expanded' }: TasksSummaryProps) {
  const { tasks, stats: taskStats, isLoading } = useTasksSupabase();

  // Tareas de hoy
  const todaysTasks = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return tasks.filter((task) => {
      if (!task.due_date) return false;
      const due_date = new Date(task.due_date);
      due_date.setHours(0, 0, 0, 0);
      return due_date.getTime() === today.getTime() && task.status !== 'completed';
    });
  }, [tasks]);

  // Tareas por vencer (próximos 7 días)
  const upcomingTasks = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);

    return tasks
      .filter((task) => {
        if (!task.due_date || task.status === 'completed') return false;
        const due_date = new Date(task.due_date);
        due_date.setHours(0, 0, 0, 0);
        return due_date > today && due_date <= nextWeek;
      })
      .slice(0, 3);
  }, [tasks]);

  // Tareas vencidas
  const overdueTasks = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return tasks.filter((task) => {
      if (!task.due_date || task.status === 'completed') return false;
      const due_date = new Date(task.due_date);
      due_date.setHours(0, 0, 0, 0);
      return due_date < today;
    });
  }, [tasks]);

  const completionRate = tasks.length > 0
    ? ((taskStats.completed / tasks.length) * 100).toFixed(0)
    : 0;

  if (variant === 'compact') {
    return (
      <motion.div variants={ANIMATION.staggerItem}>
        <Card className="p-6 h-full">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span>📋</span> Tareas
          </h2>

          {isLoading ? (
            <div className="animate-pulse">
              <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-32 mb-3" />
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                    {taskStats.total}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    Total
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-2xl font-bold text-success-600 dark:text-success-400">
                    {taskStats.completed}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    Completadas
                  </div>
                </div>
              </div>

              {taskStats.pending > 0 && (
                <Badge variant="warning" size="sm" className="w-full justify-center">
                  {taskStats.pending} pendientes
                </Badge>
              )}

              {overdueTasks.length > 0 && (
                <Badge variant="error" size="sm" className="w-full justify-center mt-2">
                  ⚠️ {overdueTasks.length} vencidas
                </Badge>
              )}

              <Link href="/dashboard/tasks">
                <button className="w-full mt-4 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition">
                  Ver Tareas →
                </button>
              </Link>
            </>
          )}
        </Card>
      </motion.div>
    );
  }

  // Versión expandida
  return (
    <motion.div
      variants={ANIMATION.staggerItem}
      className="space-y-6"
    >
      {/* Tarjeta de Estadísticas */}
      <Card className="p-6 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/10">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <span>📋</span> Mis Tareas
          </h2>
          <Link href="/dashboard/tasks">
            <button className="text-primary-600 dark:text-primary-400 hover:underline text-sm font-medium">
              Ver más →
            </button>
          </Link>
        </div>

        {isLoading ? (
          <div className="animate-pulse space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded" />
              <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded" />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {/* Total */}
            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg">
              <div className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">
                Total
              </div>
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                {taskStats.total}
              </div>
            </div>

            {/* Completadas */}
            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg">
              <div className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">
                Completadas
              </div>
              <div className="text-3xl font-bold text-success-600 dark:text-success-400">
                {taskStats.completed}
              </div>
            </div>

            {/* Pendientes */}
            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg">
              <div className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">
                En Progreso
              </div>
              <div className="text-3xl font-bold text-warning-600 dark:text-warning-400">
                {taskStats.pending}
              </div>
            </div>

            {/* Vencidas */}
            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg">
              <div className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">
                Vencidas
              </div>
              <div className="text-3xl font-bold text-error-600 dark:text-error-400">
                {overdueTasks.length}
              </div>
            </div>
          </div>
        )}

        {/* Barra de Progreso */}
        <div className="mt-6">
          <div className="flex justify-between items-center mb-2">
            <div className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Progreso del día
            </div>
            <div className="text-sm font-bold text-primary-600 dark:text-primary-400">
              {completionRate}%
            </div>
          </div>
          <div className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary-500 to-primary-600"
              initial={{ width: 0 }}
              animate={{ width: `${completionRate}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </Card>

      {/* Tareas de Hoy */}
      {todaysTasks.length > 0 && (
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span>☀️</span> Hoy
          </h3>

          <div className="space-y-3">
            {todaysTasks.map((task) => (
              <motion.div
                key={task.id}
                className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border-l-4 border-l-warning-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                whileHover={{ x: 4 }}
              >
                <div className="flex items-center gap-3">
                  <input type="checkbox" className="w-4 h-4" />
                  <div className="flex-1">
                    <div className="font-medium text-slate-900 dark:text-white truncate">
                      {task.title}
                    </div>
                    {task.due_date && (
                      <div className="text-xs text-slate-600 dark:text-slate-400">
                        {new Date(task.due_date).toLocaleTimeString('es-MX', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      )}

      {/* Próximas Tareas */}
      {upcomingTasks.length > 0 && (
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span>📅</span> Próximas
          </h3>

          <div className="space-y-3">
            {upcomingTasks.map((task) => (
              <motion.div
                key={task.id}
                className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border-l-4 border-l-primary-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                whileHover={{ x: 4 }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">📌</span>
                  <div className="flex-1">
                    <div className="font-medium text-slate-900 dark:text-white truncate">
                      {task.title}
                    </div>
                    {task.due_date && (
                      <div className="text-xs text-slate-600 dark:text-slate-400">
                        {new Date(task.due_date).toLocaleDateString('es-MX', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </div>
                    )}
                  </div>
                  {task.priority && (
                    <Badge
                      variant={
                        task.priority === 'high'
                          ? 'error'
                          : task.priority === 'medium'
                          ? 'warning'
                          : 'success'
                      }
                      size="xs"
                    >
                      {task.priority}
                    </Badge>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      )}

      {/* Tareas Vencidas */}
      {overdueTasks.length > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-4 rounded-lg bg-error-50 dark:bg-error-900/20 border-l-4 border-l-error-500"
        >
          <h3 className="text-lg font-bold text-error-700 dark:text-error-300 mb-3 flex items-center gap-2">
            <span>⚠️</span> {overdueTasks.length} Tarea{overdueTasks.length !== 1 ? 's' : ''} Vencida{overdueTasks.length !== 1 ? 's' : ''}
          </h3>

          <div className="space-y-2">
            {overdueTasks.slice(0, 3).map((task) => (
              <div key={task.id} className="text-sm text-error-700 dark:text-error-300">
                ❌ {task.title}
                {task.due_date && (
                  <span className="text-error-600 dark:text-error-400 ml-2">
                    (Vencida desde {new Date(task.due_date).toLocaleDateString('es-MX')})
                  </span>
                )}
              </div>
            ))}
          </div>

          <Link href="/dashboard/tasks">
            <button className="mt-3 w-full px-4 py-2 bg-error-600 hover:bg-error-700 text-white rounded-lg font-medium transition">
              Resolver Vencidas →
            </button>
          </Link>
        </motion.div>
      )}
    </motion.div>
  );
}
