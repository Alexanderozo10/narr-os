# 📚 Módulo Knowledge Hub - Servicios

Servicios completos para gestionar el centro de conocimiento: notas personales y documentos guardados.

## 📁 Archivos

- **`notesService.ts`** - CRUD para notas personales
- **`documentsService.ts`** - CRUD para documentos guardados

## 🗂️ Tablas de Base de Datos

### `notes`
Registra notas personales con categorización por colores y etiquetas.

```typescript
interface Note {
  id: string
  user_id: string
  title: string              // Título de la nota
  content: string            // Contenido de la nota
  tags: string[]            // Etiquetas (ej: ["importante", "trabajo"])
  color?: string            // Color (ej: "yellow", "red", "blue")
  pinned: boolean           // ¿Está fijada en la parte superior?
  created_at: string
  updated_at: string
  deleted_at?: string
}
```

### `documents`
Registra documentos guardados con metadatos de archivo.

```typescript
interface Document {
  id: string
  user_id: string
  title: string              // Nombre del documento
  file_url: string          // URL del archivo guardado
  file_type: string         // Tipo (ej: "pdf", "docx", "xlsx")
  file_size: number         // Tamaño en bytes
  category?: string         // Categoría (ej: "Trabajos", "Finanzas")
  tags: string[]            // Etiquetas
  created_at: string
  updated_at: string
  deleted_at?: string
}
```

## 🚀 Uso del Hook `useKnowledgeHub`

### Ejemplo Básico

```typescript
'use client'

import { useKnowledgeHub } from '@/hooks/useKnowledgeHub'

export function KnowledgeHubDashboard() {
  const {
    notes,
    pinnedNotes,
    documents,
    totalStorageUsed,
    getSummary,
  } = useKnowledgeHub()

  const summary = getSummary()

  return (
    <div>
      <h1>📚 Centro de Conocimiento</h1>
      <p>Notas totales: {summary.totalNotes}</p>
      <p>Notas fijadas: {summary.pinnedNotesCount}</p>
      <p>Documentos: {summary.totalDocuments}</p>
      <p>Almacenamiento: {(summary.totalStorageUsed / 1024 / 1024).toFixed(2)} MB</p>
    </div>
  )
}
```

### Crear Nota

```typescript
const { createNote, createNoteLoading } = useKnowledgeHub()

const handleCreateNote = async () => {
  await createNote({
    user_id: userId,
    title: 'Mi primera nota',
    content: 'Contenido de la nota...',
    tags: ['personal', 'importante'],
    color: 'yellow',
    pinned: false,
  })
}
```

### Obtener Notas Fijadas

```typescript
const { pinnedNotes } = useKnowledgeHub()

pinnedNotes.forEach(note => {
  console.log(`📌 ${note.title}`)
})
```

### Fijar/Desfijar Nota

```typescript
const { togglePin } = useKnowledgeHub()

await togglePin(noteId)
```

### Buscar Notas por Etiqueta

```typescript
const { useNotesByTag } = useKnowledgeHub()
const { data: importantNotes } = useNotesByTag('importante')

importantNotes.forEach(note => {
  console.log(`⭐ ${note.title}`)
})
```

### Obtener Notas por Color

```typescript
const { useNotesByColor } = useKnowledgeHub()
const { data: yellowNotes } = useNotesByColor('yellow')
```

### Crear Documento

```typescript
const { createDocument } = useKnowledgeHub()

await createDocument({
  user_id: userId,
  title: 'Contrato 2026',
  file_url: 'https://storage.example.com/contrato.pdf',
  file_type: 'pdf',
  file_size: 2048576, // 2 MB
  category: 'Legales',
  tags: ['contrato', 'importante'],
})
```

### Obtener Documentos por Categoría

```typescript
const { useDocumentsByCategory } = useKnowledgeHub()
const { data: legalDocs } = useDocumentsByCategory('Legales')
```

### Obtener Documentos por Tipo

```typescript
const { useDocumentsByType } = useKnowledgeHub()
const { data: pdfs } = useDocumentsByType('pdf')
```

### Buscar Documentos

```typescript
const { useDocumentsByTag } = useKnowledgeHub()
const { data: importantDocs } = useDocumentsByTag('importante')
```

### Búsqueda Global

```typescript
const { search } = useKnowledgeHub()

const results = await search('presupuesto')
console.log(`Notas encontradas: ${results.notes.length}`)
console.log(`Documentos encontrados: ${results.documents.length}`)
console.log(`Total: ${results.total}`)
```

## 📚 Métodos Disponibles

### Notas

| Método | Parámetros | Retorna | Descripción |
|--------|-----------|---------|------------|
| `getAllNotes()` | - | `Note[]` | Obtener todas |
| `getNoteById(id)` | `id: string` | `Note \| null` | Obtener una |
| `getPinnedNotes()` | - | `Note[]` | Notas fijadas |
| `getNotesByTag(tag)` | `tag: string` | `Note[]` | Por etiqueta |
| `getNotesByColor(color)` | `color: string` | `Note[]` | Por color |
| `getAllTags()` | - | `string[]` | Etiquetas únicas |
| `searchNotes(query)` | `query: string` | `Note[]` | Buscar |
| `createNote(data)` | `NoteData` | `Note \| null` | Crear |
| `updateNote(id, updates)` | `id, Partial<Note>` | `Note \| null` | Actualizar |
| `togglePin(id)` | `id: string` | `Note \| null` | Fijar/Desfijar |
| `deleteNote(id)` | `id: string` | `boolean` | Eliminar |

### Documentos

| Método | Parámetros | Retorna | Descripción |
|--------|-----------|---------|------------|
| `getAllDocuments()` | - | `Document[]` | Obtener todos |
| `getDocumentById(id)` | `id: string` | `Document \| null` | Obtener uno |
| `getDocumentsByCategory(cat)` | `category: string` | `Document[]` | Por categoría |
| `getDocumentsByType(type)` | `fileType: string` | `Document[]` | Por tipo |
| `getDocumentsByTag(tag)` | `tag: string` | `Document[]` | Por etiqueta |
| `searchDocuments(query)` | `query: string` | `Document[]` | Buscar |
| `getTotalStorageUsed()` | - | `number` | Bytes usados |
| `getDocumentsBySize(desc)` | `descending?: boolean` | `Document[]` | Ordenar |
| `getAllCategories()` | - | `string[]` | Categorías únicas |
| `getAllTags()` | - | `string[]` | Etiquetas únicas |
| `createDocument(data)` | `DocumentData` | `Document \| null` | Crear |
| `updateDocument(id, updates)` | `id, Partial<Document>` | `Document \| null` | Actualizar |
| `deleteDocument(id)` | `id: string` | `boolean` | Eliminar |

## ✅ Ventajas

✨ CRUD completo para 2 tablas
✨ Organización por etiquetas y colores
✨ Búsqueda avanzada en notas y documentos
✨ Gestión de almacenamiento
✨ Notas fijadas para acceso rápido
✨ Caching automático con React Query
✨ Manejo de errores completo
✨ TypeScript tipado
✨ Soft deletes
✨ Búsqueda global integrada

## 📊 Resumen de Knowledge Hub

**Total:** 2 servicios completamente funcionales
**Métodos:** 20+
**Características:** Organización, búsqueda, gestión de almacenamiento
