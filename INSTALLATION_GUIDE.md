# NARR OS Sprint 3 - Guía de Instalación

## Resumen Ejecutivo

Este documento contiene la arquitectura completa de base de datos para NARR OS. Incluye:

- **10 Módulos:** Usuarios, Tareas, Hábitos, Calendario, Finanzas, CRM, Universidad, Knowledge Hub, Gamificación, IA
- **100+ Tablas:** Diseñadas para normalización 3NF
- **RLS Completo:** Políticas de seguridad a nivel de base de datos
- **Índices Optimizados:** Para queries de alto rendimiento
- **Escalable:** Soporta millones de registros por usuario

---

## Archivos Entregados

### 1. DATABASE_DESIGN.md
Especificación completa de todas las tablas con:
- Campos y tipos de datos
- Primary keys y foreign keys
- Índices
- Restricciones
- Descripción de propósito

### 2. SCHEMA_SQL.sql
Script SQL completo (700+ líneas) que contiene:
- Creación de todas las tablas
- Extensiones necesarias
- Índices
- Triggers para updated_at
- Views útiles

### 3. RLS_POLICIES.sql
Políticas de Row Level Security:
- 50+ policies
- Cobertura completa de todas las tablas
- Patrones reutilizables

### 4. DESIGN_DECISIONS.md
Documentación de decisiones técnicas:
- Justificación de cada decisión
- Alternativas consideradas y rechazadas
- Estrategia de escalamiento futuro

### 5. INSTALLATION_GUIDE.md
Este archivo - instrucciones paso a paso

---

## Instalación en Supabase

### Opción A: Instalación Manual (Recomendado para exploración)

#### Paso 1: Acceder a Supabase SQL Editor

1. Ve a https://app.supabase.com
2. Selecciona tu proyecto NARR OS
3. Abre "SQL Editor" en el sidebar izquierdo

#### Paso 2: Ejecutar SCHEMA_SQL.sql

1. Abre `SCHEMA_SQL.sql`
2. Copia el contenido completo
3. En SQL Editor, pega el contenido
4. Haz clic en "Run" (botón verde)
5. Espera a que complete (2-5 segundos)

**Verificación:**
```sql
-- Ejecuta en SQL Editor para verificar
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;
```

Deberías ver ~100 tablas listadas.

#### Paso 3: Ejecutar RLS_POLICIES.sql

1. Abre `RLS_POLICIES.sql`
2. Copia el contenido completo
3. En SQL Editor, pega el contenido
4. Haz clic en "Run"
5. Espera a que complete

**Verificación:**
```sql
-- Verificar RLS habilitado
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
AND rowsecurity = true 
LIMIT 10;
```

### Opción B: Via CLI (Para CI/CD)

Si tienes Supabase CLI instalado:

```bash
# Instalar CLI (si no lo tienes)
npm install -g @supabase/cli

# Configurar proyecto
supabase link --project-ref ihnwjifuumefxfnyqwad

# Ejecutar migraciones
supabase migration up

# O directamente:
psql postgresql://[usuario]:[password]@db.ihnwjifuumefxfnyqwad.supabase.co:5432/postgres < SCHEMA_SQL.sql
psql postgresql://[usuario]:[password]@db.ihnwjifuumefxfnyqwad.supabase.co:5432/postgres < RLS_POLICIES.sql
```

---

## Verificación Post-instalación

### 1. Verificar Tablas Creadas

```sql
-- Contar tablas creadas
SELECT COUNT(*) as table_count
FROM information_schema.tables
WHERE table_schema = 'public';
-- Esperado: ~100

-- Ver todas las tablas
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;
```

### 2. Verificar RLS Habilitado

```sql
-- Contar tablas con RLS
SELECT COUNT(*)
FROM pg_tables
WHERE schemaname = 'public'
AND rowsecurity = true;
-- Esperado: ~80

-- Listar políticas
SELECT tablename, policyname
FROM pg_policies
WHERE schemaname = 'public'
LIMIT 20;
```

### 3. Verificar Índices

```sql
-- Contar índices
SELECT COUNT(*) as index_count
FROM pg_indexes
WHERE schemaname = 'public';
-- Esperado: 150+

-- Ver índices por tabla
SELECT tablename, indexname
FROM pg_indexes
WHERE schemaname = 'public'
AND tablename LIKE 'task%';
```

### 4. Probar Inserción Básica

```sql
-- Insertar un usuario de prueba
-- NOTA: Debes ser admin o conocer el user_id
INSERT INTO user_settings (user_id, theme)
VALUES (auth.uid(), 'dark')
ON CONFLICT (user_id) DO UPDATE SET theme = 'dark';

-- Verificar
SELECT * FROM user_settings WHERE user_id = auth.uid();
```

---

## Integración con Aplicación Next.js

### 1. Actualizar Tipos TypeScript

Crear `src/types/database.ts`:

```typescript
export interface User {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  profile_picture_url: string | null;
  bio: string | null;
  timezone: string;
  language: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface Task {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  category_id: string | null;
  status_id: string;
  priority_id: string | null;
  due_date: string | null;
  progress: number;
  created_at: string;
  updated_at: string;
}

export interface Habit {
  id: string;
  user_id: string;
  name: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  color: string;
  is_active: boolean;
  created_at: string;
}

// ... Agrega más tipos según sea necesario
```

### 2. Crear Cliente Supabase Tipado

```typescript
// src/lib/supabase.ts
import { createBrowserClient } from '@supabase/ssr';
import type { Database } from '@/types/database';

export const supabase = createBrowserClient<Database>(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
```

### 3. Crear Hooks para Cada Módulo

```typescript
// src/hooks/useTasks.ts
import { useQuery, useMutation } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';

export function useTasks() {
  return useQuery({
    queryKey: ['tasks'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .is('deleted_at', null)
        .order('due_date', { ascending: true });
      
      if (error) throw error;
      return data;
    },
  });
}

export function useCreateTask() {
  return useMutation({
    mutationFn: async (task) => {
      const { data, error } = await supabase
        .from('tasks')
        .insert([task])
        .select();
      
      if (error) throw error;
      return data[0];
    },
  });
}
```

---

## Mejores Prácticas

### Queries Seguras

```typescript
// ✅ BIEN: Usa supabase client (sabe tu user_id)
const { data } = await supabase
  .from('tasks')
  .select('*');
// RLS automáticamente filtra por tu user_id

// ❌ MAL: Incluir user_id manualmente
const { data } = await supabase
  .from('tasks')
  .select('*')
  .eq('user_id', userId); // Innecesario, RLS lo hace
```

### Actualizaciones Masivas

```typescript
// ✅ BIEN: Actualizar múltiples registros
const { error } = await supabase
  .from('tasks')
  .update({ status_id: doneStatusId })
  .in('id', taskIds); // IN para múltiples

// ❌ MAL: Loop individual
for (const id of taskIds) {
  await supabase.from('tasks').update({...}).eq('id', id);
}
```

### Relaciones (Joins)

```typescript
// ✅ BIEN: Usar select con relaciones
const { data } = await supabase
  .from('tasks')
  .select(`
    *,
    category:task_categories(*),
    status:task_statuses(*),
    tags:task_tag_assignments(tag:task_tags(*))
  `);

// Retorna estructura nested completa
```

### Paginación

```typescript
const PAGE_SIZE = 20;

const { data, error, count } = await supabase
  .from('tasks')
  .select('*', { count: 'exact' })
  .order('due_date', { ascending: true })
  .range(page * PAGE_SIZE, (page + 1) * PAGE_SIZE - 1);
```

---

## Troubleshooting

### Problema: "Permission denied"
**Causa:** RLS bloqueando acceso
**Solución:** Verificar que estás autenticado (`auth.uid()`)

```sql
-- Verificar tu user_id
SELECT auth.uid();

-- Verificar policies
SELECT * FROM pg_policies 
WHERE tablename = 'tasks';
```

### Problema: "Relation does not exist"
**Causa:** Tablas no creadas
**Solución:** Ejecutar SCHEMA_SQL.sql nuevamente

### Problema: Queries lentas
**Causa:** Falta índices o query ineficiente
**Solución:** Usar EXPLAIN ANALYZE

```sql
EXPLAIN ANALYZE
SELECT * FROM tasks
WHERE user_id = 'uuid-here'
AND due_date > NOW()
ORDER BY due_date;
```

### Problema: "Constraint violation"
**Causa:** Datos inválidos (NULL donde NOT NULL, etc)
**Solución:** Verificar schema y validar en cliente

---

## Próximos Pasos

### Fase 1: Datos de Prueba (Sprint 4)
- Crear seed data para desarrollo
- Poblaciones realistas para testing

### Fase 2: APIs (Sprint 5)
- Crear endpoints REST/GraphQL
- Validación en servidor
- Error handling robusto

### Fase 3: Lógica de Negocio (Sprint 6)
- Cálculos de Life Score
- Generación de logros
- Recomendaciones IA

### Fase 4: Frontend (Sprint 7+)
- Componentes para cada módulo
- Visualización de datos
- Interactividad usuario

---

## Referencia Rápida

### Crear Migración Nueva

```bash
# Crear archivo de migración
touch migrations/006_my_changes.sql

# En el archivo:
cat > migrations/006_my_changes.sql << 'EOF'
-- Cambios en versionX
ALTER TABLE users ADD COLUMN preferences JSONB DEFAULT '{}';

-- Rollback
-- ALTER TABLE users DROP COLUMN preferences;
EOF

# Ejecutar
supabase db push
```

### Ver Estado de Migraciones

```sql
-- Ver cuál es la versión actual (manual tracking)
-- Sugerencia: crear tabla version_control
CREATE TABLE schema_version (
    id INT PRIMARY KEY,
    version VARCHAR,
    applied_at TIMESTAMP DEFAULT NOW()
);
```

### Backup y Restore

```bash
# Backup completo
pg_dump postgresql://user:password@db.url/postgres > backup.sql

# Restore
psql postgresql://user:password@db.url/postgres < backup.sql

# Via Supabase CLI
supabase db pull # Descargar schema actual
```

---

## Soporte

Para preguntas sobre el schema:

1. **Documentación:** Ver DATABASE_DESIGN.md
2. **Decisiones:** Ver DESIGN_DECISIONS.md
3. **Queries:** Ver ejemplos en INSTALLATION_GUIDE.md
4. **Bugs:** Abrir issue en repositorio

---

**Versión:** 1.0
**Fecha:** July 2026
**Módulos:** 10
**Tablas:** 100+
**Políticas RLS:** 50+
**Índices:** 150+

¡NARR OS Sprint 3 está listo para comenzar el desarrollo! 🚀
