# Dashboard Components
## Componentes del Centro de Control de NARR OS

Esta carpeta contiene todos los componentes especializados del Dashboard.

### Componentes Principales

#### 1. **HeroSection.tsx**
Sección principal de bienvenida enriquecida.

**Características:**
- Saludo dinámico (Buenos días/tardes/noches)
- Nombre del usuario
- Fecha y hora en tiempo real
- Frase motivacional aleatoria
- Resumen de estado del día (tareas, reuniones, hábitos, balance, Life Score)

**Props:**
```typescript
interface HeroSectionProps {
  userName?: string;
  tasksCount?: number;
  meetingsCount?: number;
  habitsCount?: number;
  lifeScore?: number;
  balancePositive?: boolean;
}
```

---

#### 2. **EnrichedMetricsCards.tsx**
Tarjetas enriquecidas de métricas principales: Life Score, XP y Racha.

**Características:**
- Life Score con variación respecto al día anterior
- XP con nivel, progreso y próxima recompensa
- Racha con mejor histórica y objetivo de racha
- Barras de progreso animadas
- Mensajes dinámicos basados en valores

**Props:**
```typescript
interface EnrichedMetricsCardsProps {
  lifeScore?: number;
  lifeScorePreviousDay?: number;
  xpTotal?: number;
  level?: number;
  xpProgress?: number;
  streak?: number;
  maxStreak?: number;
  streakGoal?: number;
  completedHabits?: number;
  totalHabits?: number;
}
```

---

#### 3. **SmartSummaryCards.tsx**
Tarjetas inteligentes de resumen general de todos los módulos.

**Características:**
- Tareas: Pendientes, En progreso, Completadas, Vencidas
- Hábitos: Completados, Pendientes, Racha
- Finanzas: Disponible, Gastos, Ingresos, Balance
- Calendario: Eventos, Horas ocupadas, Horas libres

**Props:**
```typescript
interface SmartSummaryCardsProps {
  // Tasks
  totalTasks?: number;
  pendingTasks?: number;
  inProgressTasks?: number;
  completedTasks?: number;
  overdueTasks?: number;

  // Habits
  totalHabits?: number;
  completedHabits?: number;
  pendingHabits?: number;
  currentStreak?: number;

  // Finance
  availableMoney?: number;
  totalExpenses?: number;
  totalIncome?: number;
  monthlyBalance?: number;

  // Calendar
  totalEvents?: number;
  hoursOccupied?: number;
  hoursFree?: number;
}
```

---

#### 4. **MyDaySection.tsx**
Timeline cronológico del día con todos los eventos, tareas, hábitos, clases, pagos y reuniones.

**Características:**
- Timeline ordenado por hora
- Indicadores de tipo de actividad (evento, tarea, hábito, clase, pago, reunión)
- Duración de actividades
- Estadísticas del día (horas ocupadas, horas libres, porcentaje de ocupación)
- Indicador de carga del día (light/moderate/heavy)

**Props:**
```typescript
interface TimelineItem {
  id: string;
  time: string;
  title: string;
  type: 'event' | 'task' | 'habit' | 'class' | 'payment' | 'meeting';
  description?: string;
  duration?: number;
  completed?: boolean;
}

interface MyDaySectionProps {
  items?: TimelineItem[];
  hoursOccupied?: number;
  hoursFree?: number;
  dayLoad?: 'light' | 'moderate' | 'heavy';
}
```

---

#### 5. **RecentActivitySection.tsx**
Historial automático de actividad reciente en orden cronológico.

**Características:**
- Hábitos completados
- Gastos registrados
- Tareas creadas
- Eventos agregados
- Clientes agregados
- Documentos creados
- Timestamps relativos (Ahora, Hace 5m, Hace 2h, etc.)

**Props:**
```typescript
interface Activity {
  id: string;
  type: 'habit_completed' | 'expense' | 'task_created' | 'event' | 'client' | 'document';
  title: string;
  description?: string;
  timestamp: Date;
  icon?: React.ReactNode;
}

interface RecentActivitySectionProps {
  activities?: Activity[];
  maxItems?: number;
}
```

---

#### 6. **QuickActionsSection.tsx**
Fila de acciones rápidas para crear nuevos elementos con un solo clic.

**Características:**
- Nueva tarea
- Nuevo hábito
- Nuevo evento
- Nuevo gasto
- Nuevo ingreso
- Nuevo cliente
- Nueva nota

**Props:**
```typescript
interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
  href: string;
  description?: string;
}

interface QuickActionsSectionProps {
  actions?: QuickAction[];
}
```

---

### Estructura de Datos

El Dashboard consume datos automáticamente de `useDashboardData` hook que proporciona:

- `metrics`: Life Score, XP Total, Daily Streak
- `tasks`: Resumen de tareas
- `habits`: Resumen de hábitos
- `calendar`: Eventos y distribución del tiempo
- `finance`: Datos financieros

### Flujo de Datos

```
useDashboardData (hook)
    ↓
Servicios de datos (7 módulos)
    ↓
Componentes Dashboard
    ↓
Renderizado en tiempo real
```

### Animaciones

Todos los componentes utilizan Framer Motion con:
- `containerVariants`: Animación de entrada del contenedor
- `itemVariants`: Animación de entrada de elementos individuales
- `whileHover`: Efectos hover suaves
- `transition`: Transiciones spring para fluidez

### Estilos

Los componentes mantienen exactamente:
- Sistema de colores existente
- Gradientes del proyecto
- Tipografía
- Espaciado
- Estructura visual

### Accesibilidad

- Iconos con descripciones (title attributes)
- Contraste de colores apropiado
- Navegación con teclado
- ARIA labels donde sea necesario

### Rendimiento

- Componentes memorizados donde es relevante
- Lazy loading de imágenes
- Animaciones optimizadas
- Sin re-renders innecesarios

### Próximos Widgets (En desarrollo)

- **Objectives Section**: Objetivos con progreso
- **NARR AI Widget**: Recomendaciones inteligentes
- **Charts Section**: Gráficas de productividad
- **Life Radar**: Gráfico radar 8 ejes

