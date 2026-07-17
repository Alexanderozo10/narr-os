import { supabase } from '@/lib/supabase-client';
import { CRMFollowup } from '@/types/crm';
import { activityService } from './activityService'; // TEMP: Desactivado hasta arreglr tabla

export type Followup = CRMFollowup;

export const followupsService = {
  async getAllFollowups(): Promise<CRMFollowup[]> {
    try {
      const { data, error } = await supabase
        .from('crm_followups')
        .select('*')
        .is('deleted_at', null)
        .order('scheduled_date', { ascending: false });

      if (error) {
        console.error('Error getting all followups:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('Exception getting all followups:', error);
      return [];
    }
  },

  async getFollowupsByClient(clientId: string): Promise<CRMFollowup[]> {
    try {
      const { data, error } = await supabase
        .from('crm_followups')
        .select('*')
        .eq('contact_id', clientId)
        .is('deleted_at', null)
        .order('scheduled_date', { ascending: false });

      if (error) {
        console.error('Error getting followups by client:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('Exception getting followups by client:', error);
      return [];
    }
  },

  async getFollowupsByContactId(contactId: string): Promise<CRMFollowup[]> {
    try {
      const { data, error } = await supabase
        .from('crm_followups')
        .select('*')
        .eq('contact_id', contactId)
        .is('deleted_at', null)
        .order('scheduled_date', { ascending: false });

      if (error) {
        console.error('Error getting followups by contact:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('Exception getting followups by contact:', error);
      return [];
    }
  },

  async getFollowupById(id: string): Promise<CRMFollowup | null> {
    try {
      const { data, error } = await supabase
        .from('crm_followups')
        .select('*')
        .eq('id', id)
        .is('deleted_at', null)
        .single();

      if (error) {
        console.error('Error getting followup by id:', error);
        return null;
      }

      return data || null;
    } catch (error) {
      console.error('Exception getting followup by id:', error);
      return null;
    }
  },

  async getUpcomingFollowups(days: number): Promise<CRMFollowup[]> {
    try {
      const now = new Date();
      const futureDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
      const nowISO = now.toISOString().split('T')[0];
      const futureISO = futureDate.toISOString().split('T')[0];

      const { data, error } = await supabase
        .from('crm_followups')
        .select('*')
        .gte('scheduled_date', nowISO)
        .lte('scheduled_date', futureISO)
        .eq('completed', false)
        .is('deleted_at', null)
        .order('scheduled_date', { ascending: true });

      if (error) {
        console.error('Error getting upcoming followups:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('Exception getting upcoming followups:', error);
      return [];
    }
  },

  async getPendingFollowups(): Promise<CRMFollowup[]> {
    try {
      const { data, error } = await supabase
        .from('crm_followups')
        .select('*')
        .eq('completed', false)
        .is('deleted_at', null)
        .order('scheduled_date', { ascending: true });

      if (error) {
        console.error('Error getting pending followups:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('Exception getting pending followups:', error);
      return [];
    }
  },

  async createFollowup(followup: Omit<CRMFollowup, 'id' | 'created_at' | 'updated_at'>): Promise<CRMFollowup | null> {
    try {
      console.log('🔍 Datos a insertar:', JSON.stringify(followup, null, 2));

      const { data, error } = await supabase
        .from('crm_followups')
        .insert([followup])
        .select()
        .single();

      if (error) {
        console.error('❌ Error creating followup:', {
          code: error.code,
          message: error.message,
          details: error.details,
          hint: error.hint,
          fullError: error
        });
        return null;
      }

      console.log('✅ Followup creado:', data);

      // Registrar actividad de creación de seguimiento (no bloquear si falla)
      if (data) {
        try {
          await activityService.createActivity({
            client_id: data.contact_id,
            user_id: data.user_id,
            type: 'followup_created',
            description: `Seguimiento creado: ${data.type}`,
          });
        } catch (activityError) {
          console.warn('⚠️ No se pudo registrar actividad (no crítico):', activityError);
        }
      }

      return data;
    } catch (error) {
      console.error('❌ Exception creating followup:', error);
      return null;
    }
  },

  async updateFollowup(id: string, updates: Partial<CRMFollowup>): Promise<CRMFollowup | null> {
    try {
      const { data, error } = await supabase
        .from('crm_followups')
        .update({
          ...updates,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single();

      if (error) {
        console.error('Error updating followup:', error);
        return null;
      }

      return data;
    } catch (error) {
      console.error('Exception updating followup:', error);
      return null;
    }
  },

  async completeFollowup(id: string): Promise<CRMFollowup | null> {
    try {
      const { data, error } = await supabase
        .from('crm_followups')
        .update({
          completed: true,
          completed_date: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single();

      if (error) {
        console.error('Error completing followup:', error);
        return null;
      }

      // Registrar actividad de seguimiento completado (no bloquear si falla)
      if (data) {
        try {
          await activityService.createActivity({
            client_id: data.contact_id,
            user_id: data.user_id,
            type: 'followup_completed',
            description: `Seguimiento completado: ${data.type}`,
          });
        } catch (activityError) {
          console.warn('⚠️ No se pudo registrar actividad (no crítico):', activityError);
        }
      }

      return data;
    } catch (error) {
      console.error('Exception completing followup:', error);
      return null;
    }
  },

  async deleteFollowup(id: string): Promise<boolean> {
    try {
      // Obtener seguimiento antes de eliminar (query directa)
      const { data: followupToDelete } = await supabase
        .from('crm_followups')
        .select('*')
        .eq('id', id)
        .is('deleted_at', null)
        .single();

      const { error } = await supabase
        .from('crm_followups')
        .update({ deleted_at: new Date().toISOString() })
        .eq('id', id);

      if (error) {
        console.error('Error deleting followup:', error);
        return false;
      }

      // Registrar eliminación de seguimiento (no bloquear si falla)
      if (followupToDelete) {
        try {
          await activityService.createActivity({
            client_id: followupToDelete.contact_id,
            user_id: followupToDelete.user_id,
            type: 'deleted',
            description: `Seguimiento eliminado: ${followupToDelete.type}`,
          });
        } catch (activityError) {
          console.warn('⚠️ No se pudo registrar eliminación (no crítico):', activityError);
        }
      }

      return true;
    } catch (error) {
      console.error('Exception deleting followup:', error);
      return false;
    }
  },
};
