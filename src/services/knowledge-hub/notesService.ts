import { createBrowserClient } from '@supabase/ssr'

export interface Note {
  id: string
  user_id: string
  title: string
  content: string
  tags: string[]
  color?: string
  pinned: boolean
  created_at: string
  updated_at: string
  deleted_at?: string
}

/**
 * Servicio para gestionar notas personales
 * CRUD completo para la tabla notes
 */
export const notesService = {
  /**
   * Obtener todas las notas del usuario
   */
  async getAllNotes(): Promise<Note[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .is('deleted_at', null)
        .order('pinned', { ascending: false })
        .order('created_at', { ascending: false })

      if (error) {
        console.error('❌ Error obteniendo notas:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getAllNotes:', error)
      return []
    }
  },

  /**
   * Obtener una nota por ID
   */
  async getNoteById(id: string): Promise<Note | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .eq('id', id)
        .is('deleted_at', null)
        .single()

      if (error) {
        console.error(`❌ Error obteniendo nota ${id}:`, error)
        return null
      }

      return data || null
    } catch (error) {
      console.error('❌ Error en getNoteById:', error)
      return null
    }
  },

  /**
   * Obtener notas fijadas (pinned)
   */
  async getPinnedNotes(): Promise<Note[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .eq('pinned', true)
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('❌ Error obteniendo notas fijadas:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getPinnedNotes:', error)
      return []
    }
  },

  /**
   * Buscar notas por etiqueta
   */
  async getNotesByTag(tag: string): Promise<Note[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .contains('tags', [tag])
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

      if (error) {
        console.error(`❌ Error obteniendo notas por etiqueta ${tag}:`, error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getNotesByTag:', error)
      return []
    }
  },

  /**
   * Obtener todas las etiquetas únicas
   */
  async getAllTags(): Promise<string[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('notes')
        .select('tags')
        .is('deleted_at', null)

      if (error) {
        console.error('❌ Error obteniendo etiquetas:', error)
        return []
      }

      if (!data || data.length === 0) return []
      const tagsSet = new Set<string>()
      data.forEach((note: any) => {
        note.tags?.forEach((tag: string) => tagsSet.add(tag))
      })
      return Array.from(tagsSet).sort()
    } catch (error) {
      console.error('❌ Error en getAllTags:', error)
      return []
    }
  },

  /**
   * Buscar notas por texto (título o contenido)
   */
  async searchNotes(query: string): Promise<Note[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .or(`title.ilike.%${query}%,content.ilike.%${query}%`)
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

      if (error) {
        console.error(`❌ Error buscando notas:`, error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en searchNotes:', error)
      return []
    }
  },

  /**
   * Crear una nueva nota
   */
  async createNote(
    noteData: Omit<Note, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
  ): Promise<Note | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('notes')
        .insert([noteData])
        .select()
        .single()

      if (error) {
        console.error('❌ Error creando nota:', error)
        return null
      }

      console.log('✅ Nota creada:', data)
      return data || null
    } catch (error) {
      console.error('❌ Error en createNote:', error)
      return null
    }
  },

  /**
   * Actualizar una nota
   */
  async updateNote(id: string, updates: Partial<Note>): Promise<Note | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { updated_at, deleted_at, ...dataToUpdate } = updates

      const { data, error } = await supabase
        .from('notes')
        .update({
          ...dataToUpdate,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single()

      if (error) {
        console.error(`❌ Error actualizando nota ${id}:`, error)
        return null
      }

      console.log('✅ Nota actualizada:', data)
      return data || null
    } catch (error) {
      console.error('❌ Error en updateNote:', error)
      return null
    }
  },

  /**
   * Fijar/desfijar nota
   */
  async togglePin(id: string): Promise<Note | null> {
    try {
      const note = await this.getNoteById(id)
      if (!note) return null

      return this.updateNote(id, { pinned: !note.pinned })
    } catch (error) {
      console.error('❌ Error en togglePin:', error)
      return null
    }
  },

  /**
   * Eliminar una nota (soft delete)
   */
  async deleteNote(id: string): Promise<boolean> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { error } = await supabase
        .from('notes')
        .update({
          deleted_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)

      if (error) {
        console.error(`❌ Error eliminando nota ${id}:`, error)
        return false
      }

      console.log('✅ Nota eliminada')
      return true
    } catch (error) {
      console.error('❌ Error en deleteNote:', error)
      return false
    }
  },

  /**
   * Obtener notas por color
   */
  async getNotesByColor(color: string): Promise<Note[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .eq('color', color)
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

      if (error) {
        console.error(`❌ Error obteniendo notas por color ${color}:`, error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getNotesByColor:', error)
      return []
    }
  },
}
