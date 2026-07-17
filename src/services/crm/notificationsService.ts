/**
 * @file notificationsService.ts
 * @description Servicio para generar notificaciones del CRM
 */

import type { Contact } from './contactsService';
import type { CRMFollowup } from '@/types/crm';

export interface Notification {
  id: string;
  type: 'followup_due' | 'no_activity' | 'status_change' | 'overdue' | 'upcoming';
  title: string;
  description: string;
  contactId: string;
  contactName: string;
  priority: 'high' | 'medium' | 'low';
  timestamp: Date;
  read: boolean;
  actionUrl?: string;
}

export const notificationsService = {
  // Generar todas las notificaciones
  generateNotifications(contacts: Contact[], followups: CRMFollowup[]): Notification[] {
    const notifications: Notification[] = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // 1. Seguimientos vencidos (hace más de 24h)
    const overdueFollowups = followups.filter(f => {
      if (f.completed) return false;
      const scheduledDate = new Date(f.scheduled_date);
      const diffTime = today.getTime() - scheduledDate.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      return diffDays > 0;
    });

    overdueFollowups.forEach(followup => {
      const contact = contacts.find(c => c.id === (followup.contact_id || (followup as any).client_id));
      if (contact) {
        notifications.push({
          id: `overdue-${followup.id}`,
          type: 'overdue',
          title: '⚠️ Seguimiento Vencido',
          description: `Seguimiento pendiente desde ${new Date(followup.scheduled_date).toLocaleDateString('es-ES')}`,
          contactId: contact.id,
          contactName: contact.name,
          priority: 'high',
          timestamp: new Date(followup.scheduled_date),
          read: false,
        });
      }
    });

    // 2. Seguimientos próximos (hoy o mañana)
    const upcomingFollowups = followups.filter(f => {
      if (f.completed) return false;
      const scheduledDate = new Date(f.scheduled_date);
      const diffTime = scheduledDate.getTime() - today.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      return diffDays >= 0 && diffDays <= 1;
    });

    upcomingFollowups.forEach(followup => {
      const contact = contacts.find(c => c.id === (followup.contact_id || (followup as any).client_id));
      if (contact) {
        const scheduledDate = new Date(followup.scheduled_date);
        const isToday = scheduledDate.toDateString() === today.toDateString();
        
        notifications.push({
          id: `upcoming-${followup.id}`,
          type: 'upcoming',
          title: isToday ? '📅 Seguimiento Hoy' : '📅 Seguimiento Mañana',
          description: `${followup.type}: ${followup.notes || 'Sin notas'}`,
          contactId: contact.id,
          contactName: contact.name,
          priority: 'medium',
          timestamp: scheduledDate,
          read: false,
        });
      }
    });

    // 3. Contactos sin actividad en 7 días
    const inactiveContacts = contacts.filter(c => {
      if (c.deleted_at) return false;
      const lastContact = c.last_contact ? new Date(c.last_contact) : new Date(c.created_at);
      const diffTime = today.getTime() - lastContact.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      return diffDays >= 7 && !['won', 'lost'].includes(c.status);
    });

    inactiveContacts.forEach(contact => {
      notifications.push({
        id: `inactive-${contact.id}`,
        type: 'no_activity',
        title: '💤 Sin Actividad Reciente',
        description: `No hay actividad desde hace varios días. Estado: ${contact.status}`,
        contactId: contact.id,
        contactName: contact.name,
        priority: 'low',
        timestamp: new Date(),
        read: false,
      });
    });

    // Ordenar por prioridad y fecha
    return notifications.sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority];
      if (priorityDiff !== 0) return priorityDiff;
      return b.timestamp.getTime() - a.timestamp.getTime();
    });
  },

  // Contar notificaciones por tipo
  getNotificationCounts(notifications: Notification[]) {
    return {
      total: notifications.length,
      unread: notifications.filter(n => !n.read).length,
      high: notifications.filter(n => n.priority === 'high').length,
      overdue: notifications.filter(n => n.type === 'overdue').length,
      upcoming: notifications.filter(n => n.type === 'upcoming').length,
    };
  },

  // Obtener notificaciones por prioridad
  getByPriority(notifications: Notification[], priority: 'high' | 'medium' | 'low') {
    return notifications.filter(n => n.priority === priority);
  },
};
