/**
 * @file NotificationBellSimple.tsx
 * @description Botón de notificaciones simple con contador real
 */

'use client';

import Link from 'next/link';
import { Bell } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import { useNotifications } from '@/hooks/notifications/useNotifications';

export function NotificationBellSimple() {
  const { user } = useAuth();
  const { unreadCount, notifications } = useNotifications(user?.id);

  console.log('🔔 NotificationBell - unreadCount:', unreadCount);
  console.log('🔔 NotificationBell - total notifications:', notifications.length);
  console.log('🔔 NotificationBell - notifications:', notifications);

  return (
    <Link href="/dashboard/notifications">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative p-2 hover:bg-slate-700/30 rounded-lg transition-colors"
        title="Centro de Notificaciones"
      >
        <Bell className="w-6 h-6 text-slate-300 hover:text-white" />

        {/* Badge con contador real */}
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
    </Link>
  );
}
