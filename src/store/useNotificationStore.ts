/**
 * @file useNotificationStore.ts
 * @description Store Zustand para manejar estado global de notificaciones
 */

import { create } from 'zustand';
import type { Notification } from '@/services/notifications/notificationService';

interface NotificationStoreState {
  // Estado
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
  error: string | null;

  // Acciones
  setNotifications: (notifications: Notification[]) => void;
  addNotification: (notification: Notification) => void;
  updateNotification: (id: string, updates: Partial<Notification>) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;

  // Acciones de lectura
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;

  // Acciones de descarte
  dismiss: (id: string) => void;
  dismissAll: () => void;

  // Control
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;

  // Computadas
  getUnreadNotifications: () => Notification[];
  getNotificationsByCategory: (category: string) => Notification[];
  getNotificationsByType: (type: string) => Notification[];
}

export const useNotificationStore = create<NotificationStoreState>((set, get) => ({
  // Estado inicial
  notifications: [],
  unreadCount: 0,
  isLoading: false,
  error: null,

  // Acciones básicas
  setNotifications: (notifications) => {
    const unreadCount = notifications.filter((n) => !n.is_read && !n.is_dismissed).length;
    set({ notifications, unreadCount });
  },

  addNotification: (notification) => {
    set((state) => {
      const updated = [notification, ...state.notifications];
      const unreadCount = updated.filter((n) => !n.is_read && !n.is_dismissed).length;
      return { notifications: updated, unreadCount };
    });
  },

  updateNotification: (id, updates) => {
    set((state) => {
      const updated = state.notifications.map((n) =>
        n.id === id ? { ...n, ...updates } : n
      );
      const unreadCount = updated.filter((n) => !n.is_read && !n.is_dismissed).length;
      return { notifications: updated, unreadCount };
    });
  },

  removeNotification: (id) => {
    set((state) => {
      const updated = state.notifications.filter((n) => n.id !== id);
      const unreadCount = updated.filter((n) => !n.is_read && !n.is_dismissed).length;
      return { notifications: updated, unreadCount };
    });
  },

  clearNotifications: () => {
    set({ notifications: [], unreadCount: 0 });
  },

  // Acciones de lectura
  markAsRead: (id) => {
    get().updateNotification(id, { is_read: true });
  },

  markAllAsRead: () => {
    set((state) => {
      const updated = state.notifications.map((n) => ({ ...n, is_read: true }));
      return { notifications: updated, unreadCount: 0 };
    });
  },

  // Acciones de descarte
  dismiss: (id) => {
    get().updateNotification(id, { is_dismissed: true });
  },

  dismissAll: () => {
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, is_dismissed: true })),
      unreadCount: 0,
    }));
  },

  // Control
  setIsLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),

  // Computadas
  getUnreadNotifications: () => {
    return get().notifications.filter((n) => !n.is_read && !n.is_dismissed);
  },

  getNotificationsByCategory: (category) => {
    return get().notifications.filter(
      (n) => n.category === category && !n.is_dismissed
    );
  },

  getNotificationsByType: (type) => {
    return get().notifications.filter((n) => n.type === type && !n.is_dismissed);
  },
}));
