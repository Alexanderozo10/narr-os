import { createBrowserClient } from '@supabase/ssr'

export interface Debt {
  id: string
  user_id: string
  creditor: string
  amount: number
  remaining_amount: number
  interest_rate: number
  due_date: string
  type: 'credit_card' | 'loan' | 'mortgage' | 'other'
  notes?: string
  created_at: string
  updated_at: string
  deleted_at?: string
}

/**
 * Servicio para gestionar deudas
 * CRUD completo para la tabla debts
 */
export const debtsService = {
  /**
   * Obtener todas las deudas del usuario
   */
  async getAllDebts(): Promise<Debt[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('debts')
        .select('*')
        .is('deleted_at', null)
        .order('due_date', { ascending: true })

      if (error) {
        console.error('❌ Error obteniendo deudas:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getAllDebts:', error)
      return []
    }
  },

  /**
   * Obtener una deuda por ID
   */
  async getDebtById(id: string): Promise<Debt | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('debts')
        .select('*')
        .eq('id', id)
        .is('deleted_at', null)
        .single()

      if (error) {
        console.error(`❌ Error obteniendo deuda ${id}:`, error)
        return null
      }

      return data || null
    } catch (error) {
      console.error('❌ Error en getDebtById:', error)
      return null
    }
  },

  /**
   * Obtener deudas por tipo
   */
  async getDebtsByType(type: Debt['type']): Promise<Debt[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('debts')
        .select('*')
        .eq('type', type)
        .is('deleted_at', null)
        .order('due_date', { ascending: true })

      if (error) {
        console.error(`❌ Error obteniendo deudas por tipo ${type}:`, error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getDebtsByType:', error)
      return []
    }
  },

  /**
   * Calcular deuda total
   */
  async getTotalDebt(): Promise<number> {
    try {
      const debts = await this.getAllDebts()
      return debts.reduce((sum, debt) => sum + debt.remaining_amount, 0)
    } catch (error) {
      console.error('❌ Error en getTotalDebt:', error)
      return 0
    }
  },

  /**
   * Calcular interés total adeudado
   */
  async calculateTotalInterest(): Promise<number> {
    try {
      const debts = await this.getAllDebts()
      return debts.reduce((sum, debt) => {
        const interestAnnual = (debt.remaining_amount * debt.interest_rate) / 100
        return sum + interestAnnual
      }, 0)
    } catch (error) {
      console.error('❌ Error en calculateTotalInterest:', error)
      return 0
    }
  },

  /**
   * Obtener deudas vencidas
   */
  async getOverdueDebts(): Promise<Debt[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const today = new Date().toISOString().split('T')[0]

      const { data, error } = await supabase
        .from('debts')
        .select('*')
        .lt('due_date', today)
        .gt('remaining_amount', 0)
        .is('deleted_at', null)
        .order('due_date', { ascending: true })

      if (error) {
        console.error('❌ Error obteniendo deudas vencidas:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getOverdueDebts:', error)
      return []
    }
  },

  /**
   * Obtener deudas próximas a vencer
   */
  async getUpcomingDebts(days: number = 30): Promise<Debt[]> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const today = new Date()
      const futureDate = new Date(today.getTime() + days * 24 * 60 * 60 * 1000)

      const { data, error } = await supabase
        .from('debts')
        .select('*')
        .gte('due_date', today.toISOString().split('T')[0])
        .lte('due_date', futureDate.toISOString().split('T')[0])
        .gt('remaining_amount', 0)
        .is('deleted_at', null)
        .order('due_date', { ascending: true })

      if (error) {
        console.error('❌ Error obteniendo deudas próximas:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('❌ Error en getUpcomingDebts:', error)
      return []
    }
  },

  /**
   * Crear una nueva deuda
   */
  async createDebt(
    debtData: Omit<Debt, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
  ): Promise<Debt | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { data, error } = await supabase
        .from('debts')
        .insert([debtData])
        .select()
        .single()

      if (error) {
        console.error('❌ Error creando deuda:', error)
        return null
      }

      console.log('✅ Deuda creada:', data)
      return data || null
    } catch (error) {
      console.error('❌ Error en createDebt:', error)
      return null
    }
  },

  /**
   * Actualizar una deuda
   */
  async updateDebt(id: string, updates: Partial<Debt>): Promise<Debt | null> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { updated_at, deleted_at, ...dataToUpdate } = updates

      const { data, error } = await supabase
        .from('debts')
        .update({
          ...dataToUpdate,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single()

      if (error) {
        console.error(`❌ Error actualizando deuda ${id}:`, error)
        return null
      }

      console.log('✅ Deuda actualizada:', data)
      return data || null
    } catch (error) {
      console.error('❌ Error en updateDebt:', error)
      return null
    }
  },

  /**
   * Hacer pago a deuda (reducir saldo)
   */
  async makeDebtPayment(id: string, paymentAmount: number): Promise<Debt | null> {
    try {
      const debt = await this.getDebtById(id)
      if (!debt) return null

      const newRemaining = Math.max(0, debt.remaining_amount - paymentAmount)
      return this.updateDebt(id, { remaining_amount: newRemaining })
    } catch (error) {
      console.error('❌ Error en makeDebtPayment:', error)
      return null
    }
  },

  /**
   * Marcar deuda como pagada
   */
  async markDebtAsPaid(id: string): Promise<boolean> {
    try {
      const result = await this.updateDebt(id, { remaining_amount: 0 })
      return !!result
    } catch (error) {
      console.error('❌ Error en markDebtAsPaid:', error)
      return false
    }
  },

  /**
   * Eliminar una deuda (soft delete)
   */
  async deleteDebt(id: string): Promise<boolean> {
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )

      const { error } = await supabase
        .from('debts')
        .update({
          deleted_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)

      if (error) {
        console.error(`❌ Error eliminando deuda ${id}:`, error)
        return false
      }

      console.log('✅ Deuda eliminada')
      return true
    } catch (error) {
      console.error('❌ Error en deleteDebt:', error)
      return false
    }
  },

  /**
   * Obtener deudas de mayor a menor cantidad
   */
  async getDebtsByAmount(descending: boolean = true): Promise<Debt[]> {
    try {
      const debts = await this.getAllDebts()
      return debts.sort((a, b) =>
        descending ? b.remaining_amount - a.remaining_amount : a.remaining_amount - b.remaining_amount
      )
    } catch (error) {
      console.error('❌ Error en getDebtsByAmount:', error)
      return []
    }
  },
}
