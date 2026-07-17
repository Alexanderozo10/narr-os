import { createBrowserClient } from '@supabase/ssr'

export interface Exam {
  id: string
  user_id: string
  subject: string
  course_id: string
  exam_date: string
  score: number
  total_score: number
  location?: string
  notes?: string
  created_at: string
  updated_at: string
  deleted_at?: string
}

/**
 * Servicio para gestionar exámenes
 * CRUD completo para la tabla exams
 */
export const examsService = {
  /**
   * Obtener todos los exámenes del usuario
   */
  async getAllExams(): Promise<Exam[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('exams')
        .select('*')
        .is('deleted_at', null)
        .order('exam_date', { ascending: false })

      if (error) {
        console.error('❌ Error obteniendo exámenes:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getAllExams:', error)
      return []
    }
  },

  /**
   * Obtener un examen por ID
   */
  async getExamById(id: string): Promise<Exam | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('exams')
        .select('*')
        .eq('id', id)
        .is('deleted_at', null)
        .single()

      if (error) {
        console.error(`❌ Error obteniendo examen ${id}:`, error)
        return null
      }

      return data || null
    } catch (error) {
      console.error('❌ Error en getExamById:', error)
      return null
    }
  },

  /**
   * Obtener exámenes de un curso
   */
  async getExamsByCourseId(courseId: string): Promise<Exam[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('exams')
        .select('*')
        .eq('course_id', courseId)
        .is('deleted_at', null)
        .order('exam_date', { ascending: false })

      if (error) {
        console.error(`❌ Error obteniendo exámenes del curso ${courseId}:`, error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getExamsByCourseId:', error)
      return []
    }
  },

  /**
   * Obtener exámenes próximos
   */
  async getUpcomingExams(days: number = 30): Promise<Exam[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const today = new Date()
      const futureDate = new Date(today.getTime() + days * 24 * 60 * 60 * 1000)

      const { data, error } = await supabase
        .from('exams')
        .select('*')
        .gte('exam_date', today.toISOString().split('T')[0])
        .lte('exam_date', futureDate.toISOString().split('T')[0])
        .is('deleted_at', null)
        .order('exam_date', { ascending: true })

      if (error) {
        console.error('❌ Error obteniendo exámenes próximos:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getUpcomingExams:', error)
      return []
    }
  },

  /**
   * Obtener exámenes pasados
   */
  async getPastExams(): Promise<Exam[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const today = new Date().toISOString().split('T')[0]

      const { data, error } = await supabase
        .from('exams')
        .select('*')
        .lt('exam_date', today)
        .is('deleted_at', null)
        .order('exam_date', { ascending: false })

      if (error) {
        console.error('❌ Error obteniendo exámenes pasados:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getPastExams:', error)
      return []
    }
  },

  /**
   * Calcular promedio de calificaciones
   */
  async getAverageScore(): Promise<number> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('exams')
        .select('score, total_score')
        .is('deleted_at', null)

      if (error) {
        console.error('❌ Error obteniendo calificaciones:', error)
        return 0
      }

      if (!data || data.length === 0) return 0
      const totalScore = data.reduce((sum: number, exam: any) => sum + (exam.score / exam.total_score) * 100, 0)
      return totalScore / data.length
    } catch (error) {
      console.error('❌ Error en getAverageScore:', error)
      return 0
    }
  },

  /**
   * Obtener exámenes ordenados por calificación
   */
  async getExamsByScore(descending: boolean = true): Promise<Exam[]> {
    try {
      const exams = await this.getAllExams()
      return exams.sort((a, b) => {
        const scoreA = (a.score / a.total_score) * 100
        const scoreB = (b.score / b.total_score) * 100
        return descending ? scoreB - scoreA : scoreA - scoreB
      })
    } catch (error) {
      console.error('❌ Error en getExamsByScore:', error)
      return []
    }
  },

  /**
   * Crear un nuevo examen
   */
  async createExam(
    examData: Omit<Exam, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
  ): Promise<Exam | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('exams')
        .insert([examData])
        .select()
        .single()

      if (error) {
        console.error('❌ Error creando examen:', error)
        return null
      }

      console.log('✅ Examen creado:', data)
      return data || null
    } catch (error) {
      console.error('❌ Error en createExam:', error)
      return null
    }
  },

  /**
   * Actualizar un examen
   */
  async updateExam(id: string, updates: Partial<Exam>): Promise<Exam | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { updated_at, deleted_at, ...dataToUpdate } = updates

      const { data, error } = await supabase
        .from('exams')
        .update({
          ...dataToUpdate,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single()

      if (error) {
        console.error(`❌ Error actualizando examen ${id}:`, error)
        return null
      }

      console.log('✅ Examen actualizado:', data)
      return data || null
    } catch (error) {
      console.error('❌ Error en updateExam:', error)
      return null
    }
  },

  /**
   * Eliminar un examen (soft delete)
   */
  async deleteExam(id: string): Promise<boolean> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { error } = await supabase
        .from('exams')
        .update({
          deleted_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)

      if (error) {
        console.error(`❌ Error eliminando examen ${id}:`, error)
        return false
      }

      console.log('✅ Examen eliminado')
      return true
    } catch (error) {
      console.error('❌ Error en deleteExam:', error)
      return false
    }
  },
}
