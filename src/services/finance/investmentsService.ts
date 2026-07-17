import { createBrowserClient } from '@supabase/ssr'

export interface Investment {
  id: string
  user_id: string
  name: string
  type: 'stock' | 'crypto' | 'fund' | 'bond' | 'real_estate' | 'other'
  amount: number
  current_value: number
  purchase_date: string
  notes?: string
  created_at: string
  updated_at: string
  deleted_at?: string
}

/**
 * Servicio para gestionar inversiones
 * CRUD completo para la tabla investments
 */
export const investmentsService = {
  /**
   * Obtener todas las inversiones del usuario
   */
  async getAllInvestments(): Promise<Investment[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('investments')
        .select('*')
        .is('deleted_at', null)
        .order('purchase_date', { ascending: false })

      if (error) {
        console.error('❌ Error obteniendo inversiones:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getAllInvestments:', error)
      return []
    }
  },

  /**
   * Obtener una inversión por ID
   */
  async getInvestmentById(id: string): Promise<Investment | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('investments')
        .select('*')
        .eq('id', id)
        .is('deleted_at', null)
        .single()

      if (error) {
        console.error(`❌ Error obteniendo inversión ${id}:`, error)
        return null
      }

      return data || null
    } catch (error) {
      console.error('❌ Error en getInvestmentById:', error)
      return null
    }
  },

  /**
   * Obtener inversiones por tipo
   */
  async getInvestmentsByType(type: Investment['type']): Promise<Investment[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('investments')
        .select('*')
        .eq('type', type)
        .is('deleted_at', null)
        .order('purchase_date', { ascending: false })

      if (error) {
        console.error(`❌ Error obteniendo inversiones por tipo ${type}:`, error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getInvestmentsByType:', error)
      return []
    }
  },

  /**
   * Calcular valor total de inversiones
   */
  async getTotalInvestmentValue(): Promise<number> {
    try {
      const investments = await this.getAllInvestments()
      return investments.reduce((sum, inv) => sum + inv.current_value, 0)
    } catch (error) {
      console.error('❌ Error en getTotalInvestmentValue:', error)
      return 0
    }
  },

  /**
   * Calcular ganancia/pérdida total
   */
  async getTotalProfitLoss(): Promise<{ amount: number; percentage: number }> {
    try {
      const investments = await this.getAllInvestments()
      const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0)
      const totalCurrent = investments.reduce((sum, inv) => sum + inv.current_value, 0)
      const profitLoss = totalCurrent - totalInvested
      const percentage = totalInvested > 0 ? (profitLoss / totalInvested) * 100 : 0

      return { amount: profitLoss, percentage }
    } catch (error) {
      console.error('❌ Error en getTotalProfitLoss:', error)
      return { amount: 0, percentage: 0 }
    }
  },

  /**
   * Crear una nueva inversión
   */
  async createInvestment(
    investmentData: Omit<Investment, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
  ): Promise<Investment | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('investments')
        .insert([investmentData])
        .select()
        .single()

      if (error) {
        console.error('❌ Error creando inversión:', error)
        return null
      }

      console.log('✅ Inversión creada:', data)
      return data || null
    } catch (error) {
      console.error('❌ Error en createInvestment:', error)
      return null
    }
  },

  /**
   * Actualizar una inversión
   */
  async updateInvestment(id: string, updates: Partial<Investment>): Promise<Investment | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { updated_at, deleted_at, ...dataToUpdate } = updates

      const { data, error } = await supabase
        .from('investments')
        .update({
          ...dataToUpdate,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single()

      if (error) {
        console.error(`❌ Error actualizando inversión ${id}:`, error)
        return null
      }

      console.log('✅ Inversión actualizada:', data)
      return data || null
    } catch (error) {
      console.error('❌ Error en updateInvestment:', error)
      return null
    }
  },

  /**
   * Actualizar valor actual de inversión
   */
  async updateInvestmentValue(id: string, currentValue: number): Promise<Investment | null> {
    return this.updateInvestment(id, { current_value: currentValue })
  },

  /**
   * Eliminar una inversión (soft delete)
   */
  async deleteInvestment(id: string): Promise<boolean> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { error } = await supabase
        .from('investments')
        .update({
          deleted_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)

      if (error) {
        console.error(`❌ Error eliminando inversión ${id}:`, error)
        return false
      }

      console.log('✅ Inversión eliminada')
      return true
    } catch (error) {
      console.error('❌ Error en deleteInvestment:', error)
      return false
    }
  },

  /**
   * Obtener inversiones mejores (mayor ganancia)
   */
  async getTopPerformingInvestments(limit: number = 5): Promise<Investment[]> {
    try {
      const investments = await this.getAllInvestments()
      return investments
        .map((inv) => ({
          ...inv,
          profitLoss: inv.current_value - inv.amount,
          profitLossPercentage: ((inv.current_value - inv.amount) / inv.amount) * 100,
        }))
        .sort((a, b) => b.profitLossPercentage - a.profitLossPercentage)
        .slice(0, limit)
        .map(({ profitLoss, profitLossPercentage, ...inv }) => inv)
    } catch (error) {
      console.error('❌ Error en getTopPerformingInvestments:', error)
      return []
    }
  },
}
