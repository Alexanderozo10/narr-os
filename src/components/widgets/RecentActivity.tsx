/**
 * @file RecentActivity.tsx
 * @description Widget de actividad reciente.
 */

'use client';

import { DashboardCard } from '@/components/dashboard/DashboardCard';
import { CheckCircle2, BookOpen, ZapOff, Award } from 'lucide-react';

interface Activity {
  id: string;
  type: 'task' | 'habit' | 'learning' | 'achievement';
  title: string;
  time: string;
  icon: React.ReactNode;
}

const mockActivity: Activity[] = [
  {
    id: '1',
    type: 'task',
    title: 'Completó "Revisar propuesta de proyecto"',
    time: 'hace 2 horas',
    icon: <CheckCircle2 size={18} className="text-green-600 dark:text-green-400" />,
  },
  {
    id: '2',
    type: 'habit',
    title: 'Hábito completado: Hacer ejercicio',
    time: 'hace 3 horas',
    icon: <ZapOff size={18} className="text-blue-600 dark:text-blue-400" />,
  },
  {
    id: '3',
    type: 'learning',
    title: 'Leyó 15 páginas del libro "Atomic Habits"',
    time: 'hace 5 horas',
    icon: <BookOpen size={18} className="text-purple-600 dark:text-purple-400" />,
  },
  {
    id: '4',
    type: 'achievement',
    title: 'Logro desbloqueado: "Streaker"',
    time: 'hace 1 día',
    icon: <Award size={18} className="text-amber-600 dark:text-amber-400" />,
  },
];

/**
 * RecentActivity - Actividad reciente del usuario
 */
export function RecentActivity() {
  return (
    <DashboardCard className="col-span-1 md:col-span-2">
      <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Actividad Reciente</h3>

      <div className="space-y-3">
        {mockActivity.map((activity) => (
          <div key={activity.id} className="flex items-start gap-3 p-3 hover:bg-gray-50 dark:hover:bg-slate-700 rounded transition-colors">
            <div className="flex-shrink-0 mt-1">{activity.icon}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-900 dark:text-white">{activity.title}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}
