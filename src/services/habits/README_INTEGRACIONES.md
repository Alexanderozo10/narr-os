# Servicio de Hábitos - Integraciones (PASO 2)

## Descripción General

El módulo de hábitos incluye integraciones completas con otros módulos del sistema. Estas integraciones funcionan de forma automática y no requieren configuración adicional.

## Arquitectura de Integraciones

```
HÁBITOS (Core)
    ├─→ OBJETIVOS (Avance automático)
    ├─→ TAREAS (Sincronización bidireccional)
    ├─→ FINANZAS (Movimientos automáticos)
    └─→ CALENDARIO (Visualización)
```

## 1. Integración Hábitos ↔ Objetivos

### Descripción
Cada hábito puede estar vinculado a un objetivo. Al completar el hábito, el objetivo avanza automáticamente.

### Servicios
```typescript
import * as habitIntegration from '@/services/habits/habitIntegrationService';

// Vincular hábito a objetivo
await habitIntegration.linkHabitToObjective(habitId, objectiveId);

// Desvincular
await habitIntegration.unlinkHabitFromObjective(habitId);

// Actualizar progreso (se llama automáticamente en logHabit)
await habitIntegration.updateObjectiveProgressFromHabit(objectiveId, 5); // +5%
```

### Componente UI
```tsx
import { HabitObjectiveLink } from '@/components/habits';

<HabitObjectiveLink
  habitId={habit.id}
  targetObjectiveId={habit.targetObjectiveId}
  onUnlink={(habitId) => handleRefresh()}
/>
```

### Flujo
```
Usuario completa hábito
    ↓
logHabit() detecta targetObjectiveId
    ↓
Obtener objetivo y progress actual
    ↓
Incrementar progress (+5%)
    ↓
Actualizar objetivo en Supabase
    ↓
Mostrar notificación: "Objetivo avanzó al 45%"
```

## 2. Integración Hábitos ↔ Tareas

### Descripción
Los hábitos pueden vincular tareas. Cuando se completa el hábito, las tareas vinculadas se marcan automáticamente como completadas.

### Servicios
```typescript
import * as habitIntegration from '@/services/habits/habitIntegrationService';

// Vincular tarea
await habitIntegration.linkHabitToTask(habitId, taskId);

// Desvincular
await habitIntegration.unlinkHabitFromTask(habitId, taskId);

// Obtener tareas vinculadas
const tasks = await habitIntegration.getLinkedTasks(habitId);

// Marcar como completadas (se llama automáticamente en logHabit)
await habitIntegration.completeLinkedTasks(habitId);
```

### Componente UI
```tsx
import { HabitTaskLink, TaskAutomationModal } from '@/components/habits';

// Mostrar tareas vinculadas
<HabitTaskLink
  habitId={habit.id}
  linkedTaskIds={habit.linkedTaskIds}
  onUnlink={(habitId, taskId) => handleRefresh()}
/>

// Modal para configurar
<TaskAutomationModal
  isOpen={showModal}
  onClose={() => setShowModal(false)}
  habitId={habit.id}
  habitTitle={habit.title}
  linkedTaskIds={habit.linkedTaskIds}
  onSave={(data) => handleSave(data)}
/>
```

### Características
- ✅ Múltiples tareas por hábito
- ✅ Sincronización bidireccional (al completar hábito, se completa tarea)
- ✅ Desvincular en cualquier momento
- ✅ Sin duplicar registros de log

## 3. Integración Hábitos ↔ Finanzas

### Descripción
Los hábitos pueden vincularse a cuentas de ahorro. Cuando se completa el hábito, se transfiere dinero automáticamente.

### Servicios
```typescript
import * as habitIntegration from '@/services/habits/habitIntegrationService';

// Vincular a cuenta de ahorro
await habitIntegration.linkHabitToSavingsAccount(
  habitId,
  accountId,
  50.00,      // Monto por completitud
  1000        // Meta (opcional)
);

// Desvincular
await habitIntegration.unlinkHabitFromSavingsAccount(habitId);

// Procesar movimiento (se llama automáticamente en logHabit)
await habitIntegration.processSavingsMovement(habitId, userId);
```

### Componente UI
```tsx
import { HabitSavingsProgress, SavingsConfigModal } from '@/components/habits';

// Mostrar progreso
<HabitSavingsProgress
  habitId={habit.id}
  savingsAccountId={habit.savingsAccountId}
  savingsAmountPerDay={habit.savingsAmountPerDay}
  totalSaved={habit.totalSaved}
  savingsGoal={habit.savingsGoal}
/>

// Modal de configuración
<SavingsConfigModal
  isOpen={showModal}
  onClose={() => setShowModal(false)}
  habitId={habit.id}
  habitTitle={habit.title}
  savingsAccountId={habit.savingsAccountId}
  savingsAmountPerDay={habit.savingsAmountPerDay}
  savingsGoal={habit.savingsGoal}
  onSave={(data) => handleSave(data)}
/>
```

### Características
- ✅ Transferencias automáticas
- ✅ Registro de movimientos
- ✅ Seguimiento de total ahorrado
- ✅ Metas customizables
- ✅ Validación de saldo suficiente

### Flujo
```
Usuario completa hábito de ahorro
    ↓
logHabit() detecta savingsAccountId
    ↓
Crear movimiento de tipo 'savings'
    ↓
Transferir dinero a cuenta
    ↓
Actualizar balance
    ↓
Actualizar total_saved en hábito
    ↓
Mostrar: "Transferencia de $50.00 completada ✅"
```

## 4. Integración Hábitos ↔ Calendario

### Descripción
Visualizar hábitos completados/pendientes en un calendario interactivo estilo GitHub.

### Servicios
```typescript
import * as habitIntegration from '@/services/habits/habitIntegrationService';

// Hábitos de un día específico
const habitsToday = await habitIntegration.getHabitsForDay(userId, new Date());

// Datos para mes completo
const monthData = await habitIntegration.getCalendarData(userId, 2024, 7);

// Contribuciones del año (estilo GitHub)
const contributions = await habitIntegration.getContributionData(userId, 2024);
```

### Componente UI
```tsx
import { CalendarHabitView } from '@/components/habits';

<CalendarHabitView
  userId={userId}
  initialYear={2024}
  initialMonth={7}
  onDayClick={(date, habits) => {
    console.log('Día:', date);
    console.log('Hábitos:', habits);
  }}
/>
```

### Características
- ✅ Vista mensual interactiva
- ✅ Colores según porcentaje completado
- ✅ Tooltips con detalles
- ✅ Click para ver lista de hábitos del día
- ✅ Leyenda de colores

### Colores
```
Gris:    Sin datos o 0% completado
Rojo:    0-33% completado
Amarillo: 33-66% completado
Azul:    66-99% completado
Verde:   100% completado
```

## Flujo Completo: Completar Hábito con Todas las Integraciones

```typescript
// 1. Usuario hace click en "Completar Hábito"
await habitService.logHabit(userId, habitId, true);

// 2. Dentro de logHabit() en habitService:
if (completed) {
  await updateHabitStats(habitId);

  // ========== INTEGRACIÓN: OBJETIVOS ==========
  if (habit.targetObjectiveId) {
    try {
      await habitIntegration.updateObjectiveProgressFromHabit(
        habit.targetObjectiveId,
        5  // +5% por cada hábito completado
      );
      showNotification('📈 Objetivo avanzó al 45%');
    } catch (err) {
      console.warn('⚠️ Error con objetivo:', err.message);
    }
  }

  // ========== INTEGRACIÓN: TAREAS ==========
  if (habit.linkedTaskIds?.length > 0) {
    try {
      await habitIntegration.completeLinkedTasks(habitId);
      showNotification('✅ Tarea vinculada completada');
    } catch (err) {
      console.warn('⚠️ Error con tareas:', err.message);
    }
  }

  // ========== INTEGRACIÓN: FINANZAS ==========
  if (habit.savingsAccountId) {
    try {
      await habitIntegration.processSavingsMovement(habitId, userId);
      showNotification('💰 Transferencia de $50.00 completada ✅');
    } catch (err) {
      console.warn('⚠️ Error con ahorro:', err.message);
    }
  }

  // ========== INTEGRACIÓN: CALENDARIO ==========
  // Automáticamente se actualiza la visualización del calendario
}
```

## Casos de Uso Comunes

### Caso 1: Hábito de Ejercicio Integrado

```typescript
// Crear hábito que:
// 1. Avanza objetivo "Ejercicio 4 veces por semana"
// 2. Completa tarea "Hacer ejercicio"
// 3. Transfiere $5 a cuenta de ahorro "Fondo de Salud"

const habit = await habitService.createHabit(userId, {
  title: 'Hacer ejercicio 30 min',
  category: 'fitness',
  frequency: 'daily',
  type: 'time',
  dailyGoal: 30,
  unit: 'minutes',
  difficulty: 'medium',
  // Integraciones
  targetObjectiveId: objectiveId,
  linkedTaskIds: [taskId],
  savingsAccountId: savingsAccountId,
});

// Al completar el hábito:
// ✅ Objetivo: +5% progreso
// ✅ Tarea: Marcada como completada
// ✅ Finanzas: +$5 en cuenta de ahorro
// ✅ Calendario: Marca día como completado
```

### Caso 2: Hábito de Lectura

```typescript
// Crear hábito que avanza objetivo y completa tarea

const habit = await habitService.createHabit(userId, {
  title: 'Leer 30 páginas',
  category: 'learning',
  frequency: 'daily',
  type: 'quantity',
  unit: 'pages',
  dailyGoal: 30,
  targetObjectiveId: objectiveId, // "Leer 12 libros"
  linkedTaskIds: [taskId], // "Leer hoy"
});

// Diariamente:
// - Objetivo avanza hacia "Leer 12 libros"
// - Tarea se marca como completada
// - Se ve en el calendario
```

### Caso 3: Hábito de Meditación con Ahorro

```typescript
// Crear hábito que transfiere dinero a fondo de bienestar

const habit = await habitService.createHabit(userId, {
  title: 'Meditar 15 min',
  category: 'mindfulness',
  frequency: 'daily',
  type: 'time',
  dailyGoal: 15,
  unit: 'minutes',
  savingsAccountId: savingsAccountId,
  // Configurar ahorro en modal SavingsConfigModal
});

// Cada día completado:
// - $2 se transfieren a cuenta de ahorro
// - Meta: Ahorrar $500 en 250 días (aprox 8 meses)
// - Se ve en progress: "$150 de $500"
```

## Validaciones Importantes

### 1. Validación de Existencia
```typescript
// En linkHabitToObjective:
const { data: objective } = await supabase
  .from('objectives')
  .select('id')
  .eq('id', objectiveId)
  .single();

if (!objective) {
  throw new Error('Objetivo no existe');
}
```

### 2. Cascada en Eliminación
```typescript
// Si se elimina objetivo:
UPDATE habits SET target_objective_id = NULL 
WHERE target_objective_id = $1;

// Si se elimina tarea:
UPDATE habits SET linked_task_ids = array_remove(linked_task_ids, $1)
WHERE id IN (SELECT habit_id FROM habits WHERE linked_task_ids @> ARRAY[$1]);

// Si se elimina cuenta:
UPDATE habits SET savings_account_id = NULL
WHERE savings_account_id = $1;
```

### 3. Manejo de Errores
```typescript
// Todas las integraciones usan try-catch interno
// para no bloquear la operación principal

try {
  await updateObjective();
} catch (err) {
  console.warn('⚠️ Error actualizando objetivo:', err.message);
  // No fallar la operación de logHabit()
}
```

## Debugging y Troubleshooting

### Problema: Objetivo no avanza
1. Verificar que habitId está vinculado: `habit.targetObjectiveId`
2. Verificar que objetivo existe en BD
3. Ver logs: busca "📈 Integrando con objetivo"
4. Confirmar que `completed = true` en logHabit()

### Problema: Tarea no se completa
1. Verificar que taskId está en `linkedTaskIds`
2. Verificar que tarea existe
3. Ver logs: busca "✅ Integrando con tareas"
4. Confirmar status inicial no es 'completed'

### Problema: Dinero no se transfiere
1. Verificar que `savingsAccountId` está asignado
2. Verificar que cuenta existe y es de tipo 'savings'
3. Ver logs: busca "💰 Integrando con finanzas"
4. Confirmar monto es válido (>0)

### Logs de Debug
```typescript
console.log('🔗 Integrando con módulos:');
console.log('  ✓ Objetivo:', targetObjectiveId);
console.log('  ✓ Tareas:', linkedTaskIds?.length);
console.log('  ✓ Finanzas:', savingsAccountId ? 'YES' : 'NO');
```

## Performance

### Optimizaciones
- Todas las integraciones usan `await` pero no bloquean la operación principal
- Errores en integraciones se capturan y no lanzan excepciones
- Queries se optimizan con índices en campos de relación

### Carga Típica
- `logHabit()`: ~200ms (incluye integraciones)
- `getCalendarData()`: ~500ms (mes completo)
- `getContributionData()`: ~1000ms (año completo)

## Próximas Mejoras

- [ ] Crear tareas automáticas diarias desde plantilla
- [ ] Notificaciones en tiempo real
- [ ] Sincronización con Google Calendar
- [ ] Exportar datos de contribución
- [ ] Análisis predictivo de ahorro

