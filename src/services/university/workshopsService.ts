import { createBrowserClient } from '@supabase/ssr'

export interface Workshop {
  id: string
  user_id: string
  subject: string
  course_id: string
  workshop_date: string
  location?: string
  instructor?: string
  notes?: string
  created_at: string
  updated_at: string
  deleted_at?: string
}

/**
 * Servicio para gestionar talleres/seminarios
 * CRUD completo para la tabla workshops
 */
export const workshopsService = {
  /**
   * Obtener todos los talleres del usuario
   */
  async getAllWorkshops(): Promise<Workshop[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('workshops')
        .select('*')
        .is('deleted_at', null)
        .order('workshop_date', { ascending: false })

      if (error) {
        console.error('❌ Error obteniendo talleres:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getAllWorkshops:', error)
      return []
    }
  },

  /**
   * Obtener un taller por ID
   */
  async getWorkshopById(id: string): Promise<Workshop | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('workshops')
        .select('*')
        .eq('id', id)
        .is('deleted_at', null)
        .single()

      if (error) {
        console.error(`❌ Error obteniendo taller ${id}:`, error)
        return null
      }

      return data || null
    } catch (error) {
      console.error('❌ Error en getWorkshopById:', error)
      return null
    }
  },

  /**
   * Obtener talleres de un curso
   */
  async getWorkshopsByCourseId(courseId: string): Promise<Workshop[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('workshops')
        .select('*')
        .eq('course_id', courseId)
        .is('deleted_at', null)
        .order('workshop_date', { ascending: false })

      if (error) {
        console.error(`❌ Error obteniendo talleres del curso ${courseId}:`, error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getWorkshopsByCourseId:', error)
      return []
    }
  },

  /**
   * Obtener talleres próximos
   */
  async getUpcomingWorkshops(days: number = 30): Promise<Workshop[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const today = new Date()
      const futureDate = new Date(today.getTime() + days * 24 * 60 * 60 * 1000)

      const { data, error } = await supabase
        .from('workshops')
        .select('*')
        .gte('workshop_date', today.toISOString().split('T')[0])
        .lte('workshop_date', futureDate.toISOString().split('T')[0])
        .is('deleted_at', null)
        .order('workshop_date', { ascending: true })

      if (error) {
        console.error('❌ Error obteniendo talleres próximos:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getUpcomingWorkshops:', error)
      return []
    }
  },

  /**
   * Obtener talleres pasados
   */
  async getPastWorkshops(): Promise<Workshop[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const today = new Date().toISOString().split('T')[0]

      const { data, error } = await supabase
        .from('workshops')
        .select('*')
        .lt('workshop_date', today)
        .is('deleted_at', null)
        .order('workshop_date', { ascending: false })

      if (error) {
        console.error('❌ Error obteniendo talleres pasados:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getPastWorkshops:', error)
      return []
    }
  },

  /**
   * Obtener talleres por instructor
   */
  async getWorkshopsByInstructor(instructor: string): Promise<Workshop[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('workshops')
        .select('*')
        .ilike('instructor', `%${instructor}%`)
        .is('deleted_at', null)
        .order('workshop_date', { ascending: false })

      if (error) {
        console.error(`❌ Error obteniendo talleres del instructor ${instructor}:`, error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getWorkshopsByInstructor:', error)
      return []
    }
  },

  /**
   * Crear un nuevo taller
   */
  async createWorkshop(
    workshopData: Omit<Workshop, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
  ): Promise<Workshop | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('workshops')
        .insert([workshopData])
        .select()
        .single()

      if (error) {
        console.error('❌ Error creando taller:', error)
        return null
      }

      console.log('✅ Taller creado:', data)
      return data || null
    } catch (error) {
      console.error('❌ Error en createWorkshop:', error)
      return null
    }
  },

  /**
   * Actualizar un taller
   */
  async updateWorkshop(id: string, updates: Partial<Workshop>): Promise<Workshop | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { updated_at, deleted_at, ...dataToUpdate } = updates

      const { data, error } = await supabase
        .from('workshops')
        .update({
          ...dataToUpdate,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single()

      if (error) {
        console.error(`❌ Error actualizando taller ${id}:`, error)
        return null
      }

      console.log('✅ Taller actualizado:', data)
      return data || null
    } catch (error) {
      console.error('❌ Error en updateWorkshop:', error)
      return null
    }
  },

  /**
   * Eliminar un taller (soft delete)
   */
  async deleteWorkshop(id: string): Promise<boolean> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { error } = await supabase
        .from('workshops')
        .update({
          deleted_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)

      if (error) {
        console.error(`❌ Error eliminando taller ${id}:`, error)
        return false
      }

      console.log('✅ Taller eliminado')
      return true
    } catch (error) {
      console.error('❌ Error en deleteWorkshop:', error)
      return false
    }
  },
}
