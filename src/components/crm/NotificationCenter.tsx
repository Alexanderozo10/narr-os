/**
 * @file NotificationCenter.tsx
 * @description Centro de notificaciones del CRM
 */

'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, Check } from 'lucide-react';
import type { Notification } from '@/services/crm/notificationsService';

interface NotificationCenterProps {
  notifications: Notification[];
  onMarkAsRead?: (id: string) => void;
  onDismiss?: (id: string) => void;
}

const getNotificationIcon = (type: string) => {
  switch (type) {
    case 'overdue':
      return '⚠️';
    case 'upcoming':
      return '📅';
    case 'no_activity':
      return '💤';
    case 'status_change':
      return '🔄';
    default:
      return '📢';
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high':
      return 'border-red-500/30 bg-red-500/5';
    case 'medium':
      return 'border-yellow-500/30 bg-yellow-500/5';
    case 'low':
      return 'border-blue-500/30 bg-blue-500/5';
    default:
      return 'border-border/30 bg-background';
  }
};

export function NotificationCenter({ notifications, onMarkAsRead, onDismiss }: NotificationCenterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const unreadCount = useMemo(() => notifications.filter(n => !n.read).length, [notifications]);

  const priorityGroups = useMemo(() => {
    const groups = { high: [], medium: [], low: [] } as Record<string, Notification[]>;
    notifications.forEach(n => {
      groups[n.priority].push(n);
    });
    return groups;
  }, [notifications]);

  return (
    <div className="relative">
      {/* Botón de campana */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition"
        title="Notificaciones"
      >
        <Bell className="w-5 h-5 text-foreground" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-bold">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Panel de notificaciones */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="absolute top-full right-0 mt-2 w-96 max-h-[600px] overflow-y-auto rounded-lg shadow-lg border border-border/50 bg-background z-50"
            >
              {/* Header */}
              <div className="sticky top-0 p-4 border-b border-border/30 bg-background flex items-center justify-between">
                <h3 className="font-bold text-foreground">🔔 Notificaciones ({notifications.length})</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Contenido */}
              {notifications.length === 0 ? (
                <div className="p-8 text-center">
                  <p className="text-sm text-muted-foreground">✨ ¡Todas las notificaciones están al día!</p>
                </div>
              ) : (
                <div className="space-y-0">
                  {/* Notificaciones Críticas */}
                  {priorityGroups.high.length > 0 && (
                    <>
                      <div className="px-4 pt-4 pb-2">
                        <p className="text-xs font-bold text-red-600 dark:text-red-400">🔴 CRÍTICAS ({priorityGroups.high.length})</p>
                      </div>
                      {priorityGroups.high.map((notification) => (
                        <NotificationItem
                          key={notification.id}
                          notification={notification}
                          onMarkAsRead={onMarkAsRead}
                          onDismiss={onDismiss}
                        />
                      ))}
                    </>
                  )}

                  {/* Notificaciones Normales */}
                  {priorityGroups.medium.length > 0 && (
                    <>
                      <div className="px-4 pt-4 pb-2">
                        <p className="text-xs font-bold text-yellow-600 dark:text-yellow-400">🟡 IMPORTANTES ({priorityGroups.medium.length})</p>
                      </div>
                      {priorityGroups.medium.map((notification) => (
                        <NotificationItem
                          key={notification.id}
                          notification={notification}
                          onMarkAsRead={onMarkAsRead}
                          onDismiss={onDismiss}
                        />
                      ))}
                    </>
                  )}

                  {/* Notificaciones Bajas */}
                  {priorityGroups.low.length > 0 && (
                    <>
                      <div className="px-4 pt-4 pb-2">
                        <p className="text-xs font-bold text-blue-600 dark:text-blue-400">🔵 INFORMATIVAS ({priorityGroups.low.length})</p>
                      </div>
                      {priorityGroups.low.map((notification) => (
                        <NotificationItem
                          key={notification.id}
                          notification={notification}
                          onMarkAsRead={onMarkAsRead}
                          onDismiss={onDismiss}
                        />
                      ))}
                    </>
                  )}
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function NotificationItem({
  notification,
  onMarkAsRead,
  onDismiss,
}: {
  notification: Notification;
  onMarkAsRead?: (id: string) => void;
  onDismiss?: (id: string) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className={`p-4 border-l-4 border-b border-border/30 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition ${getPriorityColor(notification.priority)}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">{getNotificationIcon(notification.type)}</span>
            <p className="font-semibold text-foreground text-sm">{notification.title}</p>
            {!notification.read && (
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
            )}
          </div>
          <p className="text-xs text-muted-foreground mb-1">{notification.description}</p>
          <p className="text-xs text-muted-foreground font-semibold">👤 {notification.contactName}</p>
        </div>

        <div className="flex items-center gap-1">
          {!notification.read && (
            <button
              onClick={() => onMarkAsRead?.(notification.id)}
              className="p-1 hover:bg-green-500/10 rounded transition"
              title="Marcar como leído"
            >
              <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
            </button>
          )}
          <button
            onClick={() => onDismiss?.(notification.id)}
            className="p-1 hover:bg-red-500/10 rounded transition"
            title="Descartar"
          >
            <X className="w-4 h-4 text-red-600 dark:text-red-400" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
