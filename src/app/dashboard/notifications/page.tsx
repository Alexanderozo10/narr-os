/**
 * @file notifications/page.tsx
 * @description Centro de notificaciones - Gestión centralizada de todas las notificaciones
 */

'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Check, Trash2 } from 'lucide-react';
import { ModulePage } from '@/components/ModulePage';
import { useAuth } from '@/hooks/useAuth';
import { useNotifications } from '@/hooks/notifications/useNotifications';
import { NotificationCard } from '@/components/notifications/NotificationCard';

type FilterType = 'all' | 'unread' | 'habits' | 'tasks' | 'finance' | 'calendar' | 'crm' | 'university';

export default function NotificationsPage() {
  const { user } = useAuth();
  const {
    notifications,
    unreadCount,
    isLoading,
    markAsRead,
    markAllAsRead,
    dismissNotification,
    dismissAll,
    getNotificationsByCategory,
  } = useNotifications(user?.id);

  const [filterType, setFilterType] = useState<FilterType>('all');

  // Filtrar notificaciones
  const filteredNotifications = useMemo(() => {
    let result = notifications;

    if (filterType === 'unread') {
      result = result.filter((n) => !n.is_read);
    } else if (filterType !== 'all') {
      result = result.filter((n) => n.category === filterType);
    }

    return result;
  }, [notifications, filterType]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  return (
    <ModulePage
      title="Centro de Notificaciones"
      description="Gestiona todas tus notificaciones en un solo lugar"
      icon="🔔"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <motion.div
            whileHover={{ scale: 1.02, y: -2 }}
            className="bg-gradient-to-br from-blue-500/15 to-cyan-500/15 border border-blue-400/40 rounded-xl p-4"
          >
            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
              No Leídas
            </p>
            <p className="text-3xl font-bold text-foreground">{unreadCount}</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02, y: -2 }}
            className="bg-gradient-to-br from-purple-500/15 to-pink-500/15 border border-purple-400/40 rounded-xl p-4"
          >
            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
              Total
            </p>
            <p className="text-3xl font-bold text-foreground">{notifications.length}</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02, y: -2 }}
            className="bg-gradient-to-br from-green-500/15 to-emerald-500/15 border border-green-400/40 rounded-xl p-4"
          >
            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
              Hábitos
            </p>
            <p className="text-3xl font-bold text-foreground">
              {getNotificationsByCategory('habits').length}
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02, y: -2 }}
            className="bg-gradient-to-br from-orange-500/15 to-amber-500/15 border border-orange-400/40 rounded-xl p-4"
          >
            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
              Tareas
            </p>
            <p className="text-3xl font-bold text-foreground">
              {getNotificationsByCategory('tasks').length}
            </p>
          </motion.div>
        </div>

        {/* Controles */}
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          {/* Filtros */}
          <div className="flex gap-2 flex-wrap">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilterType('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filterType === 'all'
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'bg-slate-700/30 text-slate-300 hover:bg-slate-700/50'
              }`}
            >
              Todas
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilterType('unread')}
              className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                filterType === 'unread'
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'bg-slate-700/30 text-slate-300 hover:bg-slate-700/50'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-current" />
              No Leídas ({unreadCount})
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilterType('habits')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filterType === 'habits'
                  ? 'bg-yellow-500 text-white shadow-lg'
                  : 'bg-slate-700/30 text-slate-300 hover:bg-slate-700/50'
              }`}
            >
              🎯 Hábitos
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilterType('tasks')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filterType === 'tasks'
                  ? 'bg-green-500 text-white shadow-lg'
                  : 'bg-slate-700/30 text-slate-300 hover:bg-slate-700/50'
              }`}
            >
              ✓ Tareas
            </motion.button>
          </div>

          {/* Acciones */}
          <div className="flex gap-2">
            {unreadCount > 0 && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={markAllAsRead}
                className="flex items-center gap-2 px-4 py-2 bg-green-500/30 hover:bg-green-500/40 text-green-400 rounded-lg transition-colors"
              >
                <Check className="w-4 h-4" />
                Marcar todo leído
              </motion.button>
            )}

            {notifications.length > 0 && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={dismissAll}
                className="flex items-center gap-2 px-4 py-2 bg-red-500/30 hover:bg-red-500/40 text-red-400 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Limpiar todo
              </motion.button>
            )}
          </div>
        </div>

        {/* Lista de notificaciones */}
        <motion.div variants={containerVariants} className="space-y-3">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border border-slate-600 border-t-blue-500" />
            </div>
          ) : filteredNotifications.length > 0 ? (
            <AnimatePresence>
              {filteredNotifications.map((notification) => (
                <NotificationCard
                  key={notification.id}
                  notification={notification}
                  onMarkAsRead={markAsRead}
                  onDismiss={dismissNotification}
                />
              ))}
            </AnimatePresence>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-12 text-center"
            >
              <Bell className="w-16 h-16 text-slate-600 mb-4 opacity-50" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {filterType === 'unread' ? 'Sin notificaciones por leer' : 'Sin notificaciones'}
              </h3>
              <p className="text-muted-foreground max-w-sm">
                {filterType === 'unread'
                  ? 'Todas tus notificaciones están leídas. ¡Estás al día!'
                  : 'No hay notificaciones en este momento. Mantente atento.'}
              </p>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </ModulePage>
  );
}
