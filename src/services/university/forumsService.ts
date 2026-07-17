import { createBrowserClient } from '@supabase/ssr'

export interface Forum {
  id: string
  user_id: string
  course_id: string
  title: string
  discussion: string
  replies: number
  completed: boolean
  created_at: string
  updated_at: string
  deleted_at?: string
}

/**
 * Servicio para gestionar foros académicos
 * CRUD completo para la tabla forums
 */
export const forumsService = {
  /**
   * Obtener todos los foros del usuario
   */
  async getAllForums(): Promise<Forum[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('forums')
        .select('*')
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('❌ Error obteniendo foros:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getAllForums:', error)
      return []
    }
  },

  /**
   * Obtener un foro por ID
   */
  async getForumById(id: string): Promise<Forum | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('forums')
        .select('*')
        .eq('id', id)
        .is('deleted_at', null)
        .single()

      if (error) {
        console.error(`❌ Error obteniendo foro ${id}:`, error)
        return null
      }

      return data || null
    } catch (error) {
      console.error('❌ Error en getForumById:', error)
      return null
    }
  },

  /**
   * Obtener foros de un curso
   */
  async getForumsByCourseId(courseId: string): Promise<Forum[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('forums')
        .select('*')
        .eq('course_id', courseId)
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

      if (error) {
        console.error(`❌ Error obteniendo foros del curso ${courseId}:`, error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getForumsByCourseId:', error)
      return []
    }
  },

  /**
   * Obtener foros pendientes (no completados)
   */
  async getPendingForums(): Promise<Forum[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('forums')
        .select('*')
        .eq('completed', false)
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('❌ Error obteniendo foros pendientes:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getPendingForums:', error)
      return []
    }
  },

  /**
   * Obtener foros completados
   */
  async getCompletedForums(): Promise<Forum[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('forums')
        .select('*')
        .eq('completed', true)
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('❌ Error obteniendo foros completados:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getCompletedForums:', error)
      return []
    }
  },

  /**
   * Obtener foros con más respuestas (más activos)
   */
  async getMostActiveForums(limit: number = 5): Promise<Forum[]> {
    try {
      const forums = await this.getAllForums()
      return forums
        .sort((a, b) => b.replies - a.replies)
        .slice(0, limit)
    } catch (error) {
      console.error('❌ Error en getMostActiveForums:', error)
      return []
    }
  },

  /**
   * Crear un nuevo foro
   */
  async createForum(
    forumData: Omit<Forum, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
  ): Promise<Forum | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('forums')
        .insert([forumData])
        .select()
        .single()

      if (error) {
        console.error('❌ Error creando foro:', error)
        return null
      }

      console.log('✅ Foro creado:', data)
      return data || null
    } catch (error) {
      console.error('❌ Error en createForum:', error)
      return null
    }
  },

  /**
   * Actualizar un foro
   */
  async updateForum(id: string, updates: Partial<Forum>): Promise<Forum | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { updated_at, deleted_at, ...dataToUpdate } = updates

      const { data, error } = await supabase
        .from('forums')
        .update({
          ...dataToUpdate,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single()

      if (error) {
        console.error(`❌ Error actualizando foro ${id}:`, error)
        return null
      }

      console.log('✅ Foro actualizado:', data)
      return data || null
    } catch (error) {
      console.error('❌ Error en updateForum:', error)
      return null
    }
  },

  /**
   * Incrementar número de respuestas
   */
  async incrementReplies(id: string): Promise<Forum | null> {
    try {
      const forum = await this.getForumById(id)
      if (!forum) return null

      return this.updateForum(id, { replies: forum.replies + 1 })
    } catch (error) {
      console.error('❌ Error en incrementReplies:', error)
      return null
    }
  },

  /**
   * Marcar foro como completado
   */
  async markForumAsCompleted(id: string): Promise<Forum | null> {
    return this.updateForum(id, { completed: true })
  },

  /**
   * Eliminar un foro (soft delete)
   */
  async deleteForum(id: string): Promise<boolean> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { error } = await supabase
        .from('forums')
        .update({
          deleted_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)

      if (error) {
        console.error(`❌ Error eliminando foro ${id}:`, error)
        return false
      }

      console.log('✅ Foro eliminado')
      return true
    } catch (error) {
      console.error('❌ Error en deleteForum:', error)
      return false
    }
  },
}
