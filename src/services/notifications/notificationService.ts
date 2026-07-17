/**
 * @file notificationService.ts
 * @description Servicio para gestionar notificaciones en Supabase
 */

import { supabase } from '@/lib/supabase-client';

export type NotificationType = 'reminder' | 'milestone' | 'progress' | 'achievement' | 'alert';
export type NotificationCategory = 'habits' | 'tasks' | 'finance' | 'calendar' | 'crm' | 'university' | 'general';

export interface Notification {
  id: string;
  user_id: string;
  type: NotificationType;
  title: string;
  message?: string;
  category: NotificationCategory;
  related_id?: string;
  is_read: boolean;
  is_dismissed: boolean;
  action_url?: string;
  created_at: string;
  updated_at: string;
  expires_at?: string;
}

/**
 * Crear una notificación (usa API)
 */
export async function createNotification(
  userId: string,
  data: {
    type: NotificationType;
    title: string;
    message?: string;
    category: NotificationCategory;
    related_id?: string;
    action_url?: string;
    expires_at?: string;
  }
): Promise<Notification | null> {
  try {
    console.log('📨 Creando notificación (vía API):', data.title);

    const response = await fetch('/api/notifications', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type: data.type,
        title: data.title,
        message: data.message,
        category: data.category,
        related_id: data.related_id,
        action_url: data.action_url,
        expires_at: data.expires_at,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('❌ Error en API:', errorData.error);
      throw new Error(errorData.error);
    }

    const result = await response.json();
    console.log('✅ Notificación creada:', result.data?.id);
    return result.data || null;
  } catch (error: any) {
    console.error('❌ Error en createNotification:', error?.message);
    return null;
  }
}

/**
 * Obtener notificaciones del usuario (usa API en lugar de acceso directo)
 */
export async function getNotifications(userId: string, limit: number = 50): Promise<Notification[]> {
  try {
    console.log('📥 Obteniendo notificaciones (vía API)');

    const response = await fetch('/api/notifications', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('❌ Error en API:', errorData.error);
      return [];
    }

    const result = await response.json();
    console.log('✅ Notificaciones obtenidas:', result.count);

    return result.data || [];
  } catch (error: any) {
    console.error('❌ Error en getNotifications:', error?.message);
    return [];
  }
}

/**
 * Obtener notificaciones no leídas
 */
export async function getUnreadNotifications(userId: string): Promise<Notification[]> {
  try {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .eq('is_read', false)
      .eq('is_dismissed', false)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('❌ Error obteniendo notificaciones no leídas:', error.message);
      return [];
    }

    console.log('📬 Notificaciones no leídas:', data?.length || 0);
    return data || [];
  } catch (error: any) {
    console.error('❌ Error en getUnreadNotifications:', error?.message);
    return [];
  }
}

/**
 * Marcar notificación como leída (usa API)
 */
export async function markAsRead(notificationId: string): Promise<boolean> {
  try {
    const response = await fetch(`/api/notifications?id=${notificationId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        is_read: true,
        updated_at: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('❌ Error en API:', errorData.error);
      return false;
    }

    console.log('✅ Notificación marcada como leída');
    return true;
  } catch (error: any) {
    console.error('❌ Error en markAsRead:', error?.message);
    return false;
  }
}

/**
 * Marcar todas las notificaciones como leídas
 */
export async function markAllAsRead(userId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true, updated_at: new Date().toISOString() })
      .eq('user_id', userId)
      .eq('is_read', false);

    if (error) {
      console.error('❌ Error marcando todas como leídas:', error.message);
      return false;
    }

    console.log('✅ Todas las notificaciones marcadas como leídas');
    return true;
  } catch (error: any) {
    console.error('❌ Error en markAllAsRead:', error?.message);
    return false;
  }
}

/**
 * Descartar (dismissar) una notificación (usa API)
 */
export async function dismissNotification(notificationId: string): Promise<boolean> {
  try {
    const response = await fetch(`/api/notifications?id=${notificationId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('❌ Error en API:', errorData.error);
      return false;
    }

    console.log('✅ Notificación descartada');
    return true;
  } catch (error: any) {
    console.error('❌ Error en dismissNotification:', error?.message);
    return false;
  }
}

/**
 * Descartar todas las notificaciones
 */
export async function dismissAllNotifications(userId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('notifications')
      .update({ is_dismissed: true, updated_at: new Date().toISOString() })
      .eq('user_id', userId)
      .eq('is_dismissed', false);

    if (error) {
      console.error('❌ Error descartando todas:', error.message);
      return false;
    }

    console.log('✅ Todas las notificaciones descartadas');
    return true;
  } catch (error: any) {
    console.error('❌ Error en dismissAllNotifications:', error?.message);
    return false;
  }
}

/**
 * Eliminar una notificación
 */
export async function deleteNotification(notificationId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('notifications')
      .delete()
      .eq('id', notificationId);

    if (error) {
      console.error('❌ Error eliminando notificación:', error.message);
      return false;
    }

    console.log('✅ Notificación eliminada');
    return true;
  } catch (error: any) {
    console.error('❌ Error en deleteNotification:', error?.message);
    return false;
  }
}

/**
 * Obtener notificaciones por categoría
 */
export async function getNotificationsByCategory(
  userId: string,
  category: NotificationCategory
): Promise<Notification[]> {
  try {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .eq('category', category)
      .eq('is_dismissed', false)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('❌ Error obteniendo notificaciones por categoría:', error.message);
      return [];
    }

    return data || [];
  } catch (error: any) {
    console.error('❌ Error en getNotificationsByCategory:', error?.message);
    return [];
  }
}

/**
 * Limpiar notificaciones expiradas
 */
export async function cleanupExpiredNotifications(userId: string): Promise<number> {
  try {
    const now = new Date().toISOString();

    const { data, error } = await supabase
      .from('notifications')
      .delete()
      .eq('user_id', userId)
      .lt('expires_at', now);

    if (error) {
      console.error('❌ Error limpiando notificaciones expiradas:', error.message);
      return 0;
    }

    console.log('🧹 Notificaciones expiradas eliminadas');
    return 0;
  } catch (error: any) {
    console.error('❌ Error en cleanupExpiredNotifications:', error?.message);
    return 0;
  }
}
