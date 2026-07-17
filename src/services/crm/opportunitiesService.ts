/**
 * @file opportunitiesService.ts
 * @description CRUD service for CRM Opportunities
 */

import { createBrowserClient } from '@supabase/ssr';
import { CRMOpportunity, OpportunityStatus } from '@/types/crm';

export const opportunitiesService = {
  /**
   * Get all opportunities
   */
  async getAllOpportunities(): Promise<CRMOpportunity[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { data, error } = await supabase
        .from('crm_opportunities')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('❌ Error getting opportunities:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('❌ Error in getAllOpportunities:', error);
      return [];
    }
  },

  /**
   * Get opportunity by ID
   */
  async getOpportunityById(opportunityId: string): Promise<CRMOpportunity | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { data, error } = await supabase
        .from('crm_opportunities')
        .select('*')
        .eq('id', opportunityId)
        .single();

      if (error) {
        console.error('❌ Error getting opportunity:', error);
        return null;
      }

      return data;
    } catch (error) {
      console.error('❌ Error in getOpportunityById:', error);
      return null;
    }
  },

  /**
   * Get opportunities by client
   */
  async getOpportunitiesByClientId(clientId: string): Promise<CRMOpportunity[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { data, error } = await supabase
        .from('crm_opportunities')
        .select('*')
        .eq('client_id', clientId)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('❌ Error getting opportunities by client:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('❌ Error in getOpportunitiesByClientId:', error);
      return [];
    }
  },

  /**
   * Get opportunities by status
   */
  async getOpportunitiesByStatus(status: OpportunityStatus): Promise<CRMOpportunity[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { data, error } = await supabase
        .from('crm_opportunities')
        .select('*')
        .eq('status', status)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('❌ Error getting opportunities by status:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('❌ Error in getOpportunitiesByStatus:', error);
      return [];
    }
  },

  /**
   * Create new opportunity
   */
  async createOpportunity(
    opportunity: Omit<CRMOpportunity, 'id' | 'created_at' | 'updated_at'>
  ): Promise<CRMOpportunity | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const weighted_value = opportunity.value * (opportunity.probability / 100);

      const { data, error } = await supabase
        .from('crm_opportunities')
        .insert([{ ...opportunity, weighted_value }])
        .select()
        .single();

      if (error) {
        console.error('❌ Error creating opportunity:', error);
        return null;
      }

      return data;
    } catch (error) {
      console.error('❌ Error in createOpportunity:', error);
      return null;
    }
  },

  /**
   * Update opportunity
   */
  async updateOpportunity(
    opportunityId: string,
    updates: Partial<CRMOpportunity>
  ): Promise<CRMOpportunity | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      // Recalculate weighted value if needed
      let updateData = { ...updates };
      if (updates.value !== undefined || updates.probability !== undefined) {
        const { data: current } = await supabase
          .from('crm_opportunities')
          .select('value, probability')
          .eq('id', opportunityId)
          .single();

        const value = updates.value ?? current?.value ?? 0;
        const probability = updates.probability ?? current?.probability ?? 0;
        updateData.weighted_value = value * (probability / 100);
      }

      const { data, error } = await supabase
        .from('crm_opportunities')
        .update({
          ...updateData,
          updated_at: new Date().toISOString(),
        })
        .eq('id', opportunityId)
        .select()
        .single();

      if (error) {
        console.error('❌ Error updating opportunity:', error);
        return null;
      }

      return data;
    } catch (error) {
      console.error('❌ Error in updateOpportunity:', error);
      return null;
    }
  },

  /**
   * Delete opportunity
   */
  async deleteOpportunity(opportunityId: string): Promise<boolean> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { error } = await supabase
        .from('crm_opportunities')
        .delete()
        .eq('id', opportunityId);

      if (error) {
        console.error('❌ Error deleting opportunity:', error);
        return false;
      }

      return true;
    } catch (error) {
      console.error('❌ Error in deleteOpportunity:', error);
      return false;
    }
  },

  /**
   * Get active opportunities
   */
  async getActiveOpportunities(): Promise<CRMOpportunity[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { data, error } = await supabase
        .from('crm_opportunities')
        .select('*')
        .neq('status', OpportunityStatus.WON)
        .neq('status', OpportunityStatus.LOST)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('❌ Error getting active opportunities:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('❌ Error in getActiveOpportunities:', error);
      return [];
    }
  },

  /**
   * Calculate total value of opportunities
   */
  async getTotalValue(): Promise<number> {
    try {
      const opportunities = await this.getAllOpportunities();
      return opportunities.reduce((sum, opp) => sum + opp.value, 0);
    } catch (error) {
      console.error('❌ Error in getTotalValue:', error);
      return 0;
    }
  },

  /**
   * Calculate weighted value (sum of value * probability)
   */
  async getWeightedValue(): Promise<number> {
    try {
      const opportunities = await this.getAllOpportunities();
      return opportunities.reduce((sum, opp) => sum + (opp.weighted_value || 0), 0);
    } catch (error) {
      console.error('❌ Error in getWeightedValue:', error);
      return 0;
    }
  },
};
