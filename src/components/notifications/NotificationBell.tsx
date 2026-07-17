/**
 * @file NotificationBell.tsx
 * @description Icono de campana con contador de notificaciones no leídas
 */

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useNotifications } from '@/hooks/notifications/useNotifications';

export function NotificationBell() {
  const { user } = useAuth();
  const { unreadCount, notifications } = useNotifications(user?.id);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isClient, setIsClient] = useState(false);

  // Asegurar que el componente se renderiza en el cliente
  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="p-2">
        <Bell className="w-6 h-6 text-slate-300" />
      </div>
    );
  }

  const recentNotifications = notifications.slice(0, 5);

  return (
    <div className="relative">
      {/* Botón de campana */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowDropdown(!showDropdown)}
        className="relative p-2 hover:bg-slate-700/30 rounded-lg transition-colors"
        title="Notificaciones"
      >
        <Bell className="w-6 h-6 text-slate-300 hover:text-white" />

        {/* Badge con contador */}
        {unreadCount > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </motion.div>
        )}
      </motion.button>

      {/* Dropdown */}
      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-12 right-0 w-80 bg-slate-800 rounded-lg shadow-2xl border border-slate-700 z-50"
          >
            {/* Header */}
            <div className="p-4 border-b border-slate-700 flex justify-between items-center">
              <h3 className="font-bold text-white">Notificaciones</h3>
              <Link href="/dashboard/notifications">
                <span className="text-xs text-blue-400 hover:text-blue-300 cursor-pointer">
                  Ver todas
                </span>
              </Link>
            </div>

            {/* Lista de notificaciones */}
            <div className="max-h-96 overflow-y-auto">
              {recentNotifications.length > 0 ? (
                <div className="space-y-1 p-2">
                  {recentNotifications.map((notif) => (
                    <motion.div
                      key={notif.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`p-3 rounded-lg cursor-pointer transition-all ${
                        notif.is_read
                          ? 'bg-slate-700/30 hover:bg-slate-700/50'
                          : 'bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30'
                      }`}
                      onClick={() => setShowDropdown(false)}
                    >
                      <div className="flex gap-2">
                        {/* Icono por tipo */}
                        <div className="text-lg flex-shrink-0 mt-0.5">
                          {notif.type === 'reminder' && '🔔'}
                          {notif.type === 'milestone' && '🎯'}
                          {notif.type === 'progress' && '📊'}
                          {notif.type === 'achievement' && '🏆'}
                          {notif.type === 'alert' && '⚠️'}
                        </div>

                        {/* Contenido */}
                        <div className="flex-1">
                          <p className="font-semibold text-sm text-white line-clamp-1">
                            {notif.title}
                          </p>
                          {notif.message && (
                            <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                              {notif.message}
                            </p>
                          )}
                          <p className="text-xs text-slate-500 mt-1">
                            {new Date(notif.created_at).toLocaleDateString('es-ES', {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </p>
                        </div>

                        {/* Indicador no leído */}
                        {!notif.is_read && (
                          <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0 mt-2" />
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-slate-400">
                  <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No hay notificaciones</p>
                </div>
              )}
            </div>

            {/* Footer */}
            {notifications.length > 0 && (
              <div className="p-2 border-t border-slate-700 text-center">
                <Link href="/dashboard/notifications">
                  <span className="text-xs text-slate-400 hover:text-white cursor-pointer">
                    Ver centro de notificaciones →
                  </span>
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
