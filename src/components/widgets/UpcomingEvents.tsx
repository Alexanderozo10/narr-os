/**
 * @file UpcomingEvents.tsx
 * @description Widget de próximos eventos.
 */

'use client';

import { DashboardCard } from '@/components/dashboard/DashboardCard';
import { Calendar } from 'lucide-react';
import Link from 'next/link';

interface Event {
  id: string;
  title: string;
  time: string;
  date: string;
}

const mockEvents: Event[] = [
  { id: '1', title: 'Reunión del equipo', time: '10:00', date: 'Hoy' },
  { id: '2', title: 'Presentación de proyecto', time: '14:30', date: 'Hoy' },
  { id: '3', title: 'Desarrollo de features', time: '09:00', date: 'Mañana' },
];

/**
 * UpcomingEvents - Próximos eventos
 */
export function UpcomingEvents() {
  return (
    <DashboardCard className="col-span-1 md:col-span-1">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900 dark:text-white">Próximos Eventos</h3>
        <Link href="/dashboard/calendar" className="text-xs text-primary-600 dark:text-primary-400 hover:underline">
          Ver calendario
        </Link>
      </div>

      <div className="space-y-3">
        {mockEvents.map((event) => (
          <div key={event.id} className="flex items-start gap-3 p-2 hover:bg-gray-50 dark:hover:bg-slate-700 rounded transition-colors">
            <Calendar size={18} className="text-primary-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{event.title}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {event.date} a las {event.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}
