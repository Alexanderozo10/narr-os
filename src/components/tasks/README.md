# Task Management System - Componentes

## 📋 Overview

Los componentes del módulo de tareas están organizados en subcarpetas funcionales, cada una con una responsabilidad específica.

## 📁 Estructura

```
tasks/
├── TaskForm/          # Formularios de creación/edición (3 modos)
│   ├── TaskFormQuick.tsx       # Modo rápido (< 10 seg)
│   ├── TaskFormStandard.tsx    # Modo estándar
│   ├── TaskFormAdvanced.tsx    # Modo avanzado (todos los campos)
│   └── index.tsx               # Exportador
│
├── Views/             # Diferentes vistas del listado
│   ├── ListView.tsx            # Vista lista tradicional
│   ├── KanbanView.tsx          # Vista Kanban tipo tablero
│   ├── CalendarView.tsx        # Vista calendario
│   ├── AgendaView.tsx          # Vista agenda por días
│   ├── TableView.tsx           # Vista tabla con datos
│   └── BaseView.tsx            # Componente base común
│
├── Filters/           # Sistema de filtros
│   ├── TaskFilters.tsx         # Panel de filtros principal
│   ├── FilterPanel.tsx         # Panel de filtros colapsable
│   ├── SavedFilters.tsx        # Gestión de filtros guardados
│   └── SearchBar.tsx           # Búsqueda global
│
├── Dashboard/         # Panel de control y estadísticas
│   ├── TaskDashboard.tsx       # Dashboard principal
│   ├── TaskStats.tsx           # Tarjetas de estadísticas
│   ├── ProductivityChart.tsx   # Gráficos de productividad
│   └── StreakWidget.tsx        # Widget de racha
│
├── Modals/            # Diálogos modales
│   ├── TaskDetailModal.tsx     # Detalles completos de tarea
│   ├── TaskCreateModal.tsx     # Crear nueva tarea
│   ├── TaskDeleteConfirm.tsx   # Confirmar eliminación
│   └── BulkActionModal.tsx     # Acciones en lote
│
├── TaskCard.tsx       # Tarjeta de tarea (mini vista)
├── TaskItem.tsx       # Item de tarea en lista
├── TaskList.tsx       # Contenedor de lista de tareas
├── TaskHeader.tsx     # Header con vistas, filtros, busqueda
└── README.md          # Este archivo
```

## 🧩 Componentes Principales

### TaskForm
Formulario con 3 modos progresivos:

**Quick Mode**
```tsx
<TaskFormQuick
  onSubmit={(task) => handleCreate(task)}
  onCancel={() => setOpen(false)}
/>
```

**Standard Mode**
```tsx
<TaskFormStandard
  initialData={task}
  onSubmit={(task) => handleUpdate(task)}
/>
```

**Advanced Mode**
```tsx
<TaskFormAdvanced
  initialData={task}
  onSubmit={(task) => handleCreate(task)}
  showAIRecommendations={true}
/>
```

### Vistas

**ListView**
```tsx
<ListView
  tasks={tasks}
  onSelectTask={selectTask}
  onTaskUpdate={updateTask}
  isDraggable={true}
/>
```

**KanbanView**
```tsx
<KanbanView
  tasks={tasks}
  onTaskMove={(taskId, status) => updateTask(taskId, { status })}
/>
```

**CalendarView**
```tsx
<CalendarView
  tasks={tasks}
  onDateSelect={(date) => createTaskOnDate(date)}
/>
```

### Filtros

```tsx
<TaskFilters
  activeFilters={filters}
  onFilterChange={(filters) => applyFilters(filters)}
  savedFilters={savedFilters}
/>
```

### Dashboard

```tsx
<TaskDashboard
  userId={userId}
  dateRange="week" // or 'month', 'year'
/>
```

## 🎨 Configuración de Estilos

Todos los componentes usan el Design System existente:

```tsx
// Colores por prioridad
import { PRIORITY_CONFIG } from '@/constants/tasks';

const styles = PRIORITY_CONFIG[TaskPriority.HIGH];
// { icon: '🟠', label: 'Alta', color: '#f59e0b', ... }

// Colores por estado
import { STATUS_CONFIG } from '@/constants/tasks';

// Animaciones
import { TASK_ANIMATIONS } from '@/constants/tasks';
```

## 📱 Responsividad

Todos los componentes son 100% responsivos:
- Desktop: Layout completo con sidebar
- Tablet: Adaptación de columnas
- Mobile: Stack vertical y menús colapsables

```tsx
// Usar MediaQuery hook
const isMobile = useMediaQuery('(max-width: 768px)');
const isTablet = useMediaQuery('(max-width: 1024px)');
```

## 🔄 Gestión de Estado

Se usa el hook `useTasks` que integra:
- **Store**: Zustand para estado global
- **Service**: TaskService para operaciones
- **Cache**: Caching automático local

```tsx
export default function TasksPage() {
  const {
    tasks,
    isLoading,
    currentView,
    activeFilters,
    
    // Methods
    loadTasks,
    createTask,
    updateTask,
    applyFilters,
    setCurrentView,
  } = useTasks();

  return <div>{/* componentes */}</div>;
}
```

## ♿ Accesibilidad

- Todos los elementos son navegables con teclado
- Aria labels en iconos y botones
- Contraste WCAG AA
- Anuncios para lectores de pantalla

```tsx
// Ejemplo
<button
  aria-label="Completar tarea"
  aria-describedby="task-description"
  onClick={completeTask}
>
  ✓
</button>
```

## 🧪 Testing

Estructura para pruebas:

```tsx
// tasks/__tests__/
├── TaskCard.test.tsx
├── TaskForm.test.tsx
├── useTasks.test.tsx
└── ...
```

## 📊 Rendimiento

Optimizaciones incluidas:

1. **Memoización**
   ```tsx
   export const TaskCard = memo(({ task, onUpdate }) => {
     // ...
   });
   ```

2. **Lazy Loading**
   ```tsx
   const TaskDetailModal = lazy(() => import('./TaskDetailModal'));
   ```

3. **Pagination**
   - 50 items por página por defecto
   - Carga incremental

4. **Virtual Scrolling**
   - Para listas muy grandes (1000+ items)

## 🎯 Próximos Pasos

1. Implementar componentes básicos (TaskCard, TaskItem, TaskList)
2. Crear formularios (Quick, Standard, Advanced)
3. Implementar vistas (List, Kanban, Calendar)
4. Sistema de filtros completo
5. Dashboard con gráficos
6. Integración con IA
7. Integración con Gamificación
8. Tests automatizados

## 📚 Referencias

- [Tipos](../types/task.ts)
- [Servicio](../lib/tasks/taskService.ts)
- [Store](../store/taskStore.ts)
- [Hook](../hooks/useTasks.ts)
- [Constantes](../constants/tasks.ts)
- [Arquitectura](../../SPRINT_4_TASKS_ARCHITECTURE.md)

---

**Estado**: En Desarrollo  
**Última actualización**: Julio 2026
