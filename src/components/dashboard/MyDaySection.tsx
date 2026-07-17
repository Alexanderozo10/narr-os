/**
 * @file MyDaySection.tsx
 * @description Sección "MI DÍA" - Timeline cronológico del día
 * Muestra eventos, tareas, hábitos, clases, pagos, reuniones en orden cronológico
 */

'use client';

import { motion } from 'framer-motion';
import { Clock, MapPin, AlertCircle } from 'lucide-react';

interface TimelineItem {
  id: string;
  time: string;
  title: string;
  type: 'event' | 'task' | 'habit' | 'class' | 'payment' | 'meeting';
  description?: string;
  duration?: number;
  completed?: boolean;
}

interface MyDaySectionProps {
  items?: TimelineItem[];
  hoursOccupied?: number;
  hoursFree?: number;
  dayLoad?: 'light' | 'moderate' | 'heavy';
}

const getTypeColor = (type: string) => {
  switch (type) {
    case 'event':
      return 'border-blue-500 bg-blue-500/10';
    case 'task':
      return 'border-purple-500 bg-purple-500/10';
    case 'habit':
      return 'border-green-500 bg-green-500/10';
    case 'class':
      return 'border-cyan-500 bg-cyan-500/10';
    case 'payment':
      return 'border-orange-500 bg-orange-500/10';
    case 'meeting':
      return 'border-pink-500 bg-pink-500/10';
    default:
      return 'border-slate-500 bg-slate-500/10';
  }
};

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'event':
      return '📅';
    case 'task':
      return '✓';
    case 'habit':
      return '⚡';
    case 'class':
      return '🎓';
    case 'payment':
      return '💳';
    case 'meeting':
      return '👥';
    default:
      return '📌';
  }
};

const getDayLoadMessage = (load: string) => {
  switch (load) {
    case 'light':
      return 'Día tranquilo';
    case 'moderate':
      return 'Día balanceado';
    case 'heavy':
      return 'Día intenso';
    default:
      return 'Día normal';
  }
};

export function MyDaySection({
  items = [],
  hoursOccupied = 0,
  hoursFree = 0,
  dayLoad = 'moderate',
}: MyDaySectionProps) {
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

  const loadColor =
    dayLoad === 'light' ? 'text-green-500' : dayLoad === 'heavy' ? 'text-red-500' : 'text-yellow-500';

  return (
    <motion.div variants={containerVariants} className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Mi Día</h2>
        <div className={`text-sm font-semibold ${loadColor}`}>
          {getDayLoadMessage(dayLoad)} {dayLoad === 'light' ? '😎' : dayLoad === 'heavy' ? '🔥' : '⚡'}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-slate-700/20 to-slate-600/20 border border-slate-500/30 rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-foreground">{Math.round(hoursOccupied)}h</p>
          <p className="text-xs text-muted-foreground">Ocupadas</p>
        </div>
        <div className="bg-gradient-to-br from-slate-700/20 to-slate-600/20 border border-slate-500/30 rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-foreground">{Math.round(hoursFree)}h</p>
          <p className="text-xs text-muted-foreground">Libres</p>
        </div>
        <div className="bg-gradient-to-br from-slate-700/20 to-slate-600/20 border border-slate-500/30 rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-foreground">
            {Math.round((hoursOccupied / 24) * 100)}%
          </p>
          <p className="text-xs text-muted-foreground">Ocupación</p>
        </div>
      </div>

      {/* Timeline */}
      {items.length > 0 ? (
        <div className="space-y-3 max-h-96 overflow-y-auto pr-3">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className={`relative flex gap-4 p-4 rounded-lg border-l-2 ${getTypeColor(item.type)} transition-all hover:shadow-lg`}
            >
              {/* Timeline dot */}
              <div className="flex flex-col items-center">
                <div className="text-2xl">{getTypeIcon(item.type)}</div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{item.title}</p>
                    {item.description && (
                      <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                    )}
                  </div>
                  {item.completed && (
                    <div className="text-green-500 text-sm font-semibold">✓</div>
                  )}
                </div>

                {/* Time and duration */}
                <div className="flex gap-3 mt-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {item.time}
                  </span>
                  {item.duration && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {item.duration}h
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center h-40 text-muted-foreground">
          <div className="text-center">
            <AlertCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>No hay eventos programados para hoy</p>
          </div>
        </div>
      )}
    </motion.div>
  );
}
