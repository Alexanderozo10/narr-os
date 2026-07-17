# Servicio de Hábitos (Habit Service)

Este módulo contiene toda la lógica para gestionar hábitos en la aplicación NARR OS, integrando con Supabase para persistencia de datos.

## Archivos

### `habitService.ts`
Funciones principales para interactuar con la base de datos de hábitos.

#### Funciones Disponibles

**`getHabits(userId: string): Promise<Habit[]>`**
- Obtiene todos los hábitos activos del usuario
- Excluye hábitos archivados
- Retorna array ordenado por fecha de creación (más recientes primero)

**`createHabit(userId: string, habit: Omit<Habit, ...>): Promise<Habit>`**
- Crea un nuevo hábito para el usuario
- Inicializa estadísticas en 0
- Requiere: título, categoría, frecuencia, dificultad, color
- Retorna el hábito creado con ID generado

**`updateHabit(habitId: string, updates: Partial<Habit>): Promise<Habit>`**
- Actualiza un hábito existente
- Mapeo automático camelCase → snake_case para Supabase
- Solo actualiza campos especificados

**`deleteHabit(habitId: string): Promise<void>`**
- Eliminación suave (soft delete)
- Marca como archived y establece deleted_at
- Los datos no se pierden, solo se ocultan

**`logHabit(userId: string, habitId: string, completed: boolean, value?: number, notes?: string): Promise<HabitLog>`**
- Registra que se completó (o no) un hábito en un día
- Actualiza automáticamente estadísticas del hábito
- Soporta valores medibles (ej: 8 vasos de agua)

**`getHabitLogs(habitId: string, days: number = 30): Promise<HabitLog[]>`**
- Obtiene historial de registros de un hábito
- Por defecto últimos 30 días
- Útil para gráficos y análisis históricos

## Estructura de Datos

### Tabla: `habits`
```sql
- id: UUID (primary key)
- user_id: UUID (foreign key)
- title: VARCHAR
- description: TEXT
- emoji: VARCHAR
- color: VARCHAR
- category: VARCHAR
- status: VARCHAR ('active', 'paused', 'completed', 'abandoned', 'archived')
- difficulty: VARCHAR
- frequency: VARCHAR ('daily', 'weekly', 'monthly', 'custom')
- custom_days: SMALLINT[] (para frecuencia CUSTOM)
- start_date: TIMESTAMP
- target_date: TIMESTAMP
- paused_at: TIMESTAMP
- completed_at: TIMESTAMP
- current_streak: INTEGER
- longest_streak: INTEGER
- total_completed: INTEGER
- completion_rate: FLOAT
- target_value: FLOAT
- unit: VARCHAR
- last_logged_date: TIMESTAMP
- reminder_time: VARCHAR (HH:mm format)
- reminder_enabled: BOOLEAN
- xp_reward: INTEGER
- coins_reward: INTEGER
- achievement_unlock: VARCHAR
- notes: TEXT
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
- deleted_at: TIMESTAMP (soft delete)
```

### Tabla: `habit_logs`
```sql
- id: UUID (primary key)
- habit_id: UUID (foreign key)
- user_id: UUID (foreign key)
- date: DATE
- completed: BOOLEAN
- value: FLOAT (para hábitos medibles)
- notes: TEXT
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
```

## Integración con Hooks

El hook `useHabitsSupabase` en `/src/hooks/habits/useHabitsSupabase.ts` proporciona:

- Carga automática de datos cuando se autentica el usuario
- Sincronización en tiempo real con Supabase
- Caché local en localStorage para demostración
- Métodos para crear, actualizar, eliminar y registrar hábitos

## Ejemplo de Uso

```typescript
import { useHabitsSupabase } from '@/hooks/habits/useHabitsSupabase';

export function MyComponent() {
  const { habits, stats, logHabit, addHabit, isLoading } = useHabitsSupabase();

  // Obtener hábitos activos
  const activeHabits = habits.filter(h => h.status === 'active');

  // Crear nuevo hábito
  const handleCreateHabit = async () => {
    await addHabit({
      title: '💧 Beber agua',
      category: 'health',
      frequency: 'daily',
      difficulty: 'easy',
      color: '#3b82f6',
      startDate: new Date(),
      reminderEnabled: true,
      reminderTime: '08:00',
      targetValue: 8,
      unit: 'glasses',
      xpReward: 50,
      coinsReward: 10,
    });
  };

  // Registrar completitud de hábito
  const handleLogHabit = async (habitId: string) => {
    await logHabit(habitId, true, undefined, 'Completado sin problemas');
  };

  return (
    <div>
      {isLoading ? <p>Cargando...</p> : (
        <>
          <h2>Mis Hábitos ({stats.active})</h2>
          {activeHabits.map(habit => (
            <div key={habit.id}>
              <p>{habit.title}</p>
              <button onClick={() => handleLogHabit(habit.id)}>
                Completar
              </button>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
```

## Flujo de Actualización en Tiempo Real

1. Usuario crea/actualiza/completa un hábito
2. Se guarda inmediatamente en Supabase
3. Estado local se actualiza
4. Se persiste en localStorage (para demostración)
5. Componentes suscritos se re-renderizan automáticamente
6. No requiere recargar la página

## Notas

- Las estadísticas se calculan automáticamente al registrar un hábito
- Los hábitos nunca se eliminan realmente, solo se marcan como archived
- Los logs históricos se mantienen intactos para análisis
- Soporta hábitos medibles (ej: km corridos, páginas leídas)
- Integración completa con sistema de gamificación (XP, coins)
