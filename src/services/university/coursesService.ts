import { createBrowserClient } from '@supabase/ssr'

export interface Course {
  id: string
  user_id: string
  name: string
  code: string
  professor: string
  credits: number
  gpa: number
  active: boolean
  created_at: string
  updated_at: string
  deleted_at?: string
}

/**
 * Servicio para gestionar cursos
 * CRUD completo para la tabla courses
 */
export const coursesService = {
  /**
   * Obtener todos los cursos del usuario
   */
  async getAllCourses(): Promise<Course[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('❌ Error obteniendo cursos:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getAllCourses:', error)
      return []
    }
  },

  /**
   * Obtener un curso por ID
   */
  async getCourseById(id: string): Promise<Course | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('id', id)
        .is('deleted_at', null)
        .single()

      if (error) {
        console.error(`❌ Error obteniendo curso ${id}:`, error)
        return null
      }

      return data || null
    } catch (error) {
      console.error('❌ Error en getCourseById:', error)
      return null
    }
  },

  /**
   * Obtener cursos activos
   */
  async getActiveCourses(): Promise<Course[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('active', true)
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('❌ Error obteniendo cursos activos:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getActiveCourses:', error)
      return []
    }
  },

  /**
   * Obtener cursos completados
   */
  async getCompletedCourses(): Promise<Course[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('active', false)
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('❌ Error obteniendo cursos completados:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getCompletedCourses:', error)
      return []
    }
  },

  /**
   * Calcular promedio GPA
   */
  async getAverageGPA(): Promise<number> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('courses')
        .select('gpa')
        .is('deleted_at', null)

      if (error) {
        console.error('❌ Error obteniendo GPA:', error)
        return 0
      }

      if (!data || data.length === 0) return 0
      const totalGPA = data.reduce((sum: number, course: any) => sum + course.gpa, 0)
      return totalGPA / data.length
    } catch (error) {
      console.error('❌ Error en getAverageGPA:', error)
      return 0
    }
  },

  /**
   * Calcular total de créditos
   */
  async getTotalCredits(): Promise<number> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('courses')
        .select('credits')
        .is('deleted_at', null)

      if (error) {
        console.error('❌ Error obteniendo créditos:', error)
        return 0
      }

      if (!data || data.length === 0) return 0
      return data.reduce((sum: number, course: any) => sum + course.credits, 0)
    } catch (error) {
      console.error('❌ Error en getTotalCredits:', error)
      return 0
    }
  },

  /**
   * Obtener cursos ordenados por GPA
   */
  async getCoursesByGPA(descending: boolean = true): Promise<Course[]> {
    try {
      const courses = await this.getAllCourses()
      return courses.sort((a, b) => (descending ? b.gpa - a.gpa : a.gpa - b.gpa))
    } catch (error) {
      console.error('❌ Error en getCoursesByGPA:', error)
      return []
    }
  },

  /**
   * Crear un nuevo curso
   */
  async createCourse(
    courseData: Omit<Course, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
  ): Promise<Course | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('courses')
        .insert([courseData])
        .select()
        .single()

      if (error) {
        console.error('❌ Error creando curso:', error)
        return null
      }

      console.log('✅ Curso creado:', data)
      return data || null
    } catch (error) {
      console.error('❌ Error en createCourse:', error)
      return null
    }
  },

  /**
   * Actualizar un curso
   */
  async updateCourse(id: string, updates: Partial<Course>): Promise<Course | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { updated_at, deleted_at, ...dataToUpdate } = updates

      const { data, error } = await supabase
        .from('courses')
        .update({
          ...dataToUpdate,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single()

      if (error) {
        console.error(`❌ Error actualizando curso ${id}:`, error)
        return null
      }

      console.log('✅ Curso actualizado:', data)
      return data || null
    } catch (error) {
      console.error('❌ Error en updateCourse:', error)
      return null
    }
  },

  /**
   * Marcar curso como completado
   */
  async markCourseAsCompleted(id: string): Promise<Course | null> {
    return this.updateCourse(id, { active: false })
  },

  /**
   * Eliminar un curso (soft delete)
   */
  async deleteCourse(id: string): Promise<boolean> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { error } = await supabase
        .from('courses')
        .update({
          deleted_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)

      if (error) {
        console.error(`❌ Error eliminando curso ${id}:`, error)
        return false
      }

      console.log('✅ Curso eliminado')
      return true
    } catch (error) {
      console.error('❌ Error en deleteCourse:', error)
      return false
    }
  },
}
