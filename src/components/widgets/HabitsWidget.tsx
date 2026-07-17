/**
 * @file HabitsWidget.tsx
 * @description Widget de hábitos completados.
 */

'use client';

import { DashboardCard } from '@/components/dashboard/DashboardCard';
import { CheckCircle2, Circle } from 'lucide-react';
import Link from 'next/link';

interface Habit {
  id: string;
  name: string;
  completed: boolean;
  streak: number;
}

const mockHabits: Habit[] = [
  { id: '1', name: 'Hacer ejercicio', completed: true, streak: 15 },
  { id: '2', name: 'Meditación', completed: true, streak: 8 },
  { id: '3', name: 'Leer', completed: false, streak: 3 },
  { id: '4', name: 'Escribir en diario', completed: true, streak: 5 },
];

/**
 * HabitsWidget - Hábitos del día
 */
export function HabitsWidget() {
  const completedCount = mockHabits.filter((h) => h.completed).length;

  return (
    <DashboardCard className="col-span-1 md:col-span-1">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900 dark:text-white">Hábitos Hoy</h3>
        <Link href="/dashboard/habits" className="text-xs text-primary-600 dark:text-primary-400 hover:underline">
          Ver todos
        </Link>
      </div>

      <div className="mb-4">
        <div className="text-center">
          <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
            {completedCount}/{mockHabits.length}
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">completados</p>
        </div>
      </div>

      <div className="space-y-2">
        {mockHabits.map((habit) => (
          <div key={habit.id} className="flex items-center justify-between p-2 hover:bg-gray-50 dark:hover:bg-slate-700 rounded transition-colors">
            <div className="flex items-center gap-2">
              {habit.completed ? (
                <CheckCircle2 size={18} className="text-green-600 dark:text-green-400" />
              ) : (
                <Circle size={18} className="text-gray-400 dark:text-gray-600" />
              )}
              <p className={`text-sm ${habit.completed ? 'line-through text-gray-500' : 'text-gray-900 dark:text-white'}`}>
                {habit.name}
              </p>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 font-semibold">🔥 {habit.streak}</p>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}
