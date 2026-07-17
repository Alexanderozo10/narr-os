/**
 * @file activityService.ts
 * @description Service for CRM Activity/Audit trail
 */

import { supabase } from '@/lib/supabase-client';
import { CRMActivity } from '@/types/crm';

export const activityService = {
  /**
   * Get all activities
   */
  async getAllActivities(): Promise<CRMActivity[]> {
    try {
      const { data, error } = await supabase
        .from('crm_activity')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error getting all activities:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('Exception getting all activities:', error);
      return [];
    }
  },

  /**
   * Get activities by client
   */
  async getActivitiesByClient(clientId: string): Promise<CRMActivity[]> {
    try {
      const { data, error } = await supabase
        .from('crm_activity')
        .select('*')
        .eq('client_id', clientId)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error getting activities by client:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('Exception getting activities by client:', error);
      return [];
    }
  },

  /**
   * Get activity by ID
   */
  async getActivityById(activityId: string): Promise<CRMActivity | null> {
    try {
      const { data, error } = await supabase
        .from('crm_activity')
        .select('*')
        .eq('id', activityId)
        .single();

      if (error) {
        console.error('Error getting activity by id:', error);
        return null;
      }

      return data;
    } catch (error) {
      console.error('Exception getting activity by id:', error);
      return null;
    }
  },

  /**
   * Create new activity (audit trail)
   */
  async createActivity(activity: Omit<CRMActivity, 'id' | 'created_at'>): Promise<CRMActivity | null> {
    try {
      console.log('📝 Intentando crear actividad con datos:', JSON.stringify(activity, null, 2));

      // Validar que todos los campos requeridos estén presentes
      if (!activity.client_id || !activity.user_id || !activity.type || !activity.description) {
        console.error('❌ Campos faltantes en actividad:', {
          client_id: activity.client_id ? '✅' : '❌ FALTA',
          user_id: activity.user_id ? '✅' : '❌ FALTA',
          type: activity.type ? '✅' : '❌ FALTA',
          description: activity.description ? '✅' : '❌ FALTA'
        });
        return null;
      }

      const { data, error } = await supabase
        .from('crm_activity')
        .insert([activity])
        .select()
        .single();

      if (error) {
        console.error('❌ Error creando actividad:', {
          message: error.message,
          code: error.code,
          details: error.details,
          hint: error.hint,
          status: error.status,
          activity: activity
        });
        return null;
      }

      console.log('✅ Actividad creada:', data);
      return data;
    } catch (error) {
      console.error('❌ Exception creating activity:', error);
      return null;
    }
  },

  /**
   * Get activities by type
   */
  async getActivitiesByType(type: string): Promise<CRMActivity[]> {
    try {
      const { data, error } = await supabase
        .from('crm_activity')
        .select('*')
        .eq('type', type)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error getting activities by type:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('Exception getting activities by type:', error);
      return [];
    }
  },

  /**
   * Get recent activities
   */
  async getRecentActivities(limit: number = 20): Promise<CRMActivity[]> {
    try {
      const { data, error } = await supabase
        .from('crm_activity')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) {
        console.error('Error getting recent activities:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('Exception getting recent activities:', error);
      return [];
    }
  },

  /**
   * Get activities for a client in a date range
   */
  async getActivitiesByDateRange(
    clientId: string,
    startDate: string,
    endDate: string
  ): Promise<CRMActivity[]> {
    try {
      const { data, error } = await supabase
        .from('crm_activity')
        .select('*')
        .eq('client_id', clientId)
        .gte('created_at', startDate)
        .lte('created_at', endDate)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error getting activities by date range:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('Exception getting activities by date range:', error);
      return [];
    }
  },
};
