# Task Service

Servicio para gestionar tareas en Supabase. Proporciona funciones CRUD para operaciones de tareas.

## Funciones

### getTasks(userId: string): Promise<Task[]>
Obtiene todas las tareas del usuario actual.

**Parámetros:**
- `userId`: ID del usuario (obtenido de autenticación)

**Retorna:** Array de tareas del usuario

**Ejemplo:**
```typescript
const tasks = await getTasks(userId);
```

### createTask(userId: string, task: Omit<Task, 'id' | 'userId' | 'createdAt' | 'updatedAt'>): Promise<Task>
Crea una nueva tarea en Supabase.

**Parámetros:**
- `userId`: ID del usuario
- `task`: Objeto tarea sin campos de ID y timestamps (son generados automáticamente)

**Retorna:** La tarea creada con su ID asignado

**Ejemplo:**
```typescript
const newTask = await createTask(userId, {
  title: 'Mi tarea',
  description: 'Descripción',
  status: 'pending',
  priority: 'high',
  category: 'work',
  // ... otros campos
});
```

### updateTask(taskId: string, updates: Partial<Task>): Promise<Task>
Actualiza una tarea existente.

**Parámetros:**
- `taskId`: ID de la tarea a actualizar
- `updates`: Objeto con los campos a actualizar (parcial)

**Retorna:** La tarea actualizada

### deleteTask(taskId: string): Promise<boolean>
Elimina una tarea de Supabase.

**Parámetros:**
- `taskId`: ID de la tarea a eliminar

**Retorna:** `true` si se eliminó exitosamente

### getTasksByStatus(userId: string, status: string): Promise<Task[]>
Obtiene tareas filtradas por estado.

### getTasksByCategory(userId: string, category: string): Promise<Task[]>
Obtiene tareas filtradas por categoría.

### getTasksByDateRange(userId: string, startDate: Date, endDate: Date): Promise<Task[]>
Obtiene tareas filtradas por rango de fecha de vencimiento.

## Estructura de Tabla Supabase

Se asume que existe una tabla `tasks` en Supabase con la siguiente estructura (columnas en snake_case):

```sql
- id (UUID, Primary Key)
- user_id (UUID, Foreign Key to auth.users)
- title (text)
- description (text)
- color (text)
- is_favorite (boolean)
- status (text)
- priority (text)
- difficulty (text)
- energy_required (text)
- category (text)
- project_id (UUID)
- created_at (timestamp)
- start_date (timestamp)
- due_date (timestamp)
- due_time (text)
- completed_at (timestamp)
- updated_at (timestamp)
- context (text)
- recurrence (text)
- recurrence_end_date (timestamp)
- recurrence_custom_days (integer[])
- estimated_time_minutes (integer)
- time_spent_minutes (integer)
- days_overdue (integer)
- completion_rate (float)
- ai_summarized_text (text)
- ai_suggested_priority (text)
- ai_suggested_subtasks (text[])
- ai_estimated_time (integer)
- xp_reward (integer)
- coins_reward (integer)
- achievement_unlock (text)
- life_score_impact (jsonb)
- deleted_at (timestamp)
```

## RLS (Row Level Security)

El servicio requiere que RLS esté habilitado en Supabase:
- Los usuarios solo pueden ver/editar sus propias tareas (filtradas por `user_id`)
- Las inserciones deben incluir automáticamente el `user_id` del usuario autenticado

## Error Handling

Todas las funciones incluyen logging detallado con emojis para facilitar debugging:
- 📡 Operaciones en Supabase
- ✅ Operaciones exitosas
- ❌ Errores
- 🗑️ Eliminaciones
- ⚠️ Advertencias

Los errores incluyen detalles completos del error de Supabase.

## Pattern

Este servicio sigue el mismo patrón que `movementService.ts` para consistencia en toda la aplicación.
