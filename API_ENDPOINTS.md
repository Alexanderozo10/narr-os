# NARR OS - API Endpoints para Tareas

## Base URL
```
http://localhost:3000/api
```

## Autenticación
Todos los endpoints requieren sesión autenticada en Supabase. Las cookies se envían automáticamente.

---

## Endpoints

### 1. GET /tasks
**Obtener todas las tareas del usuario**

```bash
curl http://localhost:3000/api/tasks
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "title": "Completar proyecto",
      "description": "...",
      "progress": 60,
      "due_date": "2026-07-15",
      "created_at": "2026-07-11T10:00:00Z",
      "updated_at": "2026-07-11T10:00:00Z",
      "deleted_at": null
    }
  ],
  "count": 3
}
```

---

### 2. POST /tasks
**Crear una nueva tarea**

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Nueva tarea",
    "description": "Descripción opcional",
    "due_date": "2026-07-20",
    "progress": 0
  }'
```

**Request Body:**
```json
{
  "title": "string (requerido)",
  "description": "string (opcional)",
  "due_date": "YYYY-MM-DD (opcional)",
  "progress": "number 0-100 (opcional, default: 0)"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "nuevo-uuid",
    "user_id": "uuid",
    "title": "Nueva tarea",
    "description": "Descripción opcional",
    "progress": 0,
    "due_date": "2026-07-20",
    "created_at": "2026-07-11T10:00:00Z",
    "updated_at": "2026-07-11T10:00:00Z"
  },
  "message": "Tarea creada exitosamente"
}
```

---

### 3. GET /tasks/[id]
**Obtener una tarea específica**

```bash
curl http://localhost:3000/api/tasks/uuid-aqui
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "user_id": "uuid",
    "title": "Completar proyecto",
    ...
  }
}
```

**Errores:**
- `404`: Tarea no encontrada o no pertenece al usuario
- `401`: No autenticado

---

### 4. PUT /tasks/[id]
**Actualizar una tarea**

```bash
curl -X PUT http://localhost:3000/api/tasks/uuid-aqui \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Título actualizado",
    "progress": 75
  }'
```

**Request Body (todos opcionales):**
```json
{
  "title": "string",
  "description": "string",
  "due_date": "YYYY-MM-DD",
  "progress": "number 0-100",
  "status_id": "uuid",
  "priority_id": "uuid",
  "category_id": "uuid"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Título actualizado",
    "progress": 75,
    ...
  },
  "message": "Tarea actualizada exitosamente"
}
```

---

### 5. DELETE /tasks/[id]
**Eliminar una tarea (soft delete)**

```bash
curl -X DELETE http://localhost:3000/api/tasks/uuid-aqui
```

**Response (200):**
```json
{
  "success": true,
  "message": "Tarea eliminada exitosamente"
}
```

---

## Códigos de Error

| Código | Mensaje | Causa |
|--------|---------|-------|
| 400 | El título es requerido | Falta campo requerido |
| 401 | No autenticado | Sesión expirada o no existe |
| 404 | Tarea no encontrada | ID inválido o no pertenece al usuario |
| 500 | Error interno del servidor | Error en Supabase o servidor |

---

## Ejemplos en JavaScript

### Obtener tareas
```javascript
const response = await fetch('/api/tasks');
const { data: tasks } = await response.json();
```

### Crear tarea
```javascript
const response = await fetch('/api/tasks', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'Nueva tarea',
    description: 'Descripción',
    due_date: '2026-07-20'
  })
});
const { data: newTask } = await response.json();
```

### Actualizar progreso
```javascript
const response = await fetch('/api/tasks/uuid', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ progress: 75 })
});
```

### Eliminar tarea
```javascript
await fetch('/api/tasks/uuid', { method: 'DELETE' });
```

---

## Seguridad

✅ **Implementado:**
- Autenticación requerida (Supabase Auth)
- Validación de propiedad (solo tu datos)
- Soft delete (nunca se pierden datos)
- Validación de entrada
- Manejo de errores

⚠️ **Nota:** Los endpoints usan cookies de sesión automáticamente. No es necesario enviar tokens manualmente.
