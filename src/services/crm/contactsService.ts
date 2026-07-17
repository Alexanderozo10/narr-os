import { supabase } from '@/lib/supabase-client';
import { activityService } from './activityService'; // TEMP: Desactivado hasta arreglr tabla

export interface Contact {
  id: string;
  user_id: string;
  name: string;
  email?: string;
  phone?: string;
  company?: string;
  title?: string;
  status: 'prospect' | 'contacted' | 'meeting' | 'proposal' | 'negotiation' | 'won' | 'lost';
  notes?: string;
  last_contact?: string;
  next_followup?: string;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
}

export const contactsService = {
  async getAllContacts(): Promise<Contact[]> {
    try {
      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .is('deleted_at', null)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error getting all contacts:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('Exception getting all contacts:', error);
      return [];
    }
  },

  async getContactById(id: string): Promise<Contact | null> {
    try {
      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .eq('id', id)
        .is('deleted_at', null)
        .single();

      if (error) {
        console.error('Error getting contact:', error);
        return null;
      }

      return data || null;
    } catch (error) {
      console.error('Exception getting contact:', error);
      return null;
    }
  },

  async getContactsByStatus(status: Contact['status']): Promise<Contact[]> {
    try {
      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .eq('status', status)
        .is('deleted_at', null)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error getting contacts by status:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('Exception getting contacts by status:', error);
      return [];
    }
  },

  async searchContacts(query: string): Promise<Contact[]> {
    try {
      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .or(`name.ilike.%${query}%,email.ilike.%${query}%,company.ilike.%${query}%`)
        .is('deleted_at', null)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error searching contacts:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('Exception searching contacts:', error);
      return [];
    }
  },

  async createContact(contactData: Omit<Contact, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>): Promise<Contact | null> {
    try {
      const { data, error } = await supabase
        .from('contacts')
        .insert([contactData])
        .select()
        .single();

      if (error) {
        console.error('Error creating contact:', error);
        return null;
      }

      // Registrar actividad de creación (no bloquear si falla)
      if (data) {
        try {
          await activityService.createActivity({
            client_id: data.id,
            user_id: contactData.user_id,
            type: 'created',
            description: `Contacto creado: ${data.name}`,
          });
        } catch (activityError) {
          console.warn('⚠️ No se pudo registrar actividad (no crítico):', activityError);
        }
      }

      return data || null;
    } catch (error) {
      console.error('Exception creating contact:', error);
      return null;
    }
  },

  async updateContact(id: string, updates: Partial<Contact>): Promise<Contact | null> {
    try {
      if (!updates) {
        console.error('updateContact: updates is undefined');
        return null;
      }

      // Obtener contacto actual para comparar cambios
      const currentContact = await this.getContactById(id);
      if (!currentContact) {
        console.error('Contact not found for update:', id);
        return null;
      }

      const { updated_at, deleted_at, id: contactId, created_at, user_id, ...dataToUpdate } = updates;

      const { data, error } = await supabase
        .from('contacts')
        .update({
          ...dataToUpdate,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single();

      if (error) {
        console.error('Error updating contact:', error);
        return null;
      }

      // Registrar actividades de cambios detectados (no bloquear si fallan)
      if (data) {
        try {
          // Cambio de estado
          if (dataToUpdate.status && currentContact.status !== dataToUpdate.status) {
            await activityService.createActivity({
              client_id: id,
              user_id: currentContact.user_id,
              type: 'status_changed',
              description: `Estado cambió de ${currentContact.status} a ${dataToUpdate.status}`,
              old_value: currentContact.status,
              new_value: dataToUpdate.status as string,
            });
          }

        // Cambio de nombre
        if (dataToUpdate.name && currentContact.name !== dataToUpdate.name) {
          await activityService.createActivity({
            client_id: id,
            user_id: currentContact.user_id,
            type: 'updated',
            description: `Nombre cambió de "${currentContact.name}" a "${dataToUpdate.name}"`,
            old_value: currentContact.name,
            new_value: dataToUpdate.name,
          });
        }

        // Cambio de email
        if (dataToUpdate.email && currentContact.email !== dataToUpdate.email) {
          await activityService.createActivity({
            client_id: id,
            user_id: currentContact.user_id,
            type: 'updated',
            description: `Email cambió de "${currentContact.email || 'Sin email'}" a "${dataToUpdate.email}"`,
            old_value: currentContact.email,
            new_value: dataToUpdate.email,
          });
        }

        // Cambio de teléfono
        if (dataToUpdate.phone && currentContact.phone !== dataToUpdate.phone) {
          await activityService.createActivity({
            client_id: id,
            user_id: currentContact.user_id,
            type: 'updated',
            description: `Teléfono cambió de "${currentContact.phone || 'Sin teléfono'}" a "${dataToUpdate.phone}"`,
            old_value: currentContact.phone,
            new_value: dataToUpdate.phone,
          });
        }

        // Cambio de empresa
        if (dataToUpdate.company && currentContact.company !== dataToUpdate.company) {
          await activityService.createActivity({
            client_id: id,
            user_id: currentContact.user_id,
            type: 'updated',
            description: `Empresa cambió de "${currentContact.company || 'Sin empresa'}" a "${dataToUpdate.company}"`,
            old_value: currentContact.company,
            new_value: dataToUpdate.company,
          });
        }

          // Cambio de notas
          if (dataToUpdate.notes && currentContact.notes !== dataToUpdate.notes) {
            await activityService.createActivity({
              client_id: id,
              user_id: currentContact.user_id,
              type: 'updated',
              description: 'Notas actualizadas',
              old_value: currentContact.notes,
              new_value: dataToUpdate.notes,
            });
          }
        } catch (activityError) {
          console.warn('⚠️ No se pudo registrar actividades (no crítico):', activityError);
        }
      }

      return data || null;
    } catch (error) {
      console.error('Exception updating contact:', error);
      return null;
    }
  },

  async deleteContact(id: string): Promise<boolean> {
    try {
      // Obtener contacto antes de eliminar (query directa)
      const { data: contact } = await supabase
        .from('contacts')
        .select('*')
        .eq('id', id)
        .is('deleted_at', null)
        .single();

      const { error } = await supabase
        .from('contacts')
        .update({
          deleted_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', id);

      if (error) {
        console.error('Error deleting contact:', error);
        return false;
      }

      // Registrar eliminación (no bloquear si falla)
      if (contact) {
        try {
          await activityService.createActivity({
            client_id: id,
            user_id: contact.user_id,
            type: 'deleted',
            description: `Contacto eliminado: ${contact.name}`,
          });
        } catch (activityError) {
          console.warn('⚠️ No se pudo registrar eliminación (no crítico):', activityError);
        }
      }

      return true;
    } catch (error) {
      console.error('Exception deleting contact:', error);
      return false;
    }
  },

  async getContactsWithFollowupToday(): Promise<Contact[]> {
    try {
      const today = new Date().toISOString().split('T')[0];

      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .eq('next_followup', today)
        .is('deleted_at', null)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error getting contacts with followup today:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('Exception getting contacts with followup today:', error);
      return [];
    }
  },
};
