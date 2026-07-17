'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { notesService, type Note } from '@/services/knowledge-hub/notesService'
import { documentsService, type Document } from '@/services/knowledge-hub/documentsService'

/**
 * Hook principal para gestionar el Centro de Conocimiento
 * Integra: Notas y Documentos
 * Con caching automático via React Query
 */
export function useKnowledgeHub() {
  const queryClient = useQueryClient()

  // =====================
  // QUERIES - NOTAS
  // =====================

  const {
    data: notes = [],
    isLoading: notesLoading,
    error: notesError,
  } = useQuery({
    queryKey: ['knowledge-hub', 'notes'],
    queryFn: notesService.getAllNotes,
    staleTime: 1000 * 60 * 5,
  })

  /**
   * Notas fijadas
   */
  const {
    data: pinnedNotes = [],
    isLoading: pinnedNotesLoading,
  } = useQuery({
    queryKey: ['knowledge-hub', 'notes', 'pinned'],
    queryFn: notesService.getPinnedNotes,
    staleTime: 1000 * 60 * 5,
  })

  /**
   * Todas las etiquetas de notas
   */
  const { data: noteTags = [] } = useQuery({
    queryKey: ['knowledge-hub', 'notes', 'tags'],
    queryFn: notesService.getAllTags,
    staleTime: 1000 * 60 * 5,
  })

  /**
   * Obtener notas por etiqueta
   */
  const useNotesByTag = (tag: string) => {
    return useQuery({
      queryKey: ['knowledge-hub', 'notes', 'tag', tag],
      queryFn: () => notesService.getNotesByTag(tag),
      enabled: !!tag,
      staleTime: 1000 * 60 * 5,
    })
  }

  /**
   * Obtener notas por color
   */
  const useNotesByColor = (color: string) => {
    return useQuery({
      queryKey: ['knowledge-hub', 'notes', 'color', color],
      queryFn: () => notesService.getNotesByColor(color),
      enabled: !!color,
      staleTime: 1000 * 60 * 5,
    })
  }

  // =====================
  // QUERIES - DOCUMENTOS
  // =====================

  const {
    data: documents = [],
    isLoading: documentsLoading,
    error: documentsError,
  } = useQuery({
    queryKey: ['knowledge-hub', 'documents'],
    queryFn: documentsService.getAllDocuments,
    staleTime: 1000 * 60 * 5,
  })

  /**
   * Espacio total usado
   */
  const { data: totalStorageUsed = 0 } = useQuery({
    queryKey: ['knowledge-hub', 'documents', 'totalStorage'],
    queryFn: documentsService.getTotalStorageUsed,
    staleTime: 1000 * 60 * 5,
  })

  /**
   * Todas las categorías de documentos
   */
  const { data: documentCategories = [] } = useQuery({
    queryKey: ['knowledge-hub', 'documents', 'categories'],
    queryFn: documentsService.getAllCategories,
    staleTime: 1000 * 60 * 5,
  })

  /**
   * Todas las etiquetas de documentos
   */
  const { data: documentTags = [] } = useQuery({
    queryKey: ['knowledge-hub', 'documents', 'tags'],
    queryFn: documentsService.getAllTags,
    staleTime: 1000 * 60 * 5,
  })

  /**
   * Obtener documentos por categoría
   */
  const useDocumentsByCategory = (category: string) => {
    return useQuery({
      queryKey: ['knowledge-hub', 'documents', 'category', category],
      queryFn: () => documentsService.getDocumentsByCategory(category),
      enabled: !!category,
      staleTime: 1000 * 60 * 5,
    })
  }

  /**
   * Obtener documentos por tipo
   */
  const useDocumentsByType = (fileType: string) => {
    return useQuery({
      queryKey: ['knowledge-hub', 'documents', 'type', fileType],
      queryFn: () => documentsService.getDocumentsByType(fileType),
      enabled: !!fileType,
      staleTime: 1000 * 60 * 5,
    })
  }

  /**
   * Obtener documentos por etiqueta
   */
  const useDocumentsByTag = (tag: string) => {
    return useQuery({
      queryKey: ['knowledge-hub', 'documents', 'tag', tag],
      queryFn: () => documentsService.getDocumentsByTag(tag),
      enabled: !!tag,
      staleTime: 1000 * 60 * 5,
    })
  }

  // =====================
  // MUTATIONS - NOTAS
  // =====================

  const createNoteMutation = useMutation({
    mutationFn: notesService.createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['knowledge-hub', 'notes'] })
      queryClient.invalidateQueries({ queryKey: ['knowledge-hub', 'notes', 'tags'] })
      queryClient.invalidateQueries({ queryKey: ['knowledge-hub', 'notes', 'pinned'] })
    },
  })

  const updateNoteMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Note> }) =>
      notesService.updateNote(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['knowledge-hub', 'notes'] })
      queryClient.invalidateQueries({ queryKey: ['knowledge-hub', 'notes', 'tags'] })
    },
  })

  const togglePinMutation = useMutation({
    mutationFn: notesService.togglePin,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['knowledge-hub', 'notes'] })
      queryClient.invalidateQueries({ queryKey: ['knowledge-hub', 'notes', 'pinned'] })
    },
  })

  const deleteNoteMutation = useMutation({
    mutationFn: notesService.deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['knowledge-hub', 'notes'] })
      queryClient.invalidateQueries({ queryKey: ['knowledge-hub', 'notes', 'tags'] })
      queryClient.invalidateQueries({ queryKey: ['knowledge-hub', 'notes', 'pinned'] })
    },
  })

  // =====================
  // MUTATIONS - DOCUMENTOS
  // =====================

  const createDocumentMutation = useMutation({
    mutationFn: documentsService.createDocument,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['knowledge-hub', 'documents'] })
      queryClient.invalidateQueries({ queryKey: ['knowledge-hub', 'documents', 'totalStorage'] })
      queryClient.invalidateQueries({ queryKey: ['knowledge-hub', 'documents', 'categories'] })
      queryClient.invalidateQueries({ queryKey: ['knowledge-hub', 'documents', 'tags'] })
    },
  })

  const updateDocumentMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Document> }) =>
      documentsService.updateDocument(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['knowledge-hub', 'documents'] })
      queryClient.invalidateQueries({ queryKey: ['knowledge-hub', 'documents', 'categories'] })
      queryClient.invalidateQueries({ queryKey: ['knowledge-hub', 'documents', 'tags'] })
    },
  })

  const deleteDocumentMutation = useMutation({
    mutationFn: documentsService.deleteDocument,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['knowledge-hub', 'documents'] })
      queryClient.invalidateQueries({ queryKey: ['knowledge-hub', 'documents', 'totalStorage'] })
      queryClient.invalidateQueries({ queryKey: ['knowledge-hub', 'documents', 'categories'] })
      queryClient.invalidateQueries({ queryKey: ['knowledge-hub', 'documents', 'tags'] })
    },
  })

  // =====================
  // CÁLCULOS Y RESÚMENES
  // =====================

  /**
   * Resumen del Centro de Conocimiento
   */
  const getSummary = () => {
    return {
      totalNotes: notes.length,
      pinnedNotesCount: pinnedNotes.length,
      uniqueNoteTags: noteTags.length,
      totalDocuments: documents.length,
      totalStorageUsed,
      uniqueDocumentCategories: documentCategories.length,
      uniqueDocumentTags: documentTags.length,
    }
  }

  /**
   * Buscar en notas y documentos
   */
  const search = async (query: string) => {
    const noteResults = await notesService.searchNotes(query)
    const documentResults = await documentsService.searchDocuments(query)
    return {
      notes: noteResults,
      documents: documentResults,
      total: noteResults.length + documentResults.length,
    }
  }

  // =====================
  // RETORNO
  // =====================

  return {
    // Datos - Notas
    notes,
    pinnedNotes,
    noteTags,
    notesLoading,
    notesError,
    pinnedNotesLoading,

    // Datos - Documentos
    documents,
    documentsLoading,
    documentsError,
    totalStorageUsed,
    documentCategories,
    documentTags,

    // Métodos auxiliares (hooks que retornan queries)
    useNotesByTag,
    useNotesByColor,
    useDocumentsByCategory,
    useDocumentsByType,
    useDocumentsByTag,

    // Mutaciones - Notas
    createNote: createNoteMutation.mutateAsync,
    createNoteLoading: createNoteMutation.isPending,
    updateNote: updateNoteMutation.mutateAsync,
    updateNoteLoading: updateNoteMutation.isPending,
    togglePin: togglePinMutation.mutateAsync,
    togglePinLoading: togglePinMutation.isPending,
    deleteNote: deleteNoteMutation.mutateAsync,
    deleteNoteLoading: deleteNoteMutation.isPending,

    // Mutaciones - Documentos
    createDocument: createDocumentMutation.mutateAsync,
    createDocumentLoading: createDocumentMutation.isPending,
    updateDocument: updateDocumentMutation.mutateAsync,
    updateDocumentLoading: updateDocumentMutation.isPending,
    deleteDocument: deleteDocumentMutation.mutateAsync,
    deleteDocumentLoading: deleteDocumentMutation.isPending,

    // Cálculos y búsqueda
    getSummary,
    search,
  }
}
