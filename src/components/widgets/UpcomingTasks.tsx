/**
 * @file UpcomingTasks.tsx
 * @description Widget que muestra próximas tareas.
 */

'use client';

import { DashboardCard } from '@/components/dashboard/DashboardCard';
import { CheckCircle2, Circle } from 'lucide-react';
import Link from 'next/link';

interface Task {
  id: string;
  title: string;
  due_date: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
}

const mockTasks: Task[] = [
  { id: '1', title: 'Revisar propuesta de proyecto', due_date: 'Hoy', priority: 'high', completed: false },
  { id: '2', title: 'Llamada con el equipo', due_date: 'Hoy', priority: 'high', completed: false },
  { id: '3', title: 'Completar documentación', due_date: 'Mañana', priority: 'medium', completed: false },
  { id: '4', title: 'Responder emails', due_date: 'Mañana', priority: 'low', completed: true },
];

const priorityColors = {
  high: 'text-red-600 dark:text-red-400',
  medium: 'text-amber-600 dark:text-amber-400',
  low: 'text-blue-600 dark:text-blue-400',
};

/**
 * UpcomingTasks - Lista de próximas tareas
 */
export function UpcomingTasks() {
  return (
    <DashboardCard className="col-span-1 md:col-span-1">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900 dark:text-white">Próximas Tareas</h3>
        <Link href="/dashboard/tasks" className="text-xs text-primary-600 dark:text-primary-400 hover:underline">
          Ver todas
        </Link>
      </div>

      <div className="space-y-2">
        {mockTasks.slice(0, 4).map((task) => (
          <div key={task.id} className="flex items-start gap-3 p-2 hover:bg-gray-50 dark:hover:bg-slate-700 rounded transition-colors">
            <button className={task.completed ? 'text-green-600 dark:text-green-400' : 'text-gray-400 dark:text-gray-600'}>
              {task.completed ? <CheckCircle2 size={18} /> : <Circle size={18} />}
            </button>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-900 dark:text-white'}`}>
                {task.title}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">{task.due_date}</p>
            </div>
            <div className={`text-xs font-semibold ${priorityColors[task.priority]}`}>
              {task.priority === 'high' && '!'}
              {task.priority === 'medium' && '–'}
              {task.priority === 'low' && '◦'}
            </div>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}
