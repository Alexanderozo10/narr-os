import { createBrowserClient } from '@supabase/ssr'

export interface Document {
  id: string
  user_id: string
  title: string
  file_url: string
  file_type: string
  file_size: number
  category?: string
  tags: string[]
  created_at: string
  updated_at: string
  deleted_at?: string
}

/**
 * Servicio para gestionar documentos
 * CRUD completo para la tabla documents
 */
export const documentsService = {
  /**
   * Obtener todos los documentos del usuario
   */
  async getAllDocuments(): Promise<Document[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('documents')
        .select('*')
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('❌ Error obteniendo documentos:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getAllDocuments:', error)
      return []
    }
  },

  /**
   * Obtener un documento por ID
   */
  async getDocumentById(id: string): Promise<Document | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('documents')
        .select('*')
        .eq('id', id)
        .is('deleted_at', null)
        .single()

      if (error) {
        console.error(`❌ Error obteniendo documento ${id}:`, error)
        return null
      }

      return data || null
    } catch (error) {
      console.error('❌ Error en getDocumentById:', error)
      return null
    }
  },

  /**
   * Obtener documentos por categoría
   */
  async getDocumentsByCategory(category: string): Promise<Document[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('documents')
        .select('*')
        .eq('category', category)
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

      if (error) {
        console.error(`❌ Error obteniendo documentos por categoría ${category}:`, error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getDocumentsByCategory:', error)
      return []
    }
  },

  /**
   * Obtener documentos por tipo de archivo
   */
  async getDocumentsByType(fileType: string): Promise<Document[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('documents')
        .select('*')
        .eq('file_type', fileType)
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

      if (error) {
        console.error(`❌ Error obteniendo documentos por tipo ${fileType}:`, error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getDocumentsByType:', error)
      return []
    }
  },

  /**
   * Buscar documentos por etiqueta
   */
  async getDocumentsByTag(tag: string): Promise<Document[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('documents')
        .select('*')
        .contains('tags', [tag])
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

      if (error) {
        console.error(`❌ Error obteniendo documentos por etiqueta ${tag}:`, error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getDocumentsByTag:', error)
      return []
    }
  },

  /**
   * Buscar documentos por título
   */
  async searchDocuments(query: string): Promise<Document[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('documents')
        .select('*')
        .ilike('title', `%${query}%`)
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

      if (error) {
        console.error(`❌ Error buscando documentos:`, error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en searchDocuments:', error)
      return []
    }
  },

  /**
   * Calcular espacio total usado
   */
  async getTotalStorageUsed(): Promise<number> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('documents')
        .select('file_size')
        .is('deleted_at', null)

      if (error) {
        console.error('❌ Error obteniendo almacenamiento:', error)
        return 0
      }

      if (!data || data.length === 0) return 0
      return data.reduce((total: number, doc: any) => total + doc.file_size, 0)
    } catch (error) {
      console.error('❌ Error en getTotalStorageUsed:', error)
      return 0
    }
  },

  /**
   * Obtener documentos ordenados por tamaño
   */
  async getDocumentsBySize(descending: boolean = true): Promise<Document[]> {
    try {
      const documents = await this.getAllDocuments()
      return documents.sort((a, b) =>
        descending ? b.file_size - a.file_size : a.file_size - b.file_size
      )
    } catch (error) {
      console.error('❌ Error en getDocumentsBySize:', error)
      return []
    }
  },

  /**
   * Crear un nuevo documento
   */
  async createDocument(
    documentData: Omit<Document, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
  ): Promise<Document | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('documents')
        .insert([documentData])
        .select()
        .single()

      if (error) {
        console.error('❌ Error creando documento:', error)
        return null
      }

      console.log('✅ Documento creado:', data)
      return data || null
    } catch (error) {
      console.error('❌ Error en createDocument:', error)
      return null
    }
  },

  /**
   * Actualizar un documento
   */
  async updateDocument(id: string, updates: Partial<Document>): Promise<Document | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { updated_at, deleted_at, ...dataToUpdate } = updates

      const { data, error } = await supabase
        .from('documents')
        .update({
          ...dataToUpdate,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single()

      if (error) {
        console.error(`❌ Error actualizando documento ${id}:`, error)
        return null
      }

      console.log('✅ Documento actualizado:', data)
      return data || null
    } catch (error) {
      console.error('❌ Error en updateDocument:', error)
      return null
    }
  },

  /**
   * Eliminar un documento (soft delete)
   */
  async deleteDocument(id: string): Promise<boolean> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { error } = await supabase
        .from('documents')
        .update({
          deleted_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)

      if (error) {
        console.error(`❌ Error eliminando documento ${id}:`, error)
        return false
      }

      console.log('✅ Documento eliminado')
      return true
    } catch (error) {
      console.error('❌ Error en deleteDocument:', error)
      return false
    }
  },

  /**
   * Obtener todas las categorías únicas
   */
  async getAllCategories(): Promise<string[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('documents')
        .select('category')
        .is('deleted_at', null)
        .not('category', 'is', null)

      if (error) {
        console.error('❌ Error obteniendo categorías:', error)
        return []
      }

      if (!data || data.length === 0) return []
      const categoriesSet = new Set<string>()
      data.forEach((doc: any) => {
        if (doc.category) categoriesSet.add(doc.category)
      })
      return Array.from(categoriesSet).sort()
    } catch (error) {
      console.error('❌ Error en getAllCategories:', error)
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
        .from('documents')
        .select('tags')
        .is('deleted_at', null)

      if (error) {
        console.error('❌ Error obteniendo etiquetas:', error)
        return []
      }

      if (!data || data.length === 0) return []
      const tagsSet = new Set<string>()
      data.forEach((doc: any) => {
        doc.tags?.forEach((tag: string) => tagsSet.add(tag))
      })
      return Array.from(tagsSet).sort()
    } catch (error) {
      console.error('❌ Error en getAllTags:', error)
      return []
    }
  },
}
