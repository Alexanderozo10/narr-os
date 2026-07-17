# Hook useHabitsSupabase

Hook personalizado para gestionar hábitos en tiempo real con Supabase.

## Características

- ✅ Carga automática de hábitos al autenticarse
- ✅ Sincronización en tiempo real con Supabase
- ✅ Caché local en localStorage para demostración
- ✅ Métodos CRUD completos para hábitos
- ✅ Registro automático de logs de hábitos
- ✅ Cálculo automático de estadísticas
- ✅ Manejo de errores robusto
- ✅ Fully typed con TypeScript

## Imports

```typescript
import { useHabitsSupabase } from '@/hooks/habits/useHabitsSupabase';
```

## Hook API

### Estado

```typescript
const {
  habits,           // Habit[] - Lista de todos los hábitos del usuario
  habitLogs,        // HabitLog[] - Logs cargados
  stats,            // HabitStats - Estadísticas agregadas
  isLoading,        // boolean - Estado de carga
  error,            // string | null - Mensaje de error
} = useHabitsSupabase();
```

### Métodos

#### `addHabit(habit)`
Crea un nuevo hábito.

```typescript
const newHabit = await addHabit({
  title: '💧 Beber agua',
  description: 'Beber 8 vasos de agua al día',
  emoji: '💧',
  color: '#3b82f6',
  category: 'health',
  status: 'active',
  difficulty: 'easy',
  frequency: 'daily',
  startDate: new Date(),
  reminderTime: '08:00',
  reminderEnabled: true,
  targetValue: 8,
  unit: 'glasses',
  xpReward: 50,
  coinsReward: 10,
});
```

**Parámetros:**
- `title` (required): Nombre del hábito
- `category`: Categoría (health, fitness, learning, etc)
- `frequency`: 'daily', 'weekly', 'monthly', 'custom'
- `difficulty`: 'very_easy' | 'easy' | 'medium' | 'hard' | 'very_hard'
- `status`: 'active' | 'paused' | 'completed' | 'abandoned'
- `color`: Código de color (hex)
- `startDate`: Fecha de inicio
- `targetValue`: Para hábitos medibles (ej: 8)
- `unit`: Unidad de medida (ej: 'glasses', 'minutes', 'km')
- `reminderTime`: Hora del recordatorio (HH:mm)
- `reminderEnabled`: Habilitar recordatorios
- `xpReward`: Puntos de experiencia por completación
- `coinsReward`: Monedas por completación

**Retorna:** El hábito creado con ID

#### `updateHabit(id, updates)`
Actualiza un hábito existente.

```typescript
await updateHabit('habit-123', {
  title: 'Nueva descripción',
  status: 'paused',
  reminderTime: '09:00',
});
```

**Parámetros:**
- `id`: ID del hábito a actualizar
- `updates`: Objeto con los campos a actualizar (parcial)

#### `deleteHabit(id)`
Elimina un hábito (soft delete).

```typescript
await deleteHabit('habit-123');
```

**Nota:** El hábito se marca como archived, no se elimina la data

#### `logHabit(habitId, completed, value?, notes?)`
Registra que se completó (o no) un hábito en el día actual.

```typescript
// Hábito booleano (completado/no completado)
await logHabit('habit-123', true);

// Hábito medible (con valor)
await logHabit('habit-456', true, 8, 'Bebí 8 vasos de agua');

// Hábito incompleto
await logHabit('habit-789', false, undefined, 'Muy ocupado hoy');
```

**Parámetros:**
- `habitId`: ID del hábito
- `completed`: boolean - Si se completó o no
- `value`: Valor medible (ej: 8 para 8 vasos)
- `notes`: Notas adicionales

**Retorna:** El log creado

#### `getHabitLogs(habitId, days?)`
Obtiene el historial de registros de un hábito.

```typescript
const logs = await getHabitLogs('habit-123', 30); // Últimos 30 días
```

**Parámetros:**
- `habitId`: ID del hábito
- `days`: Número de días (default: 30)

**Retorna:** Array de HabitLog

### Estadísticas

```typescript
const { stats } = useHabitsSupabase();

stats.total              // Total de hábitos
stats.active             // Hábitos activos
stats.paused             // Hábitos pausados
stats.completed          // Hábitos completados
stats.averageCompletion  // Porcentaje promedio de completitud
stats.longestCurrentStreak // Racha más larga actual
```

## Ejemplo Completo

```typescript
import { useHabitsSupabase } from '@/hooks/habits/useHabitsSupabase';

export function HabitsDashboard() {
  const { 
    habits, 
    stats, 
    addHabit, 
    updateHabit, 
    logHabit, 
    isLoading,
    error 
  } = useHabitsSupabase();

  const handleCreateHabit = async () => {
    try {
      await addHabit({
        title: '🏃 Ejercicio',
        category: 'fitness',
        frequency: 'daily',
        difficulty: 'medium',
        status: 'active',
        color: '#10b981',
        startDate: new Date(),
        reminderTime: '18:00',
        reminderEnabled: true,
        xpReward: 100,
        coinsReward: 25,
      });
    } catch (err) {
      console.error('Error creating habit:', err);
    }
  };

  const handleCompleteHabit = async (habitId: string) => {
    try {
      await logHabit(habitId, true, undefined, 'Completado!');
    } catch (err) {
      console.error('Error logging habit:', err);
    }
  };

  if (isLoading) {
    return <div>Cargando hábitos...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h1>Mis Hábitos ({stats.active})</h1>
      
      <div className="stats">
        <p>Completitud promedio: {stats.averageCompletion}%</p>
        <p>Racha más larga: {stats.longestCurrentStreak}🔥</p>
      </div>

      <button onClick={handleCreateHabit}>
        + Crear Nuevo Hábito
      </button>

      <div className="habits-list">
        {habits
          .filter(h => h.status === 'active')
          .map(habit => (
            <div key={habit.id} className="habit-card">
              <h3>{habit.emoji} {habit.title}</h3>
              <p>Racha: {habit.currentStreak}🔥</p>
              <p>Completitud: {habit.completionRate}%</p>
              <button onClick={() => handleCompleteHabit(habit.id)}>
                Completar Hoy
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}
```

## Modo Demo

Cuando no hay usuario autenticado, el hook funciona en "demo mode":
- Los datos se guardan en localStorage
- Los cambios se persisten localmente
- No se sincroniza con Supabase
- Al autenticarse, los datos se sincronizarán

## Actualización en Tiempo Real

Los cambios se reflejan inmediatamente:
1. Creas/editas/completas un hábito
2. Estado local se actualiza al instante
3. Supabase se actualiza en background
4. localStorage se sincroniza

No requiere polling o manual refresh

## Manejo de Errores

```typescript
const { addHabit, error } = useHabitsSupabase();

try {
  await addHabit({...});
} catch (err) {
  console.error('Error:', err.message);
}

// O monitorear el estado de error
useEffect(() => {
  if (error) {
    console.error('Error en hook:', error);
  }
}, [error]);
```

## TypeScript

Fully tipado con interfaces completas:

```typescript
import { 
  Habit, 
  HabitLog, 
  HabitFrequency,
  HabitCategory,
  HabitStatus,
  HabitDifficulty
} from '@/types/habit';

const { habits } = useHabitsSupabase();
// habits: Habit[]
```

## Performance

- Usa `useMemo` para cálculo eficiente de estadísticas
- Solo re-renderiza cuando los datos realmente cambian
- localStorage de respaldo para velocidad
- Manejo automático de transformación de datos

## Notas

- Los hábitos nunca se eliminan, solo se archivan
- Los logs históricos se mantienen siempre
- Las rayas (streaks) se calculan automáticamente
- Compatible con gamificación (XP, coins)
- Funciona offline con localStorage
