/**
 * @file RecentActivitySection.tsx
 * @description Sección "ACTIVIDAD RECIENTE" - Historial automático de acciones
 * Muestra: hábitos completados, gastos registrados, tareas creadas, eventos, clientes, documentos
 */

'use client';

import { motion } from 'framer-motion';
import { Check, Zap, Plus, Calendar, DollarSign, Users, FileText, Clock } from 'lucide-react';

interface Activity {
  id: string;
  type: 'habit_completed' | 'expense' | 'task_created' | 'event' | 'client' | 'document';
  title: string;
  description?: string;
  timestamp: Date;
  icon?: React.ReactNode;
}

interface RecentActivitySectionProps {
  activities?: Activity[];
  maxItems?: number;
}

const getActivityColor = (type: string) => {
  switch (type) {
    case 'habit_completed':
      return 'border-green-500/30 bg-green-500/10';
    case 'expense':
      return 'border-orange-500/30 bg-orange-500/10';
    case 'task_created':
      return 'border-purple-500/30 bg-purple-500/10';
    case 'event':
      return 'border-blue-500/30 bg-blue-500/10';
    case 'client':
      return 'border-pink-500/30 bg-pink-500/10';
    case 'document':
      return 'border-cyan-500/30 bg-cyan-500/10';
    default:
      return 'border-slate-500/30 bg-slate-500/10';
  }
};

const getActivityIcon = (type: string) => {
  switch (type) {
    case 'habit_completed':
      return <Check className="w-5 h-5 text-green-500" />;
    case 'expense':
      return <DollarSign className="w-5 h-5 text-orange-500" />;
    case 'task_created':
      return <Plus className="w-5 h-5 text-purple-500" />;
    case 'event':
      return <Calendar className="w-5 h-5 text-blue-500" />;
    case 'client':
      return <Users className="w-5 h-5 text-pink-500" />;
    case 'document':
      return <FileText className="w-5 h-5 text-cyan-500" />;
    default:
      return <Zap className="w-5 h-5 text-slate-500" />;
  }
};

const formatTime = (date: Date) => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 1) return 'Ahora';
  if (minutes < 60) return `Hace ${minutes}m`;
  if (hours < 24) return `Hace ${hours}h`;
  if (days < 7) return `Hace ${days}d`;
  return date.toLocaleDateString('es-ES');
};

export function RecentActivitySection({
  activities = [],
  maxItems = 8,
}: RecentActivitySectionProps) {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  const displayActivities = activities.slice(0, maxItems);

  return (
    <motion.div variants={containerVariants} className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">Actividad Reciente</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Últimas acciones registradas en tus módulos
        </p>
      </div>

      {/* Activities List */}
      {displayActivities.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {displayActivities.map((activity) => (
            <motion.div
              key={activity.id}
              variants={itemVariants}
              className={`relative p-4 rounded-lg border ${getActivityColor(activity.type)} transition-all hover:shadow-lg hover:scale-105`}
            >
              <div className="flex gap-3">
                {/* Icon */}
                <div className="flex-shrink-0 flex items-center justify-center">
                  {getActivityIcon(activity.type)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-foreground text-sm">{activity.title}</p>
                  {activity.description && (
                    <p className="text-xs text-muted-foreground mt-1 truncate">
                      {activity.description}
                    </p>
                  )}
                  <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {formatTime(activity.timestamp)}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center h-40 text-muted-foreground">
          <div className="text-center">
            <Zap className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>No hay actividad reciente</p>
            <p className="text-xs mt-1">Tu actividad aparecerá aquí</p>
          </div>
        </div>
      )}

      {/* Ver más */}
      {activities.length > maxItems && (
        <button className="w-full py-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors">
          Ver más actividad ({activities.length - maxItems} más)
        </button>
      )}
    </motion.div>
  );
}
