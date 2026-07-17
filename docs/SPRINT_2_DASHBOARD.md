# 🎨 Sprint 2: Dashboard Base - Documentación Completa

**Estado**: ✅ Completado
**Fecha**: Julio 2026
**Objetivo**: Construir la estructura visual profesional del Dashboard con navegación completa

---

## 📋 Tabla de Contenidos

1. [Visión General](#visión-general)
2. [Estructura de Carpetas](#estructura-de-carpetas)
3. [Componentes Creados](#componentes-creados)
4. [Layout y Arquitectura](#layout-y-arquitectura)
5. [Decisiones Técnicas](#decisiones-técnicas)
6. [Responsive Design](#responsive-design)
7. [Tema Oscuro/Claro](#tema-oscurooclaro)
8. [Cómo Extender](#cómo-extender)
9. [Próximos Pasos](#próximos-pasos)

---

## Visión General

**Sprint 2** implementa la estructura visual completa del Dashboard de NARR OS siguiendo principios de diseño moderno:

- ✅ Layout responsivo (desktop, tablet, mobile)
- ✅ Sidebar colapsable con navegación
- ✅ Navbar superior con controles globales
- ✅ 10+ widgets visuales ficticios
- ✅ Páginas de módulos (Tasks, Habits, Calendar, etc.)
- ✅ Dark mode integrado
- ✅ Animaciones suaves con Framer Motion
- ✅ Componentes reutilizables

**Sin lógica de negocio**: Todo es visual y funcional en términos de UI/UX.

---

## Estructura de Carpetas

```
src/
├── components/
│   ├── dashboard/              # Componentes específicos del dashboard
│   │   ├── DashboardCard.tsx   # Base para todas las tarjetas
│   │   ├── MetricCard.tsx      # Tarjetas con métricas
│   │   ├── SectionTitle.tsx    # Títulos de sección
│   │   ├── SearchBar.tsx       # Buscador global
│   │   ├── UserAvatar.tsx      # Avatar del usuario
│   │   ├── NotificationButton.tsx  # Centro de notificaciones
│   │   └── PageHeader.tsx      # Encabezado de páginas
│   │
│   ├── layout/                 # Componentes de layout
│   │   ├── Sidebar.tsx         # Navegación lateral
│   │   ├── Navbar.tsx          # Barra superior
│   │   └── DashboardLayout.tsx # Layout combinado
│   │
│   └── widgets/                # Widgets del dashboard
│       ├── WelcomeCard.tsx
│       ├── LifeScoreCard.tsx
│       ├── XPCard.tsx
│       ├── UpcomingTasks.tsx
│       ├── UpcomingEvents.tsx
│       ├── FinancesWidget.tsx
│       ├── HabitsWidget.tsx
│       ├── RecentActivity.tsx
│       └── AIRecommendation.tsx
│
├── hooks/
│   └── useSidebar.ts           # Estado del sidebar (Zustand)
│
└── app/
    └── dashboard/
        ├── page.tsx             # Dashboard principal
        ├── tasks/page.tsx
        ├── habits/page.tsx
        ├── calendar/page.tsx
        ├── finance/page.tsx
        ├── crm/page.tsx
        ├── university/page.tsx
        ├── documents/page.tsx
        ├── ai/page.tsx
        ├── life-score/page.tsx
        ├── notifications/page.tsx
        ├── settings/page.tsx
        └── profile/page.tsx
```

### Propósito de cada carpeta

**`src/components/dashboard/`**
Componentes reutilizables específicos del dashboard. Incluyen:
- Base (DashboardCard, MetricCard)
- Entrada del usuario (SearchBar)
- Información del usuario (UserAvatar, NotificationButton)
- Estructura (PageHeader, SectionTitle)

**`src/components/layout/`**
Componentes estructurales principales:
- Sidebar: Navegación lateral colapsable
- Navbar: Barra superior con controles
- DashboardLayout: Wrapper que combina ambos

**`src/components/widgets/`**
Widgets visuales ficticios del dashboard. Cada uno muestra:
- Datos placeholder realistas
- Animaciones suaves
- Diseño coherente con Design System

**`src/app/dashboard/`**
Rutas del dashboard. Cada módulo tiene su página con:
- PageHeader con descripción
- Métricas de resumen
- Mensaje de "Próximamente"

---

## Componentes Creados

### Base & Utilities

#### DashboardCard
```tsx
<DashboardCard variant="default" hover>
  {children}
</DashboardCard>
```
- **Props**: `variant` (default|glass|gradient), `hover`, `className`, `onClick`
- **Propósito**: Base para todas las tarjetas del dashboard
- **Animaciones**: Entrada suave + escala en hover
- **Variantes**: Default (sólido), Glass (efecto glassmorphism), Gradient

#### MetricCard
```tsx
<MetricCard 
  label="Ingresos"
  value="$4,290"
  icon={<DollarSign />}
  trend="up"
  trendValue="+12%"
/>
```
- **Propósito**: Mostrar valores numéricos con contexto
- **Props**: label, value, icon, trend, color
- **Colores**: primary, success, warning, error

#### SectionTitle
```tsx
<SectionTitle 
  title="Próximas Tareas"
  subtitle="De hoy y mañana"
  icon="✅"
/>
```
- **Propósito**: Encabezados consistentes para secciones
- **Flexible**: Icon, action button opcional

#### PageHeader
```tsx
<PageHeader
  title="Tareas"
  description="Gestiona tus tareas..."
  icon={<CheckSquare />}
  action={<button>Nueva Tarea</button>}
  breadcrumbs={[{ label: 'Tareas' }]}
/>
```
- **Propósito**: Encabezado de página con navegación
- **Características**: Breadcrumbs automáticos, action button

### Entrada del Usuario

#### SearchBar
```tsx
<SearchBar 
  placeholder="Buscar..."
  onSearch={(query) => {}}
/>
```
- **Propósito**: Buscador global en navbar
- **Hidden**: Oculto en mobile (hidden md:flex)
- **Interactivo**: Botón de limpiar visible si hay texto

#### NotificationButton
```tsx
<NotificationButton count={3} onClick={() => {}} />
```
- **Propósito**: Centro de notificaciones
- **Badge**: Muestra conteo de alertas
- **Dropdown**: Abre menú con lista de notificaciones

### Información del Usuario

#### UserAvatar
```tsx
<UserAvatar size="md" onClick={() => {}} />
```
- **Propósito**: Avatar circular del usuario
- **Sizes**: sm, md, lg
- **Initials**: Extrae primeras letras del email
- **Gradient**: Fondo con gradiente primario-secundario

### Layouts

#### Sidebar
```tsx
<Sidebar />
```
- **Características**:
  - Colapsable con animación suave
  - 13 items de navegación
  - Estados activos/hover
  - Badges de notificaciones
  - Logout button
  - Usuario info en footer
  - Persistencia en localStorage

- **Items principales**:
  - Dashboard, Tareas, Hábitos, Calendario
  - Finanzas, CRM, Universidad, Documentos
  - IA, Life Score
  
- **Items secundarios**:
  - Notificaciones, Configuración, Perfil

#### Navbar
```tsx
<Navbar />
```
- **Componentes**:
  - SearchBar en la izquierda
  - Theme toggle (Sol/Luna)
  - NotificationButton
  - UserAvatar + dropdown menu

- **Responsive**: Ajusta posición según sidebar

#### DashboardLayout
```tsx
<DashboardLayout>
  {children}
</DashboardLayout>
```
- **Estructura**:
  - Sidebar (fixed, left)
  - Navbar (fixed, top)
  - Main content (responsivo)
  - Animaciones suaves

### Widgets

#### WelcomeCard
Saludo personalizado al usuario con icono animado.
```tsx
<WelcomeCard />
// "Buenos días, usuario. Bienvenido de vuelta a NARR OS."
```

#### LifeScoreCard
Gauge circular con Life Score y breakdown de métricas.
```tsx
<LifeScoreCard />
// Score: 78/100, con barras de Salud/Productividad/Bienestar
```

#### XPCard
Barra de progreso de nivel y XP.
```tsx
<XPCard />
// Nivel 12, 3450/5000 XP (69% al siguiente nivel)
```

#### UpcomingTasks
Lista de próximas tareas con prioridad y estado.
```tsx
<UpcomingTasks />
// 4 tareas con checkboxes, prioridad visual
```

#### UpcomingEvents
Próximos eventos con hora y fecha.
```tsx
<UpcomingEvents />
// 3 eventos próximos del calendario
```

#### FinancesWidget
Resumen financiero con ingresos/gastos/balance.
```tsx
<FinancesWidget />
// $4,290 ingresos, $1,825 gastos, $2,465 balance neto
```

#### HabitsWidget
Hábitos del día con completados/total y streaks.
```tsx
<HabitsWidget />
// 4/4 completados, con racha 🔥 para cada hábito
```

#### RecentActivity
Feed de actividad reciente del usuario.
```tsx
<RecentActivity />
// 4 items: tareas, hábitos, lecturas, logros
```

#### AIRecommendation
Tarjeta de recomendación personalizada de IA.
```tsx
<AIRecommendation />
// Recomendación basada en patrones de actividad
```

---

## Layout y Arquitectura

### Z-Index Strategy

```
Sidebar:       z-40 (fixed left)
Navbar:        z-30 (fixed top)
Dropdowns:     z-50 (notif, user menu)
Content:       z-0 (scrollable)
```

### Responsive Breakpoints

Usando Tailwind defaults:
- `sm`: 640px
- `md`: 768px  (Sidebar collapses, SearchBar hides)
- `lg`: 1024px
- `xl`: 1280px

### Grid System

Dashboard widgets usan grid responsivo:
```tsx
// Welcome (full width)
grid-cols-1 md:col-span-2

// Metrics
grid-cols-1 md:grid-cols-3

// Tasks/Events/Finance
grid-cols-1 md:grid-cols-2 lg:grid-cols-3

// Activity (full width)
grid-cols-1 md:col-span-2

// AI Recommendation (full width)
grid-cols-1 md:col-span-2
```

---

## Decisiones Técnicas

### 1. Zustand para Sidebar State

**Por qué**: 
- Más ligero que Redux
- Sin Provider requerido
- Persiste automáticamente en localStorage
- Selectores evitan re-renders innecesarios

```tsx
const useSidebarStore = create<SidebarState>()(
  persist(
    (set) => ({
      isCollapsed: false,
      toggleCollapse: () => set((state) => ({ isCollapsed: !state.isCollapsed })),
    }),
    { name: 'sidebar-storage' }
  )
);
```

### 2. Framer Motion para Animaciones

**Por qué**:
- Animaciones suaves y performantes
- Declarativas (fácil de entender)
- Integradas en React

Ejemplos:
```tsx
// Sidebar collapse
animate={{ width: isCollapsed ? 80 : 280 }}
transition={{ duration: 0.3 }}

// Card entrada
variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
```

### 3. Estructura Modular de Componentes

**Principio**: Cada componente tiene UNA responsabilidad.

- `DashboardCard`: Solo estilos y variantes
- `MetricCard`: Display de métrica con contexto
- `Sidebar`: Solo navegación
- `Navbar`: Solo controles globales
- Widgets: Display de información

### 4. Datos Ficticios Realistas

Todos los widgets usan datos placeholder que parecen reales:
- Life Score: 78/100 (creíble)
- XP: 3450/5000 (específico)
- Tareas: 4 items con prioridades variadas
- Eventos: Hoy y mañana
- Finanzas: Números consistentes

### 5. Design System Integration

**Colores usados**:
- Primario: #0ea5e9 (Sky Blue)
- Secundario: #8b5cf6 (Purple)
- Success: #22c55e (Green)
- Warning: #f59e0b (Amber)
- Error: #ef4444 (Red)

**Tipografía**: Tailwind defaults
**Spacing**: Tailwind spacing scale
**Sombras**: Soft shadows (shadow-lg)

---

## Responsive Design

### Desktop (1024px+)
- Sidebar completo (280px)
- Navbar con SearchBar visible
- Grids en 2-3 columnas
- Todos los elementos visibles

### Tablet (768px - 1023px)
- Sidebar completo pero ajustado
- Navbar presente
- Grids en 1-2 columnas
- SearchBar visible

### Mobile (< 768px)
- Sidebar colapsable (80px)
- Navbar simplificado
- Grids en 1 columna
- SearchBar oculto (hidden md:flex)
- Padding reducido

### Sidebar Collapse (cualquier tamaño)
```tsx
animate={{ marginLeft: isCollapsed ? 80 : 280 }}
```

El contenido se ajusta automáticamente cuando el sidebar colapsa.

---

## Tema Oscuro/Claro

### Implementación

Usa `next-themes` (si está instalado) o Tailwind built-in:

```tsx
const { theme, setTheme } = useTheme();

onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
```

### Clases Dark

Todos los componentes usan `dark:` prefix:

```tsx
className="bg-white dark:bg-slate-800"
className="text-gray-900 dark:text-white"
className="border-gray-200 dark:border-slate-700"
```

### Colores para Dark Mode

```
Fondo:         dark:bg-slate-900 (general), dark:bg-slate-800 (componentes)
Texto:         dark:text-white (primario), dark:text-gray-400 (secundario)
Bordes:        dark:border-slate-700
Hover:         dark:hover:bg-slate-700
```

---

## Cómo Extender

### Agregar nuevo Widget

1. Crear componente en `src/components/widgets/NuevoWidget.tsx`:

```tsx
'use client';

import { DashboardCard } from '@/components/dashboard/DashboardCard';

export function NuevoWidget() {
  return (
    <DashboardCard>
      {/* Contenido aquí */}
    </DashboardCard>
  );
}
```

2. Importar en `src/app/dashboard/page.tsx`:

```tsx
import { NuevoWidget } from '@/components/widgets/NuevoWidget';

// En el JSX
<NuevoWidget />
```

3. Envolver en grid si es necesario:

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  <NuevoWidget />
</div>
```

### Agregar nueva página de módulo

1. Crear carpeta: `src/app/dashboard/nuevo-modulo/`

2. Crear `page.tsx`:

```tsx
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { DashboardCard } from '@/components/dashboard/DashboardCard';
import { Icon } from 'lucide-react';

export default function NuevoModuloPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <PageHeader
          title="Nuevo Módulo"
          description="Descripción..."
          icon={<Icon />}
          breadcrumbs={[{ label: 'Nuevo Módulo' }]}
        />
        
        <DashboardCard>
          {/* Contenido */}
        </DashboardCard>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
```

3. Agregar al Sidebar en `src/components/layout/Sidebar.tsx`:

```tsx
const mainItems: SidebarItem[] = [
  // ... items existentes ...
  { 
    label: 'Nuevo Módulo', 
    icon: <Icon size={20} />, 
    href: '/dashboard/nuevo-modulo' 
  },
];
```

### Personalizar tema de colores

En `src/components/dashboard/DashboardCard.tsx` o componentes específicos:

```tsx
// Cambiar color de MetricCard
color: 'success' | 'warning' | 'error'

// En componentes
className="bg-primary-100 dark:bg-primary-900"
```

---

## Próximos Pasos

### Sprint 3: Lógica de Negocio

1. **Conectar Supabase**
   - Obtener datos reales de usuarios
   - Queries para tareas, eventos, etc.

2. **Implementar funcionalidades**
   - CRUD de tareas
   - Seguimiento de hábitos
   - Eventos del calendario
   - Transacciones financieras

3. **IA Integration**
   - API de Claude en AIRecommendationCard
   - Chat interactivo en /ai

4. **Notificaciones**
   - Push notifications
   - Email alerts
   - In-app notifications

### Optimizaciones Futuras

- [ ] Infinite scroll en Recent Activity
- [ ] Filtros en Upcoming Tasks
- [ ] Búsqueda global funcional
- [ ] Export/Import de datos
- [ ] Customización de widgets
- [ ] Widgets en mobile (fullscreen)

---

## Resumen de Archivos Creados

**Componentes Base**: 7 archivos
**Componentes Layout**: 3 archivos
**Widgets**: 9 archivos
**Hooks**: 1 archivo (useSidebar)
**Páginas**: 13 archivos (dashboard + 12 módulos)

**Total**: 33 archivos nuevos
**Líneas de código**: ~2,500
**Componentes reutilizables**: 16

---

## Tech Stack Confirmado

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **State**: Zustand
- **Animaciones**: Framer Motion
- **UI Icons**: Lucide React
- **Auth**: Supabase Auth
- **TypeScript**: Strict mode

---

**Sprint 2: Dashboard Base - COMPLETADO ✅**

Estructura visual profesional, responsiva y lista para conectar lógica de negocio.

Julio 2026 | NARR OS v0.2.0
