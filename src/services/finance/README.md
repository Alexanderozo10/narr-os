# 💰 Módulo Finance - Servicios

Servicios completos para gestionar finanzas personales: movimientos, metas, inversiones y deudas.

## 📁 Archivos

- **`movementService.ts`** - CRUD para movimientos (ingresos/gastos)
- **`goalService.ts`** - CRUD para metas de ahorro
- **`investmentsService.ts`** - CRUD para inversiones
- **`debtsService.ts`** - CRUD para deudas

## 🗂️ Tablas de Base de Datos

### `financial_movements`
Registra ingresos y gastos.

```typescript
interface Movement {
  id: string
  user_id: string
  amount: number
  type: 'income' | 'expense'
  category: string
  description?: string
  date: Date
  payment_method?: string
  notes?: string
  created_at: string
  updated_at: string
  deleted_at?: string
}
```

### `saving_goals`
Define metas de ahorro.

```typescript
interface Goal {
  id: string
  user_id: string
  name: string
  target_amount: number
  current_amount: number
  deadline?: Date
  category?: string
  priority: 'low' | 'medium' | 'high'
  created_at: string
  updated_at: string
  deleted_at?: string
}
```

### `investments`
Registra inversiones (acciones, crypto, fondos, etc).

```typescript
interface Investment {
  id: string
  user_id: string
  name: string
  type: 'stock' | 'crypto' | 'fund' | 'bond' | 'real_estate' | 'other'
  amount: number              // Monto invertido
  current_value: number       // Valor actual
  purchase_date: string
  notes?: string
  created_at: string
  updated_at: string
  deleted_at?: string
}
```

### `debts`
Registra deudas (tarjetas, préstamos, hipotecas).

```typescript
interface Debt {
  id: string
  user_id: string
  creditor: string            // A quién le debes
  amount: number              // Monto original
  remaining_amount: number    // Saldo actual
  interest_rate: number       // Tasa de interés anual
  due_date: string
  type: 'credit_card' | 'loan' | 'mortgage' | 'other'
  notes?: string
  created_at: string
  updated_at: string
  deleted_at?: string
}
```

## 🚀 Uso del Hook `useFinance`

### Ejemplo Básico

```typescript
'use client'

import { useFinance } from '@/hooks/useFinance'

export function MiComponente() {
  const {
    movements,
    goals,
    investments,
    debts,
    totalInvestmentValue,
    totalDebt,
    getSummary,
  } = useFinance()

  const summary = getSummary()

  return (
    <div>
      <h1>💰 Resumen Financiero</h1>
      <p>Ingresos: ${summary.totalIncome}</p>
      <p>Gastos: ${summary.totalExpenses}</p>
      <p>Balance: ${summary.netBalance}</p>
      <p>Inversiones: ${summary.totalInvestments}</p>
      <p>Deudas: ${summary.totalDebt}</p>
    </div>
  )
}
```

### Crear Inversión

```typescript
const { createInvestment, createInvestmentLoading } = useFinance()

const handleCreateInvestment = async () => {
  try {
    await createInvestment({
      name: 'Apple Stock',
      type: 'stock',
      amount: 1000,
      current_value: 1000,
      purchase_date: '2026-07-15',
      user_id: userId,
    })
    console.log('✅ Inversión creada')
  } catch (error) {
    console.error('❌ Error:', error)
  }
}

return (
  <button onClick={handleCreateInvestment} disabled={createInvestmentLoading}>
    {createInvestmentLoading ? 'Creando...' : 'Crear Inversión'}
  </button>
)
```

### Actualizar Valor de Inversión

```typescript
const { updateInvestment } = useFinance()

// Actualizar valor actual
await updateInvestment(investmentId, {
  current_value: 1200, // Nuevo valor
})
```

### Obtener Inversiones de Mejor Rendimiento

```typescript
const { useTopInvestments } = useFinance()
const { data: topInvestments } = useTopInvestments(5)

topInvestments?.forEach(inv => {
  const profit = inv.current_value - inv.amount
  console.log(`${inv.name}: ${profit > 0 ? '+' : ''}${profit}`)
})
```

### Crear Deuda

```typescript
const { createDebt } = useFinance()

await createDebt({
  creditor: 'Banco XYZ',
  amount: 10000,
  remaining_amount: 8500,
  interest_rate: 3.5,
  due_date: '2027-12-31',
  type: 'loan',
  user_id: userId,
})
```

### Obtener Deudas Vencidas

```typescript
const { overdueDebts } = useFinance()

if (overdueDebts.length > 0) {
  console.log(`⚠️ Tienes ${overdueDebts.length} deudas vencidas`)
}
```

### Hacer Pago a Deuda

```typescript
const { makeDebtPayment } = useFinance()

// Pagar $500 de una deuda
await makeDebtPayment({
  id: debtId,
  amount: 500,
})
```

### Obtener Deudas Próximas a Vencer

```typescript
const { useUpcomingDebts } = useFinance()
const { data: upcoming } = useUpcomingDebts(30) // Próximos 30 días

upcoming?.forEach(debt => {
  console.log(`${debt.creditor}: Vence el ${debt.due_date}`)
})
```

### Obtener Ingresos vs Gastos

```typescript
const { useIncomeVsExpenses } = useFinance()
const { data: incomeVsExpenses } = useIncomeVsExpenses()

if (incomeVsExpenses) {
  const { totalIncome, totalExpenses, net } = incomeVsExpenses
  console.log(`Ingresos: $${totalIncome}`)
  console.log(`Gastos: $${totalExpenses}`)
  console.log(`Neto: $${net}`)
}
```

### Obtener Movimientos en Rango de Fechas

```typescript
const { useMovementsByDateRange } = useFinance()
const from = new Date(2026, 6, 1) // Julio 1
const to = new Date(2026, 6, 31)  // Julio 31
const { data: movements } = useMovementsByDateRange(from, to)
```

## 📚 Métodos Disponibles

### Inversiones

| Método | Parámetros | Retorna | Descripción |
|--------|-----------|---------|------------|
| `getAllInvestments()` | - | `Investment[]` | Obtener todas |
| `getInvestmentById(id)` | `id: string` | `Investment \| null` | Obtener una |
| `getInvestmentsByType(type)` | `type` | `Investment[]` | Filtrar por tipo |
| `getTotalInvestmentValue()` | - | `number` | Valor total actual |
| `getTotalProfitLoss()` | - | `{ amount, percentage }` | Ganancias/pérdidas |
| `createInvestment(data)` | `InvestmentData` | `Investment \| null` | Crear |
| `updateInvestment(id, updates)` | `id, Partial<Investment>` | `Investment \| null` | Actualizar |
| `updateInvestmentValue(id, value)` | `id, value` | `Investment \| null` | Actualizar valor |
| `deleteInvestment(id)` | `id: string` | `boolean` | Eliminar |
| `getTopPerformingInvestments(limit)` | `limit?: number` | `Investment[]` | Top N inversiones |

### Deudas

| Método | Parámetros | Retorna | Descripción |
|--------|-----------|---------|------------|
| `getAllDebts()` | - | `Debt[]` | Obtener todas |
| `getDebtById(id)` | `id: string` | `Debt \| null` | Obtener una |
| `getDebtsByType(type)` | `type` | `Debt[]` | Filtrar por tipo |
| `getTotalDebt()` | - | `number` | Deuda total |
| `calculateTotalInterest()` | - | `number` | Interés total anual |
| `getOverdueDebts()` | - | `Debt[]` | Vencidas |
| `getUpcomingDebts(days)` | `days?: number` | `Debt[]` | Próximas a vencer |
| `createDebt(data)` | `DebtData` | `Debt \| null` | Crear |
| `updateDebt(id, updates)` | `id, Partial<Debt>` | `Debt \| null` | Actualizar |
| `makeDebtPayment(id, amount)` | `id, amount` | `Debt \| null` | Hacer pago |
| `markDebtAsPaid(id)` | `id: string` | `boolean` | Marcar pagada |
| `deleteDebt(id)` | `id: string` | `boolean` | Eliminar |
| `getDebtsByAmount(descending)` | `descending?: boolean` | `Debt[]` | Ordenar por monto |

## ✅ Ventajas

✨ CRUD completo para 2 nuevas tablas
✨ Cálculos automáticos (ganancias, deudas, intereses)
✨ Filtrado y búsqueda avanzada
✨ Caching automático con React Query
✨ Manejo de errores completo
✨ TypeScript tipado
✨ Soft deletes
✨ Integración con movimientos y metas existentes

## 📊 Resumen de Finance

Ahora Finance tiene:
- ✅ Movimientos (ingresos/gastos)
- ✅ Metas de ahorro
- ✅ Inversiones (NEW)
- ✅ Deudas (NEW)

**Total:** 4 servicios completamente funcionales

