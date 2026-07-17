/**
 * @file clientsService.ts
 * @description CRUD service for CRM Clients
 */

import { createBrowserClient } from '@supabase/ssr';
import { CRMClient, ClientStatus, ClientPriority } from '@/types/crm';

export const clientsService = {
  /**
   * Get all clients
   */
  async getAllClients(): Promise<CRMClient[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { data, error } = await supabase
        .from('crm_clients')
        .select('*')
        .is('deleted_at', null)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('❌ Error getting clients:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('❌ Error in getAllClients:', error);
      return [];
    }
  },

  /**
   * Get client by ID
   */
  async getClientById(clientId: string): Promise<CRMClient | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { data, error } = await supabase
        .from('crm_clients')
        .select('*')
        .eq('id', clientId)
        .is('deleted_at', null)
        .single();

      if (error) {
        console.error('❌ Error getting client:', error);
        return null;
      }

      return data;
    } catch (error) {
      console.error('❌ Error in getClientById:', error);
      return null;
    }
  },

  /**
   * Get clients by status
   */
  async getClientsByStatus(status: ClientStatus): Promise<CRMClient[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { data, error } = await supabase
        .from('crm_clients')
        .select('*')
        .eq('status', status)
        .is('deleted_at', null)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('❌ Error getting clients by status:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('❌ Error in getClientsByStatus:', error);
      return [];
    }
  },

  /**
   * Search clients by name, email, company, city
   */
  async searchClients(query: string): Promise<CRMClient[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { data, error } = await supabase
        .from('crm_clients')
        .select('*')
        .or(
          `name.ilike.%${query}%,email.ilike.%${query}%,company.ilike.%${query}%,city.ilike.%${query}%`
        )
        .is('deleted_at', null)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('❌ Error searching clients:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('❌ Error in searchClients:', error);
      return [];
    }
  },

  /**
   * Create new client
   */
  async createClient(client: Omit<CRMClient, 'id' | 'created_at' | 'updated_at'>): Promise<CRMClient | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { data, error } = await supabase
        .from('crm_clients')
        .insert([client])
        .select()
        .single();

      if (error) {
        console.error('❌ Error creating client:', error);
        return null;
      }

      return data;
    } catch (error) {
      console.error('❌ Error in createClient:', error);
      return null;
    }
  },

  /**
   * Update client
   */
  async updateClient(
    clientId: string,
    updates: Partial<CRMClient>
  ): Promise<CRMClient | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { data, error } = await supabase
        .from('crm_clients')
        .update({
          ...updates,
          updated_at: new Date().toISOString(),
        })
        .eq('id', clientId)
        .select()
        .single();

      if (error) {
        console.error('❌ Error updating client:', error);
        return null;
      }

      return data;
    } catch (error) {
      console.error('❌ Error in updateClient:', error);
      return null;
    }
  },

  /**
   * Delete client (soft delete)
   */
  async deleteClient(clientId: string): Promise<boolean> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { error } = await supabase
        .from('crm_clients')
        .update({ deleted_at: new Date().toISOString() })
        .eq('id', clientId);

      if (error) {
        console.error('❌ Error deleting client:', error);
        return false;
      }

      return true;
    } catch (error) {
      console.error('❌ Error in deleteClient:', error);
      return false;
    }
  },

  /**
   * Get clients by priority
   */
  async getClientsByPriority(priority: ClientPriority): Promise<CRMClient[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { data, error } = await supabase
        .from('crm_clients')
        .select('*')
        .eq('priority', priority)
        .is('deleted_at', null)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('❌ Error getting clients by priority:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('❌ Error in getClientsByPriority:', error);
      return [];
    }
  },

  /**
   * Get clients by city
   */
  async getClientsByCity(city: string): Promise<CRMClient[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { data, error } = await supabase
        .from('crm_clients')
        .select('*')
        .eq('city', city)
        .is('deleted_at', null)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('❌ Error getting clients by city:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('❌ Error in getClientsByCity:', error);
      return [];
    }
  },
};
