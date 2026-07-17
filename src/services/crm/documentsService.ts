/**
 * @file documentsService.ts
 * @description CRUD service for CRM Documents
 */

import { createBrowserClient } from '@supabase/ssr';
import { CRMDocument } from '@/types/crm';

export const documentsService = {
  /**
   * Get all documents
   */
  async getAllDocuments(): Promise<CRMDocument[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { data, error } = await supabase
        .from('crm_documents')
        .select('*')
        .is('deleted_at', null)
        .order('uploaded_at', { ascending: false });

      if (error) {
        return [];
      }

      return data || [];
    } catch (error) {
      return [];
    }
  },

  /**
   * Get documents by client
   */
  async getDocumentsByClient(clientId: string): Promise<CRMDocument[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { data, error } = await supabase
        .from('crm_documents')
        .select('*')
        .eq('client_id', clientId)
        .is('deleted_at', null)
        .order('uploaded_at', { ascending: false });

      if (error) {
        return [];
      }

      return data || [];
    } catch (error) {
      return [];
    }
  },

  /**
   * Get document by ID
   */
  async getDocumentById(documentId: string): Promise<CRMDocument | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { data, error } = await supabase
        .from('crm_documents')
        .select('*')
        .eq('id', documentId)
        .is('deleted_at', null)
        .single();

      if (error) {
        return null;
      }

      return data;
    } catch (error) {
      return null;
    }
  },

  /**
   * Create new document
   */
  async createDocument(document: Omit<CRMDocument, 'id' | 'uploaded_at'>): Promise<CRMDocument | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { data, error } = await supabase
        .from('crm_documents')
        .insert([document])
        .select()
        .single();

      if (error) {
        return null;
      }

      return data;
    } catch (error) {
      return null;
    }
  },

  /**
   * Delete document (soft delete)
   */
  async deleteDocument(documentId: string): Promise<boolean> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { error } = await supabase
        .from('crm_documents')
        .update({ deleted_at: new Date().toISOString() })
        .eq('id', documentId);

      if (error) {
        return false;
      }

      return true;
    } catch (error) {
      return false;
    }
  },

  /**
   * Get documents by type
   */
  async getDocumentsByType(type: string): Promise<CRMDocument[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const { data, error } = await supabase
        .from('crm_documents')
        .select('*')
        .eq('type', type)
        .is('deleted_at', null)
        .order('uploaded_at', { ascending: false });

      if (error) {
        return [];
      }

      return data || [];
    } catch (error) {
      return [];
    }
  },
};
