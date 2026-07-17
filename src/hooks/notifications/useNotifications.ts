/**
 * @file useNotifications.ts
 * @description Hook para manejar notificaciones con integración de servicio y store
 */

import { useEffect, useCallback } from 'react';
import { useNotificationStore } from '@/store/useNotificationStore';
import * as notificationService from '@/services/notifications/notificationService';
import type { NotificationType, NotificationCategory, Notification } from '@/services/notifications/notificationService';

export interface UseNotificationsReturn {
  // Estado
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
  error: string | null;

  // Acciones
  createNotification: (data: {
    type: NotificationType;
    title: string;
    message?: string;
    category: NotificationCategory;
    related_id?: string;
    action_url?: string;
  }) => Promise<void>;

  // Control de lectura
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;

  // Control de descarte
  dismissNotification: (id: string) => Promise<void>;
  dismissAll: () => Promise<void>;

  // Obtener datos
  loadNotifications: () => Promise<void>;
  getUnreadNotifications: () => Notification[];
  getNotificationsByCategory: (category: NotificationCategory) => Notification[];
}

export function useNotifications(userId?: string): UseNotificationsReturn {
  const {
    notifications,
    unreadCount,
    isLoading,
    error,
    setNotifications,
    addNotification,
    updateNotification,
    removeNotification,
    setIsLoading,
    setError,
    getUnreadNotifications,
    getNotificationsByCategory,
  } = useNotificationStore();

  /**
   * Cargar notificaciones desde la BD
   */
  const loadNotifications = useCallback(async () => {
    if (!userId) {
      console.warn('⚠️ userId no disponible');
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      console.log('📥 Cargando notificaciones para usuario:', userId);
      const data = await notificationService.getNotifications(userId);

      setNotifications(data);
      console.log('✅ Notificaciones cargadas:', data.length);
    } catch (err: any) {
      const errorMsg = err?.message || 'Error cargando notificaciones';
      setError(errorMsg);
      console.error('❌ Error en loadNotifications:', errorMsg);
    } finally {
      setIsLoading(false);
    }
  }, [userId, setNotifications, setIsLoading, setError]);

  /**
   * Cargar notificaciones al montar (solo si hay userId)
   */
  useEffect(() => {
    if (userId) {
      loadNotifications();

      // Recargar cada 10 segundos (polling)
      const interval = setInterval(loadNotifications, 10000);

      return () => clearInterval(interval);
    }
  }, [userId, loadNotifications]);

  /**
   * Crear una notificación
   */
  const createNotification = useCallback(
    async (data: {
      type: NotificationType;
      title: string;
      message?: string;
      category: NotificationCategory;
      related_id?: string;
      action_url?: string;
    }) => {
      if (!userId) {
        console.warn('⚠️ userId no disponible');
        return;
      }

      try {
        setError(null);
        console.log('📨 Creando notificación:', data.title);

        const notification = await notificationService.createNotification(userId, data);

        if (notification) {
          addNotification(notification);
          console.log('✅ Notificación creada y añadida al estado');
        }
      } catch (err: any) {
        const errorMsg = err?.message || 'Error creando notificación';
        setError(errorMsg);
        console.error('❌ Error en createNotification:', errorMsg);
      }
    },
    [userId, addNotification, setError]
  );

  /**
   * Marcar como leída
   */
  const markAsRead = useCallback(
    async (id: string) => {
      try {
        setError(null);
        const success = await notificationService.markAsRead(id);

        if (success) {
          updateNotification(id, { is_read: true });
          console.log('✅ Marcada como leída');
        }
      } catch (err: any) {
        const errorMsg = err?.message || 'Error marcando como leída';
        setError(errorMsg);
        console.error('❌ Error en markAsRead:', errorMsg);
      }
    },
    [updateNotification, setError]
  );

  /**
   * Marcar todas como leídas
   */
  const markAllAsRead = useCallback(async () => {
    if (!userId) {
      console.warn('⚠️ userId no disponible');
      return;
    }

    try {
      setError(null);
      const success = await notificationService.markAllAsRead(userId);

      if (success) {
        // Marcar todas en el estado local
        notifications.forEach((n) => {
          updateNotification(n.id, { is_read: true });
        });
        console.log('✅ Todas marcadas como leídas');
      }
    } catch (err: any) {
      const errorMsg = err?.message || 'Error marcando todas';
      setError(errorMsg);
      console.error('❌ Error en markAllAsRead:', errorMsg);
    }
  }, [userId, notifications, updateNotification, setError]);

  /**
   * Descartar notificación
   */
  const dismissNotification = useCallback(
    async (id: string) => {
      try {
        setError(null);
        const success = await notificationService.dismissNotification(id);

        if (success) {
          removeNotification(id);
          console.log('✅ Notificación descartada');
        }
      } catch (err: any) {
        const errorMsg = err?.message || 'Error descartando notificación';
        setError(errorMsg);
        console.error('❌ Error en dismissNotification:', errorMsg);
      }
    },
    [removeNotification, setError]
  );

  /**
   * Descartar todas
   */
  const dismissAll = useCallback(async () => {
    if (!userId) {
      console.warn('⚠️ userId no disponible');
      return;
    }

    try {
      setError(null);
      const success = await notificationService.dismissAllNotifications(userId);

      if (success) {
        // Marcar todas como descartadas en el estado local
        notifications.forEach((n) => {
          removeNotification(n.id);
        });
        console.log('✅ Todas las notificaciones descartadas');
      }
    } catch (err: any) {
      const errorMsg = err?.message || 'Error descartando todas';
      setError(errorMsg);
      console.error('❌ Error en dismissAll:', errorMsg);
    }
  }, [userId, notifications, removeNotification, setError]);

  return {
    notifications,
    unreadCount,
    isLoading,
    error,
    createNotification,
    markAsRead,
    markAllAsRead,
    dismissNotification,
    dismissAll,
    loadNotifications,
    getUnreadNotifications,
    getNotificationsByCategory,
  };
}
