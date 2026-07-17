# useTasksSupabase Hook

Hook React para gestionar el estado de tareas sincronizadas con Supabase.

## Uso

```typescript
import { useTasksSupabase } from '@/hooks/tasks/useTasksSupabase';

export default function TasksPage() {
  const { 
    tasks, 
    stats, 
    addTask, 
    updateTask, 
    deleteTask, 
    completeTask, 
    restoreTask, 
    toggleFavorite,
    isLoading,
    error
  } = useTasksSupabase();

  // Usar tasks y acciones...
}
```

## Estados

### tasks: Task[]
Array de tareas del usuario. Se carga desde Supabase cuando se autentica el usuario.

### stats: { total, completed, pending, overdue }
Estadísticas calculadas automáticamente:
- `total`: Total de tareas
- `completed`: Tareas completadas
- `pending`: Tareas pendientes (no completadas ni canceladas)
- `overdue`: Tareas vencidas

### isLoading: boolean
Indica si se están cargando las tareas desde Supabase.

### error: string | null
Mensaje de error si ocurre algún problema.

## Acciones

### addTask(task: Task): Promise<Task>
Agrega una nueva tarea.
- Si hay usuario autenticado: se guarda en Supabase
- Si es demo mode: se guarda solo localmente
- Se persiste en localStorage

**Parámetros:**
```typescript
const newTask = {
  id: `task-${Date.now()}`,
  userId: '', // Será asignado por el hook
  title: 'Mi tarea',
  status: 'pending',
  priority: 'high',
  category: 'work',
  // ... otros campos
};

await addTask(newTask);
```

### updateTask(id: string, updates: Partial<Task>): Promise<Task>
Actualiza una tarea existente.

```typescript
await updateTask(taskId, {
  title: 'Nuevo título',
  status: 'in_progress'
});
```

### deleteTask(id: string): Promise<void>
Elimina una tarea.
- Intenta eliminar de Supabase si hay usuario autenticado
- Siempre elimina del estado local
- Persiste cambios en localStorage

```typescript
await deleteTask(taskId);
```

### completeTask(id: string): Promise<void>
Marca una tarea como completada.

```typescript
await completeTask(taskId);
```

### restoreTask(id: string): Promise<void>
Cambia el estado de una tarea completada a pendiente.

```typescript
await restoreTask(taskId);
```

### toggleFavorite(id: string): Promise<void>
Alterna el estado favorito de una tarea.

```typescript
await toggleFavorite(taskId);
```

## Características

### Transformación de Datos
El hook transforma automáticamente los datos que vienen de Supabase:
- `snake_case` de la BD → `camelCase` de TypeScript
- Ejemplos: `created_at` → `createdAt`, `due_date` → `dueDate`
- Todas las fechas se convierten a objetos `Date`

### Persistencia Local
- Los datos se guardan en `localStorage` con la clave `demo-tasks`
- Fallback en demo mode (sin usuario autenticado)
- Solo se guarda si hay tareas (`length > 0`)

### Sincronización con SessionInit
- Se obtiene el `userId` del contexto `SessionInitContext`
- Solo carga de Supabase si:
  1. `isSessionInitialized` es true
  2. `userId` está disponible
- En demo mode (sin usuario), se limpia localStorage

### Logging Detallado
Todas las operaciones incluyen logging con emojis:
- 📥 Cargando datos
- 📡 Enviando a Supabase
- 📝 Datos siendo procesados
- ✅ Operaciones exitosas
- ❌ Errores
- 💾 Guardando en localStorage
- 🧹 Limpieza de datos

## Demo Mode

Si no hay usuario autenticado:
1. Las tareas se guardan solo en el estado local
2. Se persisten en localStorage
3. No se envían a Supabase
4. Funcionalidad completa disponible

Cuando el usuario se autentica:
1. Se cargan las tareas desde Supabase
2. Los datos de localStorage se pueden preservar o descartar según la lógica
3. Todas las nuevas operaciones van a Supabase

## Patrón

Este hook sigue el mismo patrón que `useFinancialMovementsSupabase` para consistencia en toda la aplicación.
