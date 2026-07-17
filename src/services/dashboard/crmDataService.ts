/**
 * @file crmDataService.ts
 * @description Obtiene datos de CRM para el Dashboard
 */

import { supabase } from '@/lib/supabase-client';
import { CRMSummary } from '@/types/dashboard/dashboard.types';

export async function getCRMSummary(userId: string): Promise<CRMSummary> {
  try {
    // Obtener contactos
    const { data: contacts } = await supabase
      .from('contacts')
      .select('id, status, created_at')
      .eq('user_id', userId)
      .is('deleted_at', null);

    if (!contacts) {
      return getDefaultCRMSummary();
    }

    const activeClients = contacts.filter((c) => c.status === 'active').length;

    // Obtener seguimientos pendientes
    const { data: followUps } = await supabase
      .from('crm_followups')
      .select('id')
      .eq('user_id', userId)
      .eq('completed', false)
      .is('deleted_at', null);

    // Obtener reuniones programadas (del calendario)
    const { data: meetings } = await supabase
      .from('calendar_events')
      .select('id')
      .eq('user_id', userId)
      .eq('module', 'crm')
      .gte('start_time', new Date().toISOString())
      .is('deleted_at', null);

    // Clientes nuevos este mes
    const monthStart = new Date();
    monthStart.setDate(1);
    const newClients = contacts.filter((c) => {
      const createdAt = new Date(c.created_at);
      return createdAt >= monthStart;
    }).length;

    return {
      activeClients,
      pendingFollowUps: followUps?.length || 0,
      scheduledMeetings: meetings?.length || 0,
      newClients,
      monthlyRevenue: 0, // Se calcula desde finanzas
    };
  } catch (error) {
    return getDefaultCRMSummary();
  }
}

function getDefaultCRMSummary(): CRMSummary {
  return {
    activeClients: 0,
    pendingFollowUps: 0,
    scheduledMeetings: 0,
    newClients: 0,
    monthlyRevenue: 0,
  };
}
