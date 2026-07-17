# 🎓 Módulo University - Servicios

Servicios completos para gestionar educación: cursos, exámenes, talleres y foros académicos.

## 📁 Archivos

- **`coursesService.ts`** - CRUD para cursos
- **`examsService.ts`** - CRUD para exámenes
- **`workshopsService.ts`** - CRUD para talleres
- **`forumsService.ts`** - CRUD para foros académicos

## 🗂️ Tablas de Base de Datos

### `courses`
Registra cursos activos o completados.

```typescript
interface Course {
  id: string
  user_id: string
  name: string           // Nombre del curso
  code: string          // Código (ej: MAT-101)
  professor: string     // Profesor
  credits: number       // Créditos académicos
  gpa: number          // Calificación actual
  active: boolean      // ¿Está activo?
  created_at: string
  updated_at: string
  deleted_at?: string
}
```

### `exams`
Registra exámenes realizados o próximos.

```typescript
interface Exam {
  id: string
  user_id: string
  subject: string       // Materia
  course_id: string     // Curso al que pertenece
  exam_date: string     // Fecha
  score: number         // Calificación obtenida
  total_score: number   // Puntos totales posibles
  location?: string     // Lugar del examen
  notes?: string
  created_at: string
  updated_at: string
  deleted_at?: string
}
```

### `workshops`
Registra talleres y seminarios asistidos.

```typescript
interface Workshop {
  id: string
  user_id: string
  subject: string       // Tema del taller
  course_id: string     // Curso relacionado
  workshop_date: string // Fecha
  location?: string     // Lugar
  instructor?: string   // Facilitador
  notes?: string
  created_at: string
  updated_at: string
  deleted_at?: string
}
```

### `forums`
Registra participación en foros académicos.

```typescript
interface Forum {
  id: string
  user_id: string
  course_id: string     // Curso
  title: string         // Tema de discusión
  discussion: string    // Contenido
  replies: number       // Número de respuestas
  completed: boolean    // ¿Completado?
  created_at: string
  updated_at: string
  deleted_at?: string
}
```

## 🚀 Uso del Hook `useUniversity`

### Ejemplo Básico

```typescript
'use client'

import { useUniversity } from '@/hooks/useUniversity'

export function UniversityDashboard() {
  const {
    courses,
    activeCourses,
    averageGPA,
    upcomingExams,
    pendingForums,
    getSummary,
  } = useUniversity()

  const summary = getSummary()

  return (
    <div>
      <h1>🎓 Resumen Académico</h1>
      <p>Cursos activos: {summary.activeCourses}</p>
      <p>Promedio GPA: {summary.averageGPA.toFixed(2)}</p>
      <p>Exámenes próximos: {summary.upcomingExamsCount}</p>
      <p>Foros pendientes: {summary.pendingForumsCount}</p>
    </div>
  )
}
```

### Crear Curso

```typescript
const { createCourse, createCourseLoading } = useUniversity()

const handleCreateCourse = async () => {
  await createCourse({
    name: 'Cálculo I',
    code: 'MAT-101',
    professor: 'Dr. García',
    credits: 4,
    gpa: 0,
    active: true,
    user_id: userId,
  })
}
```

### Obtener Exámenes Próximos

```typescript
const { upcomingExams } = useUniversity()

upcomingExams.forEach(exam => {
  console.log(`${exam.subject}: ${exam.exam_date}`)
})
```

### Crear Examen

```typescript
const { createExam } = useUniversity()

await createExam({
  subject: 'Cálculo I',
  course_id: courseId,
  exam_date: '2026-08-15',
  score: 95,
  total_score: 100,
  location: 'Aula 101',
  user_id: userId,
})
```

### Obtener Talleres Próximos

```typescript
const { upcomingWorkshops } = useUniversity()

upcomingWorkshops.forEach(workshop => {
  console.log(`${workshop.subject}: ${workshop.workshop_date}`)
})
```

### Crear Taller

```typescript
const { createWorkshop } = useUniversity()

await createWorkshop({
  subject: 'Python Avanzado',
  course_id: courseId,
  workshop_date: '2026-07-20',
  instructor: 'Prof. López',
  location: 'Lab 5',
  user_id: userId,
})
```

### Obtener Foros Pendientes

```typescript
const { pendingForums } = useUniversity()

pendingForums.forEach(forum => {
  console.log(`${forum.title}: ${forum.replies} respuestas`)
})
```

### Crear Foro

```typescript
const { createForum } = useUniversity()

await createForum({
  course_id: courseId,
  title: 'Debate sobre Cambio Climático',
  discussion: 'Discusión sobre...',
  replies: 0,
  completed: false,
  user_id: userId,
})
```

### Marcar Foro Completado

```typescript
const { markForumCompleted } = useUniversity()

await markForumCompleted(forumId)
```

### Obtener Exámenes de un Curso

```typescript
const { useExamsByCourse } = useUniversity()
const { data: exams } = useExamsByCourse(courseId)
```

### Obtener Promedio GPA

```typescript
const { averageGPA, totalCredits } = useUniversity()

console.log(`Promedio: ${averageGPA.toFixed(2)}`)
console.log(`Créditos totales: ${totalCredits}`)
```

## 📚 Métodos Disponibles

### Cursos

| Método | Parámetros | Retorna | Descripción |
|--------|-----------|---------|------------|
| `getAllCourses()` | - | `Course[]` | Obtener todos |
| `getCourseById(id)` | `id: string` | `Course \| null` | Obtener uno |
| `getActiveCourses()` | - | `Course[]` | Cursos activos |
| `getCompletedCourses()` | - | `Course[]` | Cursos completados |
| `getAverageGPA()` | - | `number` | Promedio GPA |
| `getTotalCredits()` | - | `number` | Total de créditos |
| `getCoursesByGPA(desc)` | `descending?: boolean` | `Course[]` | Ordenar por GPA |
| `createCourse(data)` | `CourseData` | `Course \| null` | Crear |
| `updateCourse(id, updates)` | `id, Partial<Course>` | `Course \| null` | Actualizar |
| `markCourseAsCompleted(id)` | `id: string` | `Course \| null` | Marcar completado |
| `deleteCourse(id)` | `id: string` | `boolean` | Eliminar |

### Exámenes

| Método | Parámetros | Retorna | Descripción |
|--------|-----------|---------|------------|
| `getAllExams()` | - | `Exam[]` | Obtener todos |
| `getExamById(id)` | `id: string` | `Exam \| null` | Obtener uno |
| `getExamsByCourseId(id)` | `courseId: string` | `Exam[]` | Exámenes de un curso |
| `getUpcomingExams(days)` | `days?: number` | `Exam[]` | Próximos N días |
| `getPastExams()` | - | `Exam[]` | Exámenes pasados |
| `getAverageScore()` | - | `number` | Promedio de notas |
| `getExamsByScore(desc)` | `descending?: boolean` | `Exam[]` | Ordenar por score |
| `createExam(data)` | `ExamData` | `Exam \| null` | Crear |
| `updateExam(id, updates)` | `id, Partial<Exam>` | `Exam \| null` | Actualizar |
| `deleteExam(id)` | `id: string` | `boolean` | Eliminar |

### Talleres

| Método | Parámetros | Retorna | Descripción |
|--------|-----------|---------|------------|
| `getAllWorkshops()` | - | `Workshop[]` | Obtener todos |
| `getWorkshopById(id)` | `id: string` | `Workshop \| null` | Obtener uno |
| `getWorkshopsByCourseId(id)` | `courseId: string` | `Workshop[]` | Talleres de curso |
| `getUpcomingWorkshops(days)` | `days?: number` | `Workshop[]` | Próximos N días |
| `getPastWorkshops()` | - | `Workshop[]` | Talleres pasados |
| `getWorkshopsByInstructor(name)` | `instructor: string` | `Workshop[]` | Por instructor |
| `createWorkshop(data)` | `WorkshopData` | `Workshop \| null` | Crear |
| `updateWorkshop(id, updates)` | `id, Partial<Workshop>` | `Workshop \| null` | Actualizar |
| `deleteWorkshop(id)` | `id: string` | `boolean` | Eliminar |

### Foros

| Método | Parámetros | Retorna | Descripción |
|--------|-----------|---------|------------|
| `getAllForums()` | - | `Forum[]` | Obtener todos |
| `getForumById(id)` | `id: string` | `Forum \| null` | Obtener uno |
| `getForumsByCourseId(id)` | `courseId: string` | `Forum[]` | Foros de curso |
| `getPendingForums()` | - | `Forum[]` | Foros pendientes |
| `getCompletedForums()` | - | `Forum[]` | Foros completados |
| `getMostActiveForums(limit)` | `limit?: number` | `Forum[]` | Top más activos |
| `createForum(data)` | `ForumData` | `Forum \| null` | Crear |
| `updateForum(id, updates)` | `id, Partial<Forum>` | `Forum \| null` | Actualizar |
| `incrementReplies(id)` | `id: string` | `Forum \| null` | +1 respuesta |
| `markForumAsCompleted(id)` | `id: string` | `Forum \| null` | Marcar completado |
| `deleteForum(id)` | `id: string` | `boolean` | Eliminar |

## ✅ Ventajas

✨ CRUD completo para 4 tablas
✨ Cálculos académicos (GPA, promedios)
✨ Búsqueda avanzada por curso
✨ Filtrado por estado (activo, completado, pendiente)
✨ Caching automático con React Query
✨ Manejo de errores completo
✨ TypeScript tipado
✨ Soft deletes
✨ Resumen académico automático

## 📊 Resumen de University

**Total:** 4 servicios completamente funcionales

