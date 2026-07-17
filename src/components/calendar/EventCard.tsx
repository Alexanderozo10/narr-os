/**
 * @file EventCard.tsx
 * @description Tarjeta de evento rediseñada con mejor visual
 * Soporta colores, iconos, prioridad y estado
 */

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CalendarEvent } from '@/types';
import {
  Clock,
  AlertCircle,
  CheckCircle2,
  Circle,
  Flag,
  MapPin,
} from 'lucide-react';

interface EventCardProps {
  event: CalendarEvent;
  onClick?: () => void;
  isSelected?: boolean;
  compact?: boolean;
}

const eventTypeIcons: Record<string, string> = {
  task: '✓',
  habit: '⚡',
  finance: '💰',
  work: '💼',
  personal: '🎯',
  meeting: '👥',
  university: '🎓',
  crm: '📞',
  objective: '🎯',
};

const priorityColors = {
  LOW: 'from-blue-500/20 via-blue-600/15 to-cyan-500/15 border-blue-400/40',
  MEDIUM: 'from-yellow-500/20 via-amber-600/15 to-orange-500/15 border-yellow-400/40',
  HIGH: 'from-orange-500/20 via-red-600/15 to-rose-500/15 border-orange-400/40',
  URGENT: 'from-red-500/20 via-red-600/20 to-rose-600/20 border-red-500/50',
};

export function EventCard({
  event,
  onClick,
  isSelected = false,
  compact = false,
}: EventCardProps) {
  const priorityColor =
    priorityColors[event.priority as keyof typeof priorityColors] ||
    priorityColors.MEDIUM;

  const isCompleted = event.status === 'completed';
  const isUrgent = event.priority === 'URGENT' || event.priority === 'HIGH';

  const getStatusIcon = () => {
    switch (event.status) {
      case 'completed':
        return <CheckCircle2 className="w-4 h-4 text-green-600" />;
      case 'cancelled':
        return <Circle className="w-4 h-4 text-gray-400 line-through" />;
      default:
        return <Circle className="w-4 h-4 text-muted-foreground" />;
    }
  };

  if (compact) {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className={`group px-3 py-2 rounded-lg cursor-pointer transition-all ${
          isSelected
            ? 'bg-primary/20 border border-primary/50'
            : 'bg-muted/50 hover:bg-muted border border-border/50'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs flex-shrink-0">
            {eventTypeIcons[event.type] || '📌'}
          </span>
          <p className="text-xs font-medium text-foreground truncate">
            {event.title}
          </p>
          {isUrgent && (
            <AlertCircle className="w-3 h-3 text-red-500 flex-shrink-0" />
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={`group cursor-pointer rounded-2xl border-2 bg-gradient-to-br ${priorityColor} backdrop-blur-sm p-4 transition-all duration-300 overflow-hidden relative ${
        isSelected ? 'ring-2 ring-primary ring-offset-1' : ''
      } ${isCompleted ? 'opacity-70' : 'hover:shadow-xl hover:shadow-slate-400/15 dark:hover:shadow-black/25'}`}
    >
      {/* Fondo decorativo animado */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
        style={{
          background: 'radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.15), transparent 80%)',
        }}
      />

      {/* Borde superior coloreado */}
      <div
        className={`absolute top-0 left-0 right-0 h-1 ${
          event.priority === 'URGENT'
            ? 'bg-gradient-to-r from-red-500 to-rose-500'
            : event.priority === 'HIGH'
              ? 'bg-gradient-to-r from-orange-500 to-red-500'
              : event.priority === 'MEDIUM'
                ? 'bg-gradient-to-r from-yellow-500 to-orange-500'
                : 'bg-gradient-to-r from-blue-500 to-cyan-500'
        }`}
      />

      {/* Contenido */}
      <div className="relative z-10">
        {/* Encabezado */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-start gap-3 min-w-0 flex-1">
            <span className="text-xl flex-shrink-0 mt-0.5">
              {eventTypeIcons[event.type] || '📌'}
            </span>
            <div className="min-w-0 flex-1">
              <motion.h4
                className="text-sm font-bold text-foreground truncate group-hover:text-primary transition-colors"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {event.title}
              </motion.h4>
              {event.category && (
                <p className="text-xs text-muted-foreground truncate mt-0.5">
                  {event.category}
                </p>
              )}
            </div>
          </div>

          {/* Status Icon */}
          <motion.div
            whileHover={{ scale: 1.15 }}
            className="flex-shrink-0 text-lg"
          >
            {getStatusIcon()}
          </motion.div>
        </div>

        {/* Detalles */}
        <div className="space-y-2 text-xs">
          {/* Hora */}
          {!event.isAllDay && event.startTime && (
            <motion.div
              className="flex items-center gap-2 text-muted-foreground"
              whileHover={{ x: 2 }}
            >
              <Clock className="w-3.5 h-3.5 flex-shrink-0" />
              <span>
                {event.startTime}
                {event.endTime && ` - ${event.endTime}`}
              </span>
            </motion.div>
          )}

          {/* Ubicación */}
          {event.location && (
            <motion.div
              className="flex items-center gap-2 text-muted-foreground truncate"
              whileHover={{ x: 2 }}
            >
              <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">{event.location}</span>
            </motion.div>
          )}

          {/* Prioridad y Tags */}
          <div className="flex items-center gap-2 flex-wrap pt-1">
            {event.priority && (
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/70 dark:bg-slate-700/70 backdrop-blur-sm border border-border/40"
              >
                <Flag className="w-3 h-3" />
                <span className="text-xs font-semibold capitalize">
                  {event.priority}
                </span>
              </motion.div>
            )}
            {event.tags && event.tags.length > 0 && (
              <span className="text-xs text-muted-foreground font-medium">
                +{event.tags.length}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
