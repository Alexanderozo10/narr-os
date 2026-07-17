/**
 * @file useNotifications.ts
 * @description Hook para manejar notificaciones del CRM
 */

import { useState, useMemo, useCallback } from 'react';
import { notificationsService } from '@/services/crm/notificationsService';
import type { Notification } from '@/services/crm/notificationsService';
import type { Contact } from '@/services/crm/contactsService';
import type { CRMFollowup } from '@/types/crm';

export function useNotifications(contacts: Contact[], followups: CRMFollowup[]) {
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set());
  const [readIds, setReadIds] = useState<Set<string>>(new Set());

  // Generar notificaciones (memoizado basado en contacts.length y followups.length)
  const notifications = useMemo(() => {
    const generated = notificationsService.generateNotifications(contacts, followups);
    // Filtrar las que han sido descartadas y marcar las leídas
    return generated
      .filter(n => !dismissedIds.has(n.id))
      .map(n => ({
        ...n,
        read: readIds.has(n.id)
      }));
  }, [contacts.length, followups.length, dismissedIds, readIds]);

  // Marcar como leído
  const markAsRead = useCallback((id: string) => {
    console.log('✅ Notificación marcada como leída:', id);
    setReadIds(prev => new Set([...prev, id]));
  }, []);

  // Descartar notificación
  const dismissNotification = useCallback((id: string) => {
    console.log('🗑️ Notificación descartada:', id);
    setDismissedIds(prev => new Set([...prev, id]));
  }, []);

  // Obtener estadísticas (memoizado)
  const stats = useMemo(() =>
    notificationsService.getNotificationCounts(notifications),
    [notifications]
  );

  return {
    notifications,
    markAsRead,
    dismissNotification,
    stats,
  };
}
