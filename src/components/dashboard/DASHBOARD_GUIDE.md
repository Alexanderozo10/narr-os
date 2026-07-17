# Dashboard Summary Components Guide

## Overview

Los componentes de resumen del dashboard se conectan dinámicamente a Supabase a través de hooks específicos de cada módulo. Todos los datos se cargan en tiempo real cuando el usuario se autentica.

## Arquitectura

### Componentes Disponibles

#### 1. **FinanceSummary** 
Resumen de finanzas con datos dinámicos desde Supabase.

**Props:**
- `variant`: 'compact' | 'expanded' (default: 'expanded')

**Datos que muestra:**
- Saldo total (ingresos - gastos del mes)
- Últimos 3 movimientos
- Metas activas
- Botones de navegación a detalles

**Hook utilizado:** `useFinancialMovementsSupabase`, `useSavingGoalsSupabase`

**Ubicación:** `/src/components/dashboard/FinanceSummary.tsx`

```tsx
import { FinanceSummary } from '@/components/dashboard/FinanceSummary';

// Compact version (para grillas)
<FinanceSummary variant="compact" />

// Expanded version (para secciones detalladas)
<FinanceSummary variant="expanded" />
```

#### 2. **TasksSummary**
Resumen de tareas con datos dinámicos desde Supabase.

**Props:**
- `variant`: 'compact' | 'expanded' (default: 'expanded')

**Datos que muestra:**
- Total de tareas, completadas, pendientes, vencidas
- Tareas de hoy
- Tareas próximas (7 días)
- Tareas vencidas
- Barra de progreso del día

**Hook utilizado:** `useTasksSupabase`

**Ubicación:** `/src/components/dashboard/TasksSummary.tsx`

```tsx
import { TasksSummary } from '@/components/dashboard/TasksSummary';

// Compact version
<TasksSummary variant="compact" />

// Expanded version
<TasksSummary variant="expanded" />
```

#### 3. **HabitsSummary**
Resumen de hábitos (actualmente con datos hardcodeados, lista para conectar a hook futuro).

**Props:**
- `variant`: 'compact' | 'expanded' (default: 'compact')

**Datos que muestra:**
- Hábitos del día con progreso
- Barra de progreso completa
- Botón para ver más

**Hook listo para:** `useHabitsSupabase` (cuando esté disponible)

**Ubicación:** `/src/components/dashboard/HabitsSummary.tsx`

#### 4. **ModuleSummary** (Componente Genérico)
Componente reutilizable para crear resúmenes de cualquier módulo.

**Props:**
```tsx
interface ModuleSummaryProps {
  title: string;           // Título del módulo
  icon: string;            // Emoji o icono
  description?: string;    // Descripción opcional
  stats?: Array<{          // Array de estadísticas
    label: string;
    value: string | number;
    color?: 'success' | 'warning' | 'error' | 'primary';
  }>;
  items?: Array<{          // Array de items a mostrar
    id: string;
    title: string;
    value: string | number;
    color?: 'success' | 'warning' | 'error' | 'primary' | 'secondary';
    icon?: string;
    metadata?: string;
  }>;
  actionLink?: string;     // Link del botón de acción
  actionLabel?: string;    // Texto del botón
  variant?: 'compact' | 'expanded';
  isLoading?: boolean;
  children?: ReactNode;
}
```

**Uso para CRM:**
```tsx
import { ModuleSummary } from '@/components/dashboard/ModuleSummary';

<ModuleSummary
  title="CRM"
  icon="👥"
  description="Gestión de contactos y relaciones"
  stats={[
    { label: 'Contactos', value: 42, color: 'primary' },
    { label: 'En negociación', value: 8, color: 'warning' },
  ]}
  items={[
    { id: '1', title: 'Acme Corp', value: '$50K', icon: '🏢', color: 'success' },
    { id: '2', title: 'Tech Start', value: '$25K', icon: '🚀', color: 'warning' },
  ]}
  actionLink="/dashboard/crm"
  actionLabel="Ver CRM"
  variant="compact"
/>
```

**Ubicación:** `/src/components/dashboard/ModuleSummary.tsx`

## Cómo Funcionan los Hooks de Supabase

### Patrón General

Cada módulo tiene un hook de Supabase que:

1. **Obtiene el userId** del contexto `SessionInitContext`
2. **Carga datos de Supabase** automáticamente cuando se autentica
3. **Persiste en localStorage** para modo demo/offline
4. **Proporciona métodos** para CRUD (crear, actualizar, eliminar)

### Ejemplo: useTasksSupabase

```tsx
import { useTasksSupabase } from '@/hooks/tasks/useTasksSupabase';

function MyComponent() {
  const { 
    tasks,                    // Array de tareas
    stats,                    // { total, completed, pending, overdue }
    isLoading,
    error,
    addTask,
    updateTask,
    deleteTask,
    completeTask,
    restoreTask,
    toggleFavorite
  } = useTasksSupabase();

  // Se carga automáticamente cuando hay userId
  // Los datos vienen de Supabase si está autenticado
  // O de localStorage si está en modo demo
}
```

### Ejemplo: useFinancialMovementsSupabase

```tsx
import { useFinancialMovementsSupabase } from '@/hooks/finance/useFinancialMovementsSupabase';

function MyComponent() {
  const {
    movements,                // Array de movimientos
    filteredMovements,        // Movimientos del mes actual
    stats,                    // { totalMovements, totalIncome, totalExpenses, balance }
    isLoading,
    error,
    addMovement,
    updateMovement,
    deleteMovement
  } = useFinancialMovementsSupabase();
}
```

## Estructura del Dashboard Actual

El dashboard en `/src/app/dashboard/page.tsx` ahora incluye:

1. **Welcome Banner** - Saludo personalizado
2. **Key Metrics** - Life Score, XP, Racha (datos estáticos por ahora)
3. **Dynamic Modules Grid** - Versiones compact de tareas y finanzas
4. **Expandable Sections** - Versiones expandidas con más detalles
5. **Hábitos** - Resumen compacto de hábitos
6. **AI Recommendation** - Recomendación generada por IA

## Cómo Agregar Nuevos Módulos

### Paso 1: Crear el Hook de Supabase (si no existe)

```tsx
// /src/hooks/[module]/use[Module]Supabase.ts

import { useState, useCallback, useEffect, useMemo } from 'react';
import { useSessionInit } from '@/contexts/SessionInitContext';

export function use[Module]Supabase() {
  const { isSessionInitialized, userId: contextUserId } = useSessionInit();
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const stats = useMemo(() => {
    // Calcular estadísticas basadas en data
    return {};
  }, [data]);

  useEffect(() => {
    if (contextUserId && isSessionInitialized) {
      // Cargar datos de Supabase
      loadData();
    }
  }, [contextUserId, isSessionInitialized]);

  return {
    data,
    stats,
    isLoading,
    error,
    // ... métodos CRUD
  };
}
```

### Paso 2: Crear el Componente de Resumen

**Opción A: Usar ModuleSummary (más rápido)**
```tsx
// En /src/app/dashboard/page.tsx

import { ModuleSummary } from '@/components/dashboard/ModuleSummary';

<ModuleSummary
  title="Mi Módulo"
  icon="🎯"
  stats={stats}
  items={items}
  actionLink="/dashboard/mi-modulo"
  variant="compact"
/>
```

**Opción B: Crear un componente personalizado**
```tsx
// /src/components/dashboard/MyModuleSummary.tsx

'use client';

import { useMyModuleSupabase } from '@/hooks/mymodule/useMyModuleSupabase';
import { Card } from '@/components/ui/Card';
import { motion } from 'framer-motion';

export function MyModuleSummary({ variant = 'compact' }) {
  const { data, stats, isLoading } = useMyModuleSupabase();
  
  return (
    <motion.div>
      {/* Tu componente aquí */}
    </motion.div>
  );
}
```

### Paso 3: Agregar al Dashboard

```tsx
// /src/app/dashboard/page.tsx

import { MyModuleSummary } from '@/components/dashboard/MyModuleSummary';

export default function DashboardPage() {
  return (
    <DashboardLayout>
      {/* ... otros componentes */}
      <MyModuleSummary variant="compact" />
      {/* ... */}
    </DashboardLayout>
  );
}
```

## Datos que Se Cargan Automáticamente

### En Autenticación (userId presente)
- Todos los datos se traen de Supabase
- Se persisten en localStorage
- Se actualizan en tiempo real

### En Modo Demo (sin userId)
- Los datos se guardan en localStorage
- Se pueden crear, actualizar, eliminar en local
- Se pierden al cerrar sesión

## Performance y Optimizaciones

1. **Lazy Loading**: Los componentes usan `useMemo` para evitar recálculos
2. **Conditional Rendering**: Los datos se muestran solo cuando están listos
3. **Skeleton Loading**: Mostrar animaciones de carga mientras se obtienen datos
4. **Error Handling**: Captura y muestra errores de forma amigable

## Validación de Datos

Todos los hooks validan que:
- El usuario esté autenticado (contextUserId presente)
- La sesión esté inicializada (isSessionInitialized = true)
- Los datos transformados tengan la estructura correcta

## Próximas Mejoras

- [ ] Agregar hook para Hábitos
- [ ] Crear componente resumen para CRM
- [ ] Crear componente resumen para Universidad
- [ ] Agregar filtros de fecha en Finanzas
- [ ] Agregar cálculos de proyecciones financieras
- [ ] Sincronización en tiempo real con Supabase
- [ ] Caché local mejorado con IndexedDB

## Archivos Relevantes

```
/src/
├── app/
│   └── dashboard/
│       └── page.tsx (Dashboard Principal)
├── components/
│   └── dashboard/
│       ├── FinanceSummary.tsx
│       ├── TasksSummary.tsx
│       ├── HabitsSummary.tsx
│       ├── ModuleSummary.tsx
│       └── DASHBOARD_GUIDE.md (este archivo)
└── hooks/
    ├── tasks/
    │   └── useTasksSupabase.ts
    └── finance/
        ├── useFinancialMovementsSupabase.ts
        └── useSavingGoalsSupabase.ts
```

## Troubleshooting

### "El componente no muestra datos"
1. Verifica que el usuario esté autenticado
2. Comprueba que el hook tenga datos en Supabase
3. Revisa la consola para errores
4. Verifica que los datos estén en localStorage (modo demo)

### "Los datos no se actualizan"
1. Asegúrate que el componente está dentro de DashboardLayout
2. Verifica que el hook se esté ejecutando
3. Comprueba las dependencias de useEffect

### "Error de tipos en TypeScript"
1. Importa las interfaces correctas de `/src/types`
2. Asegúrate que los datos transformed tienen el tipo correcto
3. Revisa los comentarios en los hooks para ver el mapeo snake_case → camelCase
