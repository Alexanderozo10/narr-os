# NARR OS - Decisiones de Diseño y Estrategia de Migraciones

## Decisiones Arquitectónicas

### 1. Normalización y Estructura

#### Decisión: Tercera Forma Normal (3NF)
**Justificación:**
- Elimina redundancia de datos
- Facilita mantenimiento y actualizaciones
- Reduce anomalías de actualización
- Mejora integridad referencial

**Implementación:**
- Tablas separadas por entidad (usuarios, tareas, hábitos, etc.)
- Relaciones one-to-many mediante foreign keys
- Relaciones many-to-many mediante tablas de unión

---

### 2. Identificadores (IDs)

#### Decisión: UUID como Primary Key
**Justificación:**
- Distribuido: sin problemas en replicación
- Seguridad: no exposición de secuencias
- Escalabilidad: funciona bien con sharding
- Independencia: generado en cliente si es necesario

**Implementación:**
```sql
id UUID PRIMARY KEY DEFAULT gen_random_uuid()
```

**Alternativa rechazada:** BIGINT/SERIAL
- Requiere coordinación centralizada
- Expone información de crecimiento

---

### 3. Auditoría y Soft Deletes

#### Decisión: Campos de Auditoría Standard
**Justificación:**
- created_at: timestamp de creación
- updated_at: timestamp de actualización
- deleted_at: soft delete (null = activo)

**Beneficios:**
- Recuperación de datos eliminados
- Historial de cambios
- Cumplimiento normativo
- Sin impacto en queries normales (WHERE deleted_at IS NULL)

**Implementación:**
```sql
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
deleted_at TIMESTAMP -- NULL = no eliminado
```

---

### 4. Row Level Security (RLS)

#### Decisión: RLS Habilitado en Todas las Tablas de Usuario
**Justificación:**
- Seguridad a nivel de base de datos
- No depende de lógica de aplicación
- Imposible acceder datos sin auth
- Rendimiento: filtrado en DB

**Patrón Base:**
```sql
CREATE POLICY "Users can view their own data"
    ON table_name FOR SELECT
    USING (auth.uid() = user_id);
```

**Casos Especiales:**

1. **Datos Compartidos (ej: forum_replies):**
```sql
USING (
    EXISTS (
        SELECT 1 FROM parent_table p
        WHERE p.id = table_name.parent_id
        AND p.user_id = auth.uid()
    )
)
```

2. **Tareas Asignadas:**
```sql
USING (auth.uid() = user_id OR auth.uid() = assigned_to)
```

---

### 5. Relaciones Many-to-Many

#### Decisión: Tablas de Unión Explícitas
**Justificación:**
- Claridad: relación explícita
- Metadatos: posibilidad de agregar campos
- Performance: índices optimizados
- Mantenibilidad: FK en ambos lados

**Ejemplo (tasks ↔ tags):**
```sql
CREATE TABLE task_tag_assignments (
    task_id UUID REFERENCES tasks(id),
    tag_id UUID REFERENCES task_tags(id),
    UNIQUE(task_id, tag_id)
)
```

---

### 6. Datos Flexibles (JSONB)

#### Decisión: JSONB para Datos Semi-estructurados
**Uso:**
- `preferences` JSONB: preferencias por módulo
- `trigger` JSONB: condiciones de automatización
- `action` JSONB: acciones a ejecutar
- `criteria` JSONB: criterios de logros/misiones

**Justificación:**
- Flexibilidad sin migraciones
- Query support: PostgreSQL @> operator
- Indexable: GIN indexes
- Versionable: v1.0, v2.0 sin schema change

**Alternativa rechazada:** Columnas adicionales
- Causaría explosión de columnas
- Rigidez para cambios futuros

---

### 7. Enumeraciones (ENUM)

#### Decisión: ENUM vs VARCHAR con CHECK
**Usado:** VARCHAR con CHECK para mayor flexibilidad

**Justificación:**
- CHECK constraints igual de rápidas
- VARCHAR: más flexible para cambios
- ENUM: requiere ALTER TYPE (más rigidez)
- Ejemplos:
```sql
status VARCHAR CHECK (status IN ('todo', 'in_progress', 'done'))
type VARCHAR CHECK (type IN ('income', 'expense', 'transfer'))
```

---

### 8. Índices

#### Decisión: Índices Estratégicos por Caso de Uso
**Patrón:** Índices simples y compuestos

**Índices por Tipo:**

1. **Foreign Keys:**
```sql
CREATE INDEX idx_table_user_id ON table_name(user_id)
```

2. **Filtros Temporales:**
```sql
CREATE INDEX idx_table_date ON table_name(user_id, date DESC)
```

3. **Soft Deletes:**
```sql
CREATE INDEX idx_table_deleted ON table_name(user_id, deleted_at)
```

4. **Búsquedas:**
```sql
CREATE INDEX idx_table_name ON table_name(name) WHERE deleted_at IS NULL
```

5. **Combinaciones:**
```sql
CREATE INDEX idx_compound ON table_name(user_id, status, date DESC)
```

**Rechazo de:** Full-text search indexes (usar Algolia/ElasticSearch después)

---

### 9. Restricciones de Integridad

#### Decisión: Máxima Integridad en BD
**Implementado:**
- NOT NULL en campos requeridos
- UNIQUE para emails, pares (user_id, module)
- CHECK constraints para enumeraciones
- FOREIGN KEY para referencias

**Beneficio:** Imposible estado inválido en BD

---

### 10. Vistas (Views)

#### Decisión: Vistas para Queries Comunes
**Implementadas:**
- `user_pending_tasks`: Tareas no terminadas
- `today_completed_habits`: Hábitos completados hoy
- `financial_summary`: Resumen financiero
- `active_opportunities`: Oportunidades en pipeline

**Justificación:**
- Reutilización de queries
- Documentación de queries normales
- Performance: materialization posible después
- Seguridad: compatible con RLS

---

## Estrategia de Migraciones

### Principios

1. **Versionado:** Cada migración es un paso atómico
2. **Reversibilidad:** DOWN scripts para rollback
3. **Zero-downtime:** Aplicable sin pausar aplicación
4. **Testing:** Probado en dev/staging antes

### Estructura de Migraciones

```
migrations/
├── 001_initial_schema.sql
├── 002_add_user_settings.sql
├── 003_enable_rls.sql
├── 004_add_indices.sql
└── CURRENT_VERSION.txt (versión actual instalada)
```

### Fases de Migración

#### Fase 0: Instalación Inicial
```bash
# Ejecutar todos los scripts en orden:
1. SCHEMA_SQL.sql - Crear todas las tablas
2. RLS_POLICIES.sql - Habilitar seguridad
3. Poblar datos iniciales
```

#### Fase 1: Extensiones Futuras (Ejemplo)

Si necesitamos agregar `email_verified` a users:

```sql
-- UP: migrations/005_add_email_verified.sql
ALTER TABLE users ADD COLUMN email_verified BOOLEAN DEFAULT false;
CREATE INDEX idx_users_email_verified ON users(email_verified);

-- DOWN: migrations/005_add_email_verified_down.sql
ALTER TABLE users DROP COLUMN email_verified;
```

#### Fase 2: Cambios de Estructura

Si necesitamos refactorizar relaciones:

```sql
-- Ejemplo: Separar categorías de tareas vs gastos
CREATE TABLE task_types_v2 (id UUID, ...);
INSERT INTO task_types_v2 SELECT * FROM task_types;
ALTER TABLE tasks ADD COLUMN new_type_id UUID;
-- Datos migratorios...
ALTER TABLE tasks DROP COLUMN old_type_id;
DROP TABLE task_types;
```

---

## Estrategia de Scaling

### Particionamiento (Futuro)

**Por User ID:**
```sql
-- Cuando tabla exceda 1M registros
ALTER TABLE tasks ADD PARTITION BY HASH (user_id);
```

**Beneficios:**
- Queries por usuario siempre rápidas
- Posible mover particiones a shards separados

### Archiving (Futuro)

**Para datos históricos:**
```sql
-- Tareas completadas hace >1 año → archive
INSERT INTO tasks_archive
SELECT * FROM tasks WHERE deleted_at < NOW() - INTERVAL '1 year';
DELETE FROM tasks WHERE deleted_at < NOW() - INTERVAL '1 year';
```

### Replicación (Futuro)

**Read Replicas:**
- Analíticas en BD separate
- Reports no bloquean transacciones
- Geographic distribution para baja latencia

---

## Monitoreo y Mantenimiento

### KPIs de Base de Datos

```sql
-- Tamaño de tabla
SELECT 
    schemaname,
    tablename,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
WHERE schemaname = 'public';

-- Índices no usados
SELECT * FROM pg_stat_user_indexes
WHERE idx_scan = 0;

-- Queries lentas
SELECT * FROM pg_stat_statements
WHERE mean_exec_time > 100
ORDER BY mean_exec_time DESC;
```

### Mantenimiento Regular

1. **Weekly:**
   - Ejecutar VACUUM ANALYZE
   - Revisar logs de errores

2. **Monthly:**
   - Revisar índices no usados
   - Analizar planes de ejecución de queries lentas
   - Backup verification

3. **Quarterly:**
   - Growth projection
   - Capacity planning
   - Benchmark de performance

---

## Consideraciones de Seguridad

### SQL Injection
- **Mitigación:** Usar parameterized queries en ORM
- **RLS:** Doble protección a nivel BD

### Acceso No Autorizado
- **Mitigación:** RLS policies
- **JWT:** Validación en Supabase Auth

### GDPR Compliance
- **Right to Deletion:** Soft deletes + función para PURGE
- **Data Portability:** Export via API

### Auditoría
- **user_audit_log:** Registra cambios
- **Triggers:** Captura cambios automáticamente

---

## Checklist de Implementación

### Pre-deployment
- [ ] Schema validado en staging
- [ ] RLS policies testeadas
- [ ] Performance queries verificado
- [ ] Backup strategy definido

### Deployment
- [ ] Ejecutar migrations en orden
- [ ] Verificar integridad de datos
- [ ] Verificar RLS no bloquea acceso legítimo
- [ ] Monitor performance

### Post-deployment
- [ ] Verificar todas las aplicaciones funcionan
- [ ] Logs limpios de errores
- [ ] Backup exitoso
- [ ] Performance metrics al baseline

---

## Resumen Técnico

| Aspecto | Decisión |
|---------|----------|
| Normalización | 3NF |
| IDs | UUID (gen_random_uuid) |
| Auditoría | created_at, updated_at, deleted_at |
| Seguridad | RLS + JWT |
| Datos Flexibles | JSONB para semi-structured |
| Relaciones M2M | Tablas de unión explícitas |
| Índices | Estratégicos por caso de uso |
| Constraint | Máxima integridad en BD |
| Vistas | Para queries reutilizables |
| Migraciones | Versionadas y reversibles |
| Escalamiento | Particionamiento futuro |
