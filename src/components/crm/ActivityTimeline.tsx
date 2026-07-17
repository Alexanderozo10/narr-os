/**
 * @file ActivityTimeline.tsx
 * @description Componente para mostrar el historial de actividades de un contacto
 */

'use client';

import { Loader } from 'lucide-react';
import type { CRMActivity } from '@/types/crm';

interface ActivityTimelineProps {
  contactId: string;
  activities: CRMActivity[];
  isLoading: boolean;
}

const getActivityIcon = (type: string) => {
  switch (type) {
    case 'created':
      return '✨';
    case 'updated':
      return '✏️';
    case 'deleted':
      return '🗑️';
    case 'status_changed':
      return '🔄';
    case 'followup_created':
      return '📝';
    case 'followup_completed':
      return '✅';
    default:
      return '📌';
  }
};

const getActivityLabel = (type: string) => {
  switch (type) {
    case 'created':
      return 'Creado';
    case 'updated':
      return 'Actualizado';
    case 'deleted':
      return 'Eliminado';
    case 'status_changed':
      return 'Estado cambió';
    case 'followup_created':
      return 'Seguimiento creado';
    case 'followup_completed':
      return 'Seguimiento completado';
    default:
      return 'Evento';
  }
};

export function ActivityTimeline({ contactId, activities, isLoading }: ActivityTimelineProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader className="w-5 h-5 animate-spin text-blue-500" />
      </div>
    );
  }

  if (!activities || activities.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-sm text-muted-foreground">📭 Sin historial de actividades</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {activities.map((activity, index) => (
        <div key={activity.id} className="flex gap-4">
          {/* Línea vertical */}
          {index !== activities.length - 1 && (
            <div className="absolute left-6 top-12 w-0.5 h-12 bg-slate-200 dark:bg-slate-700" />
          )}

          {/* Punto de la línea de tiempo */}
          <div className="relative flex flex-col items-center">
            <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs flex-shrink-0">
              {getActivityIcon(activity.type).split('')[0]}
            </div>
          </div>

          {/* Contenido */}
          <div className="flex-1 pb-4">
            <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4">
              <div className="flex items-center justify-between mb-1">
                <p className="font-semibold text-sm text-foreground">
                  {getActivityLabel(activity.type)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {new Date(activity.created_at).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>

              <p className="text-sm text-muted-foreground mb-2">{activity.description}</p>

              {activity.old_value && activity.new_value && (
                <div className="text-xs bg-white dark:bg-slate-700 rounded p-2 space-y-1">
                  <p>
                    <span className="text-red-600 dark:text-red-400 line-through">
                      {String(activity.old_value)}
                    </span>
                  </p>
                  <p>
                    <span className="text-green-600 dark:text-green-400">
                      → {String(activity.new_value)}
                    </span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
