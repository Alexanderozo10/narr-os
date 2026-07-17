/**
 * @file knowledgeHubDataService.ts
 * @description Obtiene datos de Knowledge Hub para el Dashboard
 */

import { supabase } from '@/lib/supabase-client';
import { KnowledgeHubSummary } from '@/types/dashboard/dashboard.types';

export async function getKnowledgeHubSummary(userId: string): Promise<KnowledgeHubSummary> {
  try {
    // Obtener notas recientes
    const { data: notes } = await supabase
      .from('notes')
      .select('id, title, created_at')
      .eq('user_id', userId)
      .is('deleted_at', null)
      .order('created_at', { ascending: false })
      .limit(3);

    // Obtener documentos recientes
    const { data: documents } = await supabase
      .from('documents')
      .select('id, title, created_at')
      .eq('user_id', userId)
      .is('deleted_at', null)
      .order('created_at', { ascending: false })
      .limit(3);

    // Totales
    const { data: allNotes } = await supabase
      .from('notes')
      .select('id')
      .eq('user_id', userId)
      .is('deleted_at', null);

    const { data: allDocuments } = await supabase
      .from('documents')
      .select('id')
      .eq('user_id', userId)
      .is('deleted_at', null);

    return {
      recentNotes: notes
        ? notes.map((n) => ({
            id: n.id,
            title: n.title,
            createdAt: new Date(n.created_at),
          }))
        : [],
      recentDocuments: documents
        ? documents.map((d) => ({
            id: d.id,
            title: d.title,
            createdAt: new Date(d.created_at),
          }))
        : [],
      recentNotes2: notes
        ? notes.map((n) => ({
            id: n.id,
            title: n.title,
            createdAt: new Date(n.created_at),
          }))
        : [],
      totalNotes: allNotes?.length || 0,
      totalDocuments: allDocuments?.length || 0,
    };
  } catch (error) {
    return getDefaultKnowledgeHubSummary();
  }
}

function getDefaultKnowledgeHubSummary(): KnowledgeHubSummary {
  return {
    recentNotes: [],
    recentDocuments: [],
    recentNotes2: [],
    totalNotes: 0,
    totalDocuments: 0,
  };
}
