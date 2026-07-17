'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { contactsService, type Contact } from '@/services/crm/contactsService'
import { followupsService, type Followup } from '@/services/crm/followupsService'

/**
 * Hook principal para gestionar CRM
 * Proporciona acceso a contactos y seguimientos con caching automático
 */
export function useCRM() {
  const queryClient = useQueryClient()

  // =====================
  // QUERIES - CONTACTOS
  // =====================

  /**
   * Obtener todos los contactos
   */
  const {
    data: contacts = [],
    isLoading: contactsLoading,
    error: contactsError,
  } = useQuery({
    queryKey: ['crm', 'contacts'],
    queryFn: contactsService.getAllContacts,
    staleTime: 1000 * 60 * 5, // 5 minutos
  })

  /**
   * Obtener contactos por estado
   */
  const useContactsByStatus = (status: Contact['status']) => {
    return useQuery({
      queryKey: ['crm', 'contacts', 'status', status],
      queryFn: () => contactsService.getContactsByStatus(status),
      staleTime: 1000 * 60 * 5,
    })
  }

  /**
   * Buscar contactos
   */
  const useSearchContacts = (query: string) => {
    return useQuery({
      queryKey: ['crm', 'contacts', 'search', query],
      queryFn: () => contactsService.searchContacts(query),
      enabled: query.length > 0,
      staleTime: 1000 * 60 * 2,
    })
  }

  // =====================
  // QUERIES - SEGUIMIENTOS
  // =====================

  /**
   * Obtener todos los seguimientos
   */
  const {
    data: followups = [],
    isLoading: followupsLoading,
    error: followupsError,
  } = useQuery({
    queryKey: ['crm', 'followups'],
    queryFn: followupsService.getAllFollowups,
    staleTime: 1000 * 60 * 5,
  })

  /**
   * Obtener seguimientos pendientes
   */
  const {
    data: pendingFollowups = [],
    isLoading: pendingFollowupsLoading,
  } = useQuery({
    queryKey: ['crm', 'followups', 'pending'],
    queryFn: followupsService.getPendingFollowups,
    staleTime: 1000 * 60 * 2,
  })

  /**
   * Obtener seguimientos próximos
   */
  const {
    data: upcomingFollowups = [],
  } = useQuery({
    queryKey: ['crm', 'followups', 'upcoming'],
    queryFn: () => followupsService.getUpcomingFollowups(7),
    staleTime: 1000 * 60 * 5,
  })

  /**
   * Obtener seguimientos de un contacto
   */
  const useFollowupsByContact = (contactId: string) => {
    return useQuery({
      queryKey: ['crm', 'followups', 'contact', contactId],
      queryFn: () => followupsService.getFollowupsByContactId(contactId),
      enabled: !!contactId,
      staleTime: 1000 * 60 * 5,
    })
  }

  // =====================
  // MUTATIONS - CONTACTOS
  // =====================

  /**
   * Crear contacto
   */
  const createContactMutation = useMutation({
    mutationFn: contactsService.createContact,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['crm', 'contacts'] })
      if (data?.status) {
        queryClient.invalidateQueries({ queryKey: ['crm', 'contacts', 'status', data.status] })
      }
    },
  })

  /**
   * Actualizar contacto
   */
  const updateContactMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Contact> }) =>
      contactsService.updateContact(id, updates),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['crm', 'contacts'] })
      if (data?.status) {
        queryClient.invalidateQueries({ queryKey: ['crm', 'contacts', 'status', data.status] })
      }
    },
  })

  /**
   * Eliminar contacto
   */
  const deleteContactMutation = useMutation({
    mutationFn: contactsService.deleteContact,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['crm', 'contacts'] })
    },
  })

  // =====================
  // MUTATIONS - SEGUIMIENTOS
  // =====================

  /**
   * Crear seguimiento
   */
  const createFollowupMutation = useMutation({
    mutationFn: followupsService.createFollowup,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['crm', 'followups'] })
      queryClient.invalidateQueries({ queryKey: ['crm', 'followups', 'pending'] })
      if (data?.contact_id) {
        queryClient.invalidateQueries({
          queryKey: ['crm', 'followups', 'contact', data.contact_id],
        })
      }
    },
  })

  /**
   * Actualizar seguimiento
   */
  const updateFollowupMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Followup> }) =>
      followupsService.updateFollowup(id, updates),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['crm', 'followups'] })
      queryClient.invalidateQueries({ queryKey: ['crm', 'followups', 'pending'] })
      if (data?.contact_id) {
        queryClient.invalidateQueries({
          queryKey: ['crm', 'followups', 'contact', data.contact_id],
        })
      }
    },
  })

  /**
   * Marcar seguimiento como completado
   */
  const completeFollowupMutation = useMutation({
    mutationFn: followupsService.completeFollowup,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['crm', 'followups'] })
      queryClient.invalidateQueries({ queryKey: ['crm', 'followups', 'pending'] })
    },
  })

  /**
   * Eliminar seguimiento
   */
  const deleteFollowupMutation = useMutation({
    mutationFn: followupsService.deleteFollowup,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['crm', 'followups'] })
      queryClient.invalidateQueries({ queryKey: ['crm', 'followups', 'pending'] })
    },
  })


  // =====================
  // CÁLCULOS Y RESÚMENES
  // =====================

  /**
   * Resumen de CRM
   */
  const getSummary = () => {
    const activeContacts = contacts.filter(c => c.status === 'active').length
    const leads = contacts.filter(c => c.status === 'lead').length
    const prospects = contacts.filter(c => c.status === 'prospect').length

    return {
      totalContacts: contacts.length,
      activeContacts,
      leads,
      prospects,
      totalFollowups: followups.length,
      pendingFollowups: pendingFollowups.length,
      upcomingFollowupsCount: upcomingFollowups.length,
    }
  }

  // =====================
  // RETORNO
  // =====================

  return {
    // Estado de datos
    contacts,
    followups,
    pendingFollowups,
    upcomingFollowups,

    // Estados de carga
    contactsLoading,
    followupsLoading,
    pendingFollowupsLoading,

    // Errores
    contactsError,
    followupsError,

    // Métodos auxiliares (hooks que retornan queries)
    useContactsByStatus,
    useSearchContacts,
    useFollowupsByContact,

    // Mutaciones - Contactos
    createContact: createContactMutation.mutateAsync,
    createContactLoading: createContactMutation.isPending,
    updateContact: (id: string, updates: Partial<Contact>) =>
      updateContactMutation.mutateAsync({ id, updates }),
    updateContactLoading: updateContactMutation.isPending,
    deleteContact: deleteContactMutation.mutateAsync,
    deleteContactLoading: deleteContactMutation.isPending,

    // Mutaciones - Seguimientos
    createFollowup: createFollowupMutation.mutateAsync,
    createFollowupLoading: createFollowupMutation.isPending,
    updateFollowup: updateFollowupMutation.mutateAsync,
    updateFollowupLoading: updateFollowupMutation.isPending,
    completeFollowup: completeFollowupMutation.mutateAsync,
    completeFollowupLoading: completeFollowupMutation.isPending,
    deleteFollowup: deleteFollowupMutation.mutateAsync,
    deleteFollowupLoading: deleteFollowupMutation.isPending,

    // Cálculos y resúmenes
    getSummary,
  }
}
