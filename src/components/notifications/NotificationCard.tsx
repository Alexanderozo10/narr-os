/**
 * @file NotificationCard.tsx
 * @description Tarjeta individual de notificación
 */

'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { X, Check, ArrowRight } from 'lucide-react';
import type { Notification } from '@/services/notifications/notificationService';

interface NotificationCardProps {
  notification: Notification;
  onMarkAsRead?: (id: string) => void;
  onDismiss?: (id: string) => void;
}

export function NotificationCard({
  notification,
  onMarkAsRead,
  onDismiss,
}: NotificationCardProps) {
  const getTypeIcon = () => {
    switch (notification.type) {
      case 'reminder':
        return '🔔';
      case 'milestone':
        return '🎯';
      case 'progress':
        return '📊';
      case 'achievement':
        return '🏆';
      case 'alert':
        return '⚠️';
      default:
        return '📢';
    }
  };

  const getCategoryColor = () => {
    switch (notification.category) {
      case 'habits':
        return 'from-yellow-500/10 to-orange-500/10 border-yellow-500/30';
      case 'tasks':
        return 'from-green-500/10 to-emerald-500/10 border-green-500/30';
      case 'finance':
        return 'from-purple-500/10 to-pink-500/10 border-purple-500/30';
      case 'calendar':
        return 'from-blue-500/10 to-cyan-500/10 border-blue-500/30';
      case 'crm':
        return 'from-red-500/10 to-rose-500/10 border-red-500/30';
      case 'university':
        return 'from-indigo-500/10 to-blue-500/10 border-indigo-500/30';
      default:
        return 'from-slate-500/10 to-slate-400/10 border-slate-500/30';
    }
  };

  const getTypeLabel = () => {
    switch (notification.type) {
      case 'reminder':
        return 'Recordatorio';
      case 'milestone':
        return 'Logro';
      case 'progress':
        return 'Progreso';
      case 'achievement':
        return 'Logro';
      case 'alert':
        return 'Alerta';
      default:
        return 'Notificación';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={`bg-gradient-to-r ${getCategoryColor()} border rounded-lg p-4 hover:shadow-md transition-all`}
    >
      <div className="flex gap-3">
        {/* Icono */}
        <div className="text-2xl flex-shrink-0">{getTypeIcon()}</div>

        {/* Contenido */}
        <div className="flex-1">
          {/* Header */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <h3 className="font-bold text-foreground text-sm md:text-base line-clamp-2">
                {notification.title}
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                {getTypeLabel()} • {notification.category}
              </p>
            </div>

            {/* Timestamp */}
            <span className="text-xs text-muted-foreground whitespace-nowrap flex-shrink-0">
              {new Date(notification.created_at).toLocaleDateString('es-ES', {
                day: 'numeric',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          </div>

          {/* Mensaje */}
          {notification.message && (
            <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
              {notification.message}
            </p>
          )}

          {/* Acciones */}
          <div className="flex gap-2 mt-3">
            {notification.action_url && (
              <Link href={notification.action_url}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-xs px-3 py-1 bg-primary/20 hover:bg-primary/30 text-primary rounded-md transition-colors flex items-center gap-1"
                >
                  Ver <ArrowRight className="w-3 h-3" />
                </motion.button>
              </Link>
            )}

            {!notification.is_read && onMarkAsRead && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onMarkAsRead(notification.id)}
                className="text-xs px-3 py-1 bg-green-500/20 hover:bg-green-500/30 text-green-600 dark:text-green-400 rounded-md transition-colors flex items-center gap-1"
              >
                <Check className="w-3 h-3" /> Marcar leída
              </motion.button>
            )}
          </div>
        </div>

        {/* Botón de cerrar */}
        {onDismiss && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onDismiss(notification.id)}
            className="p-1 hover:bg-red-500/20 text-red-600 dark:text-red-400 rounded-md transition-colors flex-shrink-0"
            title="Descartar"
          >
            <X className="w-4 h-4" />
          </motion.button>
        )}
      </div>

      {/* Indicador de no leída */}
      {!notification.is_read && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-blue-600 rounded-l-lg" />
      )}
    </motion.div>
  );
}
