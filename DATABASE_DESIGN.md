# NARR OS - Diseño de Base de Datos (Sprint 3)

## Índice
1. [Arquitectura General](#arquitectura-general)
2. [Módulo Usuarios](#módulo-usuarios)
3. [Módulo Tareas](#módulo-tareas)
4. [Módulo Hábitos](#módulo-hábitos)
5. [Módulo Calendario](#módulo-calendario)
6. [Módulo Finanzas](#módulo-finanzas)
7. [Módulo CRM](#módulo-crm)
8. [Módulo Universidad](#módulo-universidad)
9. [Módulo Knowledge Hub](#módulo-knowledge-hub)
10. [Módulo Gamificación](#módulo-gamificación)
11. [Módulo IA](#módulo-ia)
12. [Diagrama ERD](#diagrama-erd)
13. [SQL Script Completo](#sql-script-completo)
14. [Políticas RLS](#políticas-rls)
15. [Decisiones de Diseño](#decisiones-de-diseño)
16. [Estrategia de Migraciones](#estrategia-de-migraciones)

---

## Arquitectura General

### Principios de Diseño
- **Normalización**: Tercera forma normal (3NF) para evitar redundancia
- **Escalabilidad**: Soporte para millones de registros
- **Performance**: Índices estratégicos y particionamiento por usuario
- **Seguridad**: RLS para datos por usuario, auditoría de cambios
- **Flexibilidad**: Campos JSON para datos semi-estructurados
- **Integridad**: Claves foráneas y restricciones

### Convenciones
- Nombres en snake_case (minúsculas)
- Timestamps en UTC (created_at, updated_at)
- ID como UUID primary key
- user_id como referencia al usuario propietario
- Soft deletes con deleted_at nullable

---

## Módulo Usuarios

### users (existente, extender)
**Propósito**: Perfil base del usuario

| Campo | Tipo | Descripción | Restricciones |
|-------|------|-------------|---------------|
| id | UUID | Identificador único | PK, DEFAULT auth.uid() |
| email | VARCHAR UNIQUE | Email | NOT NULL |
| full_name | VARCHAR | Nombre completo | NOT NULL |
| phone | VARCHAR | Teléfono | NULLABLE |
| profile_picture_url | VARCHAR | URL de avatar | NULLABLE |
| bio | TEXT | Biografía | NULLABLE |
| timezone | VARCHAR | Zona horaria | DEFAULT 'UTC' |
| language | VARCHAR | Idioma preferido | DEFAULT 'es' |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |
| deleted_at | TIMESTAMP | Eliminación lógica | NULLABLE |

### user_settings
**Propósito**: Configuración personalizada del usuario

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| theme | VARCHAR | Tema (light/dark/auto) | DEFAULT 'auto' |
| notifications_enabled | BOOLEAN | Notificaciones activas | DEFAULT true |
| email_notifications | BOOLEAN | Notificaciones por email | DEFAULT true |
| push_notifications | BOOLEAN | Notificaciones push | DEFAULT true |
| show_tips | BOOLEAN | Mostrar tips | DEFAULT true |
| data_export | JSONB | Preferencias de exportación | {} |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |

**Índices**: user_id (FK)

### user_preferences
**Propósito**: Preferencias por módulo

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| module | VARCHAR | Módulo (tasks, habits, etc) | |
| preferences | JSONB | Preferencias | DEFAULT {} |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |

**Índices**: (user_id, module) UNIQUE

### user_roles
**Propósito**: Roles y permisos

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| role | VARCHAR | Rol (admin, user, pro) | |
| permissions | TEXT[] | Permisos | DEFAULT ARRAY[]::text[] |
| expires_at | TIMESTAMP | Expiración | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: user_id, role

### user_audit_log
**Propósito**: Auditoría de cambios

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| action | VARCHAR | Acción (create, update, delete) | |
| entity_type | VARCHAR | Tipo de entidad | |
| entity_id | UUID | ID de entidad | |
| old_values | JSONB | Valores anteriores | |
| new_values | JSONB | Valores nuevos | |
| ip_address | INET | IP origen | NULLABLE |
| user_agent | TEXT | User Agent | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (user_id, created_at DESC), entity_type

---

## Módulo Tareas

### task_categories
**Propósito**: Categorías de tareas

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario propietario | FK → users(id) |
| name | VARCHAR | Nombre | NOT NULL |
| color | VARCHAR | Color hex | DEFAULT '#0ea5e9' |
| icon | VARCHAR | Icono | NULLABLE |
| description | TEXT | Descripción | NULLABLE |
| is_default | BOOLEAN | Categoría por defecto | DEFAULT false |
| order | INTEGER | Orden | DEFAULT 0 |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |
| deleted_at | TIMESTAMP | Eliminación lógica | NULLABLE |

**Índices**: (user_id, deleted_at)

### task_statuses
**Propósito**: Estados de tareas

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| name | VARCHAR | Nombre (Pendiente, Hecho) | NOT NULL |
| color | VARCHAR | Color | DEFAULT '#6b7280' |
| type | VARCHAR | Tipo (todo, in_progress, done) | |
| order | INTEGER | Orden | DEFAULT 0 |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (user_id, type)

### task_priorities
**Propósito**: Niveles de prioridad

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| name | VARCHAR | Nombre (Baja, Media, Alta) | NOT NULL |
| level | INTEGER | Nivel (1-5) | UNIQUE per user |
| color | VARCHAR | Color | |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

### tasks
**Propósito**: Tareas del usuario

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario propietario | FK → users(id) |
| title | VARCHAR | Título | NOT NULL |
| description | TEXT | Descripción | NULLABLE |
| category_id | UUID | Categoría | FK → task_categories(id), NULLABLE |
| status_id | UUID | Estado | FK → task_statuses(id) |
| priority_id | UUID | Prioridad | FK → task_priorities(id), NULLABLE |
| due_date | DATE | Fecha vencimiento | NULLABLE |
| scheduled_date | DATE | Fecha programada | NULLABLE |
| estimated_duration | INTEGER | Duración estimada (minutos) | NULLABLE |
| actual_duration | INTEGER | Duración real (minutos) | NULLABLE |
| is_recurring | BOOLEAN | Es recurrente | DEFAULT false |
| recurrence_pattern | VARCHAR | Patrón recurrencia (daily, weekly) | NULLABLE |
| parent_task_id | UUID | Tarea padre | FK → tasks(id), NULLABLE |
| assigned_to | UUID | Asignado a usuario | FK → users(id), NULLABLE |
| progress | INTEGER | Progreso (0-100) | DEFAULT 0 |
| started_at | TIMESTAMP | Inicio | NULLABLE |
| completed_at | TIMESTAMP | Completación | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |
| deleted_at | TIMESTAMP | Eliminación lógica | NULLABLE |

**Índices**: (user_id, deleted_at), (user_id, due_date), status_id, category_id

### task_tags
**Propósito**: Etiquetas de tareas

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| name | VARCHAR | Nombre | NOT NULL |
| color | VARCHAR | Color | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (user_id, name) UNIQUE

### task_tag_assignments
**Propósito**: Relación tarea-etiqueta (many-to-many)

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| task_id | UUID | Tarea | FK → tasks(id) |
| tag_id | UUID | Etiqueta | FK → task_tags(id) |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (task_id, tag_id) UNIQUE

### task_subtasks
**Propósito**: Subtareas

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| task_id | UUID | Tarea padre | FK → tasks(id) |
| title | VARCHAR | Título | NOT NULL |
| is_completed | BOOLEAN | Completado | DEFAULT false |
| completed_at | TIMESTAMP | Fecha completación | NULLABLE |
| order | INTEGER | Orden | DEFAULT 0 |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |

**Índices**: task_id

### task_reminders
**Propósito**: Recordatorios de tareas

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| task_id | UUID | Tarea | FK → tasks(id) |
| remind_at | TIMESTAMP | Recordar en | NOT NULL |
| type | VARCHAR | Tipo (in_app, email, push) | DEFAULT 'in_app' |
| is_sent | BOOLEAN | Enviado | DEFAULT false |
| sent_at | TIMESTAMP | Enviado en | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (task_id, remind_at), (is_sent, remind_at)

### task_attachments
**Propósito**: Archivos adjuntos de tareas

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| task_id | UUID | Tarea | FK → tasks(id) |
| file_name | VARCHAR | Nombre del archivo | NOT NULL |
| file_url | VARCHAR | URL del archivo | NOT NULL |
| file_size | BIGINT | Tamaño en bytes | |
| mime_type | VARCHAR | Tipo MIME | |
| uploaded_by | UUID | Subido por | FK → users(id) |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: task_id

---

## Módulo Hábitos

### habits
**Propósito**: Hábitos del usuario

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| name | VARCHAR | Nombre | NOT NULL |
| description | TEXT | Descripción | NULLABLE |
| color | VARCHAR | Color | DEFAULT '#22c55e' |
| icon | VARCHAR | Icono | NULLABLE |
| category | VARCHAR | Categoría | NULLABLE |
| frequency | VARCHAR | Frecuencia (daily, weekly, monthly) | DEFAULT 'daily' |
| target_days_per_week | INTEGER | Días objetivo por semana | DEFAULT 7 |
| start_date | DATE | Fecha inicio | DEFAULT CURRENT_DATE |
| end_date | DATE | Fecha fin | NULLABLE |
| is_active | BOOLEAN | Activo | DEFAULT true |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |
| deleted_at | TIMESTAMP | Eliminación lógica | NULLABLE |

**Índices**: (user_id, is_active), created_at DESC

### habit_logs
**Propósito**: Registro de hábitos completados

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| habit_id | UUID | Hábito | FK → habits(id) |
| date | DATE | Fecha | NOT NULL |
| completed | BOOLEAN | Completado | DEFAULT true |
| notes | TEXT | Notas | NULLABLE |
| duration_minutes | INTEGER | Duración (minutos) | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (habit_id, date) UNIQUE, (habit_id, completed)

### habit_streaks
**Propósito**: Rachas de hábitos

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| habit_id | UUID | Hábito | FK → habits(id) |
| current_streak | INTEGER | Racha actual | DEFAULT 0 |
| longest_streak | INTEGER | Racha más larga | DEFAULT 0 |
| last_completed_date | DATE | Último día completado | NULLABLE |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |

**Índices**: habit_id UNIQUE

### habit_goals
**Propósito**: Objetivos para hábitos

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| habit_id | UUID | Hábito | FK → habits(id) |
| goal_type | VARCHAR | Tipo (days, hours, count) | |
| goal_value | INTEGER | Valor objetivo | |
| period | VARCHAR | Período (week, month, year) | |
| start_date | DATE | Inicio | |
| end_date | DATE | Fin | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: habit_id

### habit_statistics
**Propósito**: Estadísticas agregadas

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| habit_id | UUID | Hábito | FK → habits(id) |
| period_type | VARCHAR | Tipo (week, month, year, all_time) | |
| completion_rate | DECIMAL | Tasa completación (0-100) | |
| total_completions | INTEGER | Completaciones totales | |
| total_days_tracked | INTEGER | Días rastreados | |
| average_duration | INTEGER | Duración promedio | NULLABLE |
| calculated_at | TIMESTAMP | Calculado en | DEFAULT NOW() |

**Índices**: (habit_id, period_type)

---

## Módulo Calendario

### calendar_events
**Propósito**: Eventos de calendario

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| title | VARCHAR | Título | NOT NULL |
| description | TEXT | Descripción | NULLABLE |
| start_time | TIMESTAMP | Inicio | NOT NULL |
| end_time | TIMESTAMP | Fin | NOT NULL |
| location | VARCHAR | Ubicación | NULLABLE |
| event_type | VARCHAR | Tipo (event, meeting, deadline) | DEFAULT 'event' |
| color | VARCHAR | Color | DEFAULT '#3b82f6' |
| is_all_day | BOOLEAN | Todo el día | DEFAULT false |
| is_recurring | BOOLEAN | Recurrente | DEFAULT false |
| recurrence_pattern | VARCHAR | Patrón (daily, weekly, monthly) | NULLABLE |
| recurrence_end_date | DATE | Fin recurrencia | NULLABLE |
| reminder_minutes_before | INTEGER | Recordatorio (minutos antes) | DEFAULT 15 |
| google_calendar_id | VARCHAR | ID Google Calendar | NULLABLE |
| google_calendar_event_id | VARCHAR | ID evento Google | NULLABLE |
| is_synced | BOOLEAN | Sincronizado con Google | DEFAULT false |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |
| deleted_at | TIMESTAMP | Eliminación lógica | NULLABLE |

**Índices**: (user_id, start_time), (user_id, deleted_at)

### calendar_attendees
**Propósito**: Asistentes de eventos

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| event_id | UUID | Evento | FK → calendar_events(id) |
| user_id | UUID | Usuario asistente | FK → users(id), NULLABLE |
| email | VARCHAR | Email | NOT NULL |
| status | VARCHAR | Estado (pending, accepted, declined) | DEFAULT 'pending' |
| response_date | TIMESTAMP | Fecha respuesta | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (event_id, email) UNIQUE

### calendar_sync_logs
**Propósito**: Logs de sincronización con Google Calendar

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| sync_type | VARCHAR | Tipo (push, pull, both) | |
| status | VARCHAR | Estado (pending, success, failed) | |
| last_sync_at | TIMESTAMP | Última sincronización | |
| next_sync_at | TIMESTAMP | Próxima sincronización | |
| error_message | TEXT | Mensaje error | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (user_id, last_sync_at DESC)

---

## Módulo Finanzas

### financial_accounts
**Propósito**: Cuentas financieras del usuario

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| account_type | VARCHAR | Tipo (bank, credit_card, cash, investment) | |
| name | VARCHAR | Nombre | NOT NULL |
| currency | VARCHAR | Moneda (USD, EUR, MXN) | DEFAULT 'MXN' |
| balance | DECIMAL | Saldo | DEFAULT 0 |
| color | VARCHAR | Color | NULLABLE |
| icon | VARCHAR | Icono | NULLABLE |
| is_active | BOOLEAN | Activa | DEFAULT true |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |

**Índices**: (user_id, account_type)

### financial_categories
**Propósito**: Categorías de ingresos/gastos

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| name | VARCHAR | Nombre | NOT NULL |
| type | VARCHAR | Tipo (income, expense) | |
| color | VARCHAR | Color | |
| icon | VARCHAR | Icono | |
| is_default | BOOLEAN | Por defecto | DEFAULT false |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (user_id, type)

### financial_transactions
**Propósito**: Transacciones financieras

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| account_id | UUID | Cuenta | FK → financial_accounts(id) |
| category_id | UUID | Categoría | FK → financial_categories(id) |
| type | VARCHAR | Tipo (income, expense, transfer) | |
| description | VARCHAR | Descripción | NOT NULL |
| amount | DECIMAL | Monto | NOT NULL |
| date | DATE | Fecha | NOT NULL |
| merchant | VARCHAR | Comerciante | NULLABLE |
| tags | TEXT[] | Etiquetas | DEFAULT ARRAY[]::text[] |
| notes | TEXT | Notas | NULLABLE |
| receipt_url | VARCHAR | URL recibo | NULLABLE |
| recurring | BOOLEAN | Recurrente | DEFAULT false |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |

**Índices**: (user_id, date DESC), (account_id, date DESC), category_id

### financial_budgets
**Propósito**: Presupuestos mensuales

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| category_id | UUID | Categoría | FK → financial_categories(id) |
| month | DATE | Mes (primer día) | NOT NULL |
| budget_amount | DECIMAL | Monto presupuestado | NOT NULL |
| alert_threshold | DECIMAL | Alerta al (%) | DEFAULT 90 |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |

**Índices**: (user_id, month), (user_id, category_id, month) UNIQUE

### financial_savings_goals
**Propósito**: Metas de ahorro

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| name | VARCHAR | Nombre | NOT NULL |
| description | TEXT | Descripción | NULLABLE |
| target_amount | DECIMAL | Monto objetivo | NOT NULL |
| current_amount | DECIMAL | Monto actual | DEFAULT 0 |
| currency | VARCHAR | Moneda | DEFAULT 'MXN' |
| target_date | DATE | Fecha objetivo | |
| priority | VARCHAR | Prioridad (low, medium, high) | DEFAULT 'medium' |
| category | VARCHAR | Categoría | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |

**Índices**: (user_id, target_date)

### financial_debts
**Propósito**: Deudas del usuario

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| creditor | VARCHAR | Acreedor | NOT NULL |
| description | TEXT | Descripción | |
| original_amount | DECIMAL | Monto original | NOT NULL |
| current_balance | DECIMAL | Saldo actual | NOT NULL |
| interest_rate | DECIMAL | Tasa interés (%) | NULLABLE |
| monthly_payment | DECIMAL | Pago mensual | NULLABLE |
| start_date | DATE | Inicio | NOT NULL |
| due_date | DATE | Vencimiento | NULLABLE |
| is_paid | BOOLEAN | Pagado | DEFAULT false |
| paid_date | DATE | Fecha pago | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |

**Índices**: (user_id, is_paid)

### financial_transfers
**Propósito**: Transferencias entre cuentas

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| from_account_id | UUID | Desde cuenta | FK → financial_accounts(id) |
| to_account_id | UUID | A cuenta | FK → financial_accounts(id) |
| amount | DECIMAL | Monto | NOT NULL |
| date | DATE | Fecha | NOT NULL |
| description | VARCHAR | Descripción | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (user_id, date DESC)

---

## Módulo CRM

### crm_companies
**Propósito**: Empresas en CRM

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| name | VARCHAR | Nombre | NOT NULL |
| industry | VARCHAR | Industria | NULLABLE |
| website | VARCHAR | Sitio web | NULLABLE |
| email | VARCHAR | Email | NULLABLE |
| phone | VARCHAR | Teléfono | NULLABLE |
| address | TEXT | Dirección | NULLABLE |
| city | VARCHAR | Ciudad | NULLABLE |
| country | VARCHAR | País | NULLABLE |
| notes | TEXT | Notas | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |

**Índices**: (user_id, name)

### crm_contacts
**Propósito**: Contactos individuales

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| company_id | UUID | Empresa | FK → crm_companies(id), NULLABLE |
| first_name | VARCHAR | Nombre | NOT NULL |
| last_name | VARCHAR | Apellido | NULLABLE |
| email | VARCHAR | Email | NOT NULL |
| phone | VARCHAR | Teléfono | NULLABLE |
| job_title | VARCHAR | Puesto | NULLABLE |
| department | VARCHAR | Departamento | NULLABLE |
| notes | TEXT | Notas | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |

**Índices**: (user_id, company_id), (user_id, email)

### crm_visits
**Propósito**: Visitas o encuentros

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| contact_id | UUID | Contacto | FK → crm_contacts(id) |
| company_id | UUID | Empresa | FK → crm_companies(id), NULLABLE |
| visit_type | VARCHAR | Tipo (call, meeting, email, visit) | |
| date | DATE | Fecha | NOT NULL |
| duration_minutes | INTEGER | Duración (minutos) | NULLABLE |
| notes | TEXT | Notas | NULLABLE |
| next_follow_up | DATE | Próximo seguimiento | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (user_id, date DESC), contact_id

### crm_opportunities
**Propósito**: Oportunidades de negocio

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| company_id | UUID | Empresa | FK → crm_companies(id) |
| contact_id | UUID | Contacto principal | FK → crm_contacts(id), NULLABLE |
| name | VARCHAR | Nombre | NOT NULL |
| description | TEXT | Descripción | NULLABLE |
| value | DECIMAL | Valor | NULLABLE |
| status | VARCHAR | Estado (prospect, qualified, proposal, negotiation, won, lost) | DEFAULT 'prospect' |
| probability | INTEGER | Probabilidad (0-100) | DEFAULT 50 |
| estimated_close_date | DATE | Cierre estimado | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |

**Índices**: (user_id, status), (user_id, estimated_close_date)

### crm_activities
**Propósito**: Actividades y tareas CRM

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| contact_id | UUID | Contacto | FK → crm_contacts(id), NULLABLE |
| company_id | UUID | Empresa | FK → crm_companies(id), NULLABLE |
| opportunity_id | UUID | Oportunidad | FK → crm_opportunities(id), NULLABLE |
| activity_type | VARCHAR | Tipo (call, email, meeting, task) | |
| subject | VARCHAR | Asunto | NOT NULL |
| description | TEXT | Descripción | NULLABLE |
| due_date | DATE | Vencimiento | NOT NULL |
| completed_date | DATE | Completación | NULLABLE |
| priority | VARCHAR | Prioridad (low, medium, high) | DEFAULT 'medium' |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (user_id, due_date), (user_id, completed_date)

---

## Módulo Universidad

### university_subjects
**Propósito**: Materias/Cursos

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| name | VARCHAR | Nombre | NOT NULL |
| code | VARCHAR | Código materia | NULLABLE |
| credits | INTEGER | Créditos | NULLABLE |
| semester | INTEGER | Semestre | NULLABLE |
| color | VARCHAR | Color | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (user_id, semester)

### university_instructors
**Propósito**: Profesores

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| name | VARCHAR | Nombre | NOT NULL |
| email | VARCHAR | Email | NULLABLE |
| phone | VARCHAR | Teléfono | NULLABLE |
| office | VARCHAR | Oficina | NULLABLE |
| notes | TEXT | Notas | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (user_id, name)

### university_subject_instructors
**Propósito**: Relación materia-profesor

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| subject_id | UUID | Materia | FK → university_subjects(id) |
| instructor_id | UUID | Profesor | FK → university_instructors(id) |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (subject_id, instructor_id) UNIQUE

### university_schedules
**Propósito**: Horarios de clases

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| subject_id | UUID | Materia | FK → university_subjects(id) |
| day_of_week | INTEGER | Día (0=lunes, 6=domingo) | |
| start_time | TIME | Hora inicio | NOT NULL |
| end_time | TIME | Hora fin | NOT NULL |
| classroom | VARCHAR | Salón/Aula | NULLABLE |
| building | VARCHAR | Edificio | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (subject_id, day_of_week)

### university_forums
**Propósito**: Foros por materia

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| subject_id | UUID | Materia | FK → university_subjects(id) |
| title | VARCHAR | Título | NOT NULL |
| content | TEXT | Contenido | |
| created_by | UUID | Creado por | FK → users(id) |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |

**Índices**: subject_id

### university_forum_replies
**Propósito**: Respuestas en foros

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| forum_id | UUID | Foro | FK → university_forums(id) |
| content | TEXT | Contenido | NOT NULL |
| created_by | UUID | Creado por | FK → users(id) |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: forum_id

### university_workshops
**Propósito**: Talleres

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| subject_id | UUID | Materia | FK → university_subjects(id), NULLABLE |
| name | VARCHAR | Nombre | NOT NULL |
| date | DATE | Fecha | NOT NULL |
| time | TIME | Hora | NOT NULL |
| location | VARCHAR | Ubicación | NULLABLE |
| instructor | VARCHAR | Instructor | NULLABLE |
| notes | TEXT | Notas | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (user_id, date)

### university_exams
**Propósito**: Parciales/Exámenes

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| subject_id | UUID | Materia | FK → university_subjects(id) |
| exam_type | VARCHAR | Tipo (quiz, midterm, final) | |
| date | DATE | Fecha | NOT NULL |
| time | TIME | Hora | NULLABLE |
| location | VARCHAR | Ubicación | NULLABLE |
| weight | DECIMAL | Ponderación (%) | NULLABLE |
| score | DECIMAL | Calificación | NULLABLE |
| max_score | DECIMAL | Puntaje máximo | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (user_id, subject_id)

### university_notes
**Propósito**: Apuntes de clase

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| subject_id | UUID | Materia | FK → university_subjects(id) |
| title | VARCHAR | Título | NOT NULL |
| content | TEXT | Contenido | NOT NULL |
| date | DATE | Fecha | NOT NULL |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |

**Índices**: (user_id, subject_id, date DESC)

### university_grade_averages
**Propósito**: Promedio por materia

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| subject_id | UUID | Materia | FK → university_subjects(id) |
| average_grade | DECIMAL | Promedio | DEFAULT 0 |
| calculated_at | TIMESTAMP | Calculado en | DEFAULT NOW() |

**Índices**: (user_id, subject_id) UNIQUE

### university_files
**Propósito**: Archivos (apuntes, materiales)

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| subject_id | UUID | Materia | FK → university_subjects(id) |
| file_name | VARCHAR | Nombre | NOT NULL |
| file_url | VARCHAR | URL | NOT NULL |
| file_type | VARCHAR | Tipo (pdf, doc, image) | |
| file_size | BIGINT | Tamaño | |
| uploaded_at | TIMESTAMP | Subida | DEFAULT NOW() |

**Índices**: (user_id, subject_id)

---

## Módulo Knowledge Hub

### knowledge_documents
**Propósito**: Documentos y recursos

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| title | VARCHAR | Título | NOT NULL |
| content | TEXT | Contenido | NOT NULL |
| document_type | VARCHAR | Tipo (document, pdf, image, video, link) | |
| source_url | VARCHAR | URL fuente | NULLABLE |
| is_archived | BOOLEAN | Archivado | DEFAULT false |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |

**Índices**: (user_id, is_archived), created_at DESC

### knowledge_notes
**Propósito**: Notas personales

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| title | VARCHAR | Título | NOT NULL |
| content | TEXT | Contenido | NOT NULL |
| color | VARCHAR | Color | NULLABLE |
| is_pinned | BOOLEAN | Fijado | DEFAULT false |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |

**Índices**: (user_id, is_pinned)

### knowledge_tags
**Propósito**: Etiquetas

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| name | VARCHAR | Nombre | NOT NULL |
| color | VARCHAR | Color | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (user_id, name) UNIQUE

### knowledge_tag_assignments
**Propósito**: Relación documento-etiqueta

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| document_id | UUID | Documento | FK → knowledge_documents(id) |
| tag_id | UUID | Etiqueta | FK → knowledge_tags(id) |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (document_id, tag_id) UNIQUE

---

## Módulo Gamificación

### gamification_levels
**Propósito**: Niveles de usuario

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) UNIQUE |
| level | INTEGER | Nivel actual | DEFAULT 1 |
| total_xp | BIGINT | XP total acumulado | DEFAULT 0 |
| xp_for_next_level | INTEGER | XP para siguiente nivel | |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |

**Índices**: (user_id, level DESC)

### gamification_achievements
**Propósito**: Logros/Insignias

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| name | VARCHAR | Nombre | NOT NULL UNIQUE |
| description | TEXT | Descripción | |
| icon | VARCHAR | Icono | NULLABLE |
| xp_reward | INTEGER | XP recompensa | DEFAULT 0 |
| criteria | JSONB | Criterios de desbloqueo | DEFAULT {} |
| rarity | VARCHAR | Rareza (common, rare, epic, legendary) | DEFAULT 'common' |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

### gamification_user_achievements
**Propósito**: Logros desbloqueados por usuario

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| achievement_id | UUID | Logro | FK → gamification_achievements(id) |
| unlocked_at | TIMESTAMP | Desbloqueado en | DEFAULT NOW() |

**Índices**: (user_id, achievement_id) UNIQUE, (user_id, unlocked_at DESC)

### gamification_missions
**Propósito**: Misiones diarias/semanales

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| name | VARCHAR | Nombre | NOT NULL |
| description | TEXT | Descripción | |
| mission_type | VARCHAR | Tipo (daily, weekly, special) | |
| xp_reward | INTEGER | XP recompensa | DEFAULT 0 |
| criteria | JSONB | Criterios completación | DEFAULT {} |
| start_date | TIMESTAMP | Inicio | NOT NULL |
| end_date | TIMESTAMP | Fin | NOT NULL |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (mission_type, start_date)

### gamification_user_missions
**Propósito**: Progreso de usuario en misiones

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| mission_id | UUID | Misión | FK → gamification_missions(id) |
| progress | INTEGER | Progreso (0-100) | DEFAULT 0 |
| completed_at | TIMESTAMP | Completada en | NULLABLE |
| started_at | TIMESTAMP | Iniciada en | DEFAULT NOW() |

**Índices**: (user_id, mission_id) UNIQUE, (user_id, completed_at)

### gamification_life_score
**Propósito**: Life Score del usuario

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) UNIQUE |
| health | INTEGER | Salud (0-100) | DEFAULT 50 |
| productivity | INTEGER | Productividad (0-100) | DEFAULT 50 |
| relationships | INTEGER | Relaciones (0-100) | DEFAULT 50 |
| finances | INTEGER | Finanzas (0-100) | DEFAULT 50 |
| learning | INTEGER | Aprendizaje (0-100) | DEFAULT 50 |
| overall_score | INTEGER | Puntuación general (0-100) | DEFAULT 50 |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |

**Índices**: user_id

---

## Módulo IA

### ai_conversations
**Propósito**: Historial de conversaciones con IA

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| title | VARCHAR | Título | NOT NULL |
| model | VARCHAR | Modelo IA usado | DEFAULT 'claude-3.5-sonnet' |
| conversation_type | VARCHAR | Tipo (general, task, analysis) | DEFAULT 'general' |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |
| deleted_at | TIMESTAMP | Eliminación lógica | NULLABLE |

**Índices**: (user_id, created_at DESC)

### ai_messages
**Propósito**: Mensajes individuales

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| conversation_id | UUID | Conversación | FK → ai_conversations(id) |
| role | VARCHAR | Rol (user, assistant, system) | |
| content | TEXT | Contenido | NOT NULL |
| tokens_used | INTEGER | Tokens usados | NULLABLE |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (conversation_id, created_at)

### ai_recommendations
**Propósito**: Recomendaciones generadas por IA

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| recommendation_type | VARCHAR | Tipo (task, habit, finance, learning) | |
| title | VARCHAR | Título | NOT NULL |
| description | TEXT | Descripción | |
| priority | VARCHAR | Prioridad (low, medium, high) | DEFAULT 'medium' |
| confidence_score | DECIMAL | Confianza (0-1) | DEFAULT 0.5 |
| accepted | BOOLEAN | Aceptada | DEFAULT false |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |

**Índices**: (user_id, created_at DESC), (user_id, accepted)

### ai_automations
**Propósito**: Automatizaciones configuradas

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador | PK |
| user_id | UUID | Usuario | FK → users(id) |
| name | VARCHAR | Nombre | NOT NULL |
| description | TEXT | Descripción | |
| trigger | JSONB | Condición disparadora | NOT NULL |
| action | JSONB | Acción a ejecutar | NOT NULL |
| is_active | BOOLEAN | Activa | DEFAULT true |
| last_run_at | TIMESTAMP | Última ejecución | NULLABLE |
| run_count | INTEGER | Ejecutada (veces) | DEFAULT 0 |
| created_at | TIMESTAMP | Creación | DEFAULT NOW() |
| updated_at | TIMESTAMP | Actualización | DEFAULT NOW() |

**Índices**: (user_id, is_active)

---

## Diagrama ERD

```mermaid
erDiagram
    USERS ||--o{ USER_SETTINGS : has
    USERS ||--o{ USER_PREFERENCES : has
    USERS ||--o{ USER_ROLES : has
    USERS ||--o{ USER_AUDIT_LOG : tracks
    
    USERS ||--o{ TASK_CATEGORIES : owns
    USERS ||--o{ TASK_STATUSES : owns
    USERS ||--o{ TASK_PRIORITIES : owns
    USERS ||--o{ TASKS : owns
    TASKS ||--o{ TASK_TAGS : has
    TASKS ||--o{ TASK_SUBTASKS : has
    TASKS ||--o{ TASK_REMINDERS : has
    TASKS ||--o{ TASK_ATTACHMENTS : has
    
    USERS ||--o{ HABITS : owns
    HABITS ||--o{ HABIT_LOGS : tracks
    HABITS ||--o{ HABIT_STREAKS : has
    HABITS ||--o{ HABIT_GOALS : has
    HABITS ||--o{ HABIT_STATISTICS : tracks
    
    USERS ||--o{ CALENDAR_EVENTS : owns
    CALENDAR_EVENTS ||--o{ CALENDAR_ATTENDEES : has
    USERS ||--o{ CALENDAR_SYNC_LOGS : has
    
    USERS ||--o{ FINANCIAL_ACCOUNTS : owns
    USERS ||--o{ FINANCIAL_CATEGORIES : owns
    FINANCIAL_ACCOUNTS ||--o{ FINANCIAL_TRANSACTIONS : has
    FINANCIAL_CATEGORIES ||--o{ FINANCIAL_TRANSACTIONS : has
    USERS ||--o{ FINANCIAL_BUDGETS : owns
    USERS ||--o{ FINANCIAL_SAVINGS_GOALS : owns
    USERS ||--o{ FINANCIAL_DEBTS : owns
    USERS ||--o{ FINANCIAL_TRANSFERS : owns
    
    USERS ||--o{ CRM_COMPANIES : owns
    USERS ||--o{ CRM_CONTACTS : owns
    CRM_COMPANIES ||--o{ CRM_CONTACTS : has
    USERS ||--o{ CRM_VISITS : logs
    CRM_CONTACTS ||--o{ CRM_VISITS : receives
    CRM_COMPANIES ||--o{ CRM_OPPORTUNITIES : has
    USERS ||--o{ CRM_OPPORTUNITIES : owns
    USERS ||--o{ CRM_ACTIVITIES : owns
    
    USERS ||--o{ UNIVERSITY_SUBJECTS : owns
    USERS ||--o{ UNIVERSITY_INSTRUCTORS : owns
    UNIVERSITY_SUBJECTS ||--o{ UNIVERSITY_INSTRUCTORS : taught_by
    UNIVERSITY_SUBJECTS ||--o{ UNIVERSITY_SCHEDULES : has
    USERS ||--o{ UNIVERSITY_FORUMS : creates
    UNIVERSITY_SUBJECTS ||--o{ UNIVERSITY_FORUMS : discusses
    USERS ||--o{ UNIVERSITY_FORUM_REPLIES : writes
    USERS ||--o{ UNIVERSITY_WORKSHOPS : attends
    UNIVERSITY_SUBJECTS ||--o{ UNIVERSITY_WORKSHOPS : related_to
    USERS ||--o{ UNIVERSITY_EXAMS : takes
    UNIVERSITY_SUBJECTS ||--o{ UNIVERSITY_EXAMS : covers
    USERS ||--o{ UNIVERSITY_NOTES : writes
    UNIVERSITY_SUBJECTS ||--o{ UNIVERSITY_NOTES : about
    USERS ||--o{ UNIVERSITY_GRADE_AVERAGES : has
    UNIVERSITY_SUBJECTS ||--o{ UNIVERSITY_GRADE_AVERAGES : calculates
    USERS ||--o{ UNIVERSITY_FILES : uploads
    UNIVERSITY_SUBJECTS ||--o{ UNIVERSITY_FILES : related_to
    
    USERS ||--o{ KNOWLEDGE_DOCUMENTS : owns
    USERS ||--o{ KNOWLEDGE_NOTES : writes
    USERS ||--o{ KNOWLEDGE_TAGS : creates
    KNOWLEDGE_DOCUMENTS ||--o{ KNOWLEDGE_TAGS : tagged_with
    
    USERS ||--o{ GAMIFICATION_LEVELS : has
    GAMIFICATION_ACHIEVEMENTS ||--o{ GAMIFICATION_USER_ACHIEVEMENTS : unlocked_by
    USERS ||--o{ GAMIFICATION_USER_ACHIEVEMENTS : unlocks
    GAMIFICATION_MISSIONS ||--o{ GAMIFICATION_USER_MISSIONS : assigned_to
    USERS ||--o{ GAMIFICATION_USER_MISSIONS : undertakes
    USERS ||--o{ GAMIFICATION_LIFE_SCORE : has
    
    USERS ||--o{ AI_CONVERSATIONS : has
    AI_CONVERSATIONS ||--o{ AI_MESSAGES : contains
    USERS ||--o{ AI_RECOMMENDATIONS : receives
    USERS ||--o{ AI_AUTOMATIONS : creates
```

---

## SQL Script Completo

```sql
-- ============================================================================
-- NARR OS DATABASE SCHEMA - Complete PostgreSQL/Supabase Setup
-- ============================================================================

-- Extensiones necesarias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- MÓDULO: USUARIOS
-- ============================================================================

-- Tabla extendida: users (agregar campos a tabla existente)
ALTER TABLE users ADD COLUMN IF NOT EXISTS bio TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS timezone VARCHAR DEFAULT 'UTC';
ALTER TABLE users ADD COLUMN IF NOT EXISTS language VARCHAR DEFAULT 'es';

-- Crear tabla user_settings
CREATE TABLE IF NOT EXISTS user_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    theme VARCHAR DEFAULT 'auto' CHECK (theme IN ('light', 'dark', 'auto')),
    notifications_enabled BOOLEAN DEFAULT true,
    email_notifications BOOLEAN DEFAULT true,
    push_notifications BOOLEAN DEFAULT true,
    show_tips BOOLEAN DEFAULT true,
    data_export JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_user_settings_user_id ON user_settings(user_id);

-- Crear tabla user_preferences
CREATE TABLE IF NOT EXISTS user_preferences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    module VARCHAR NOT NULL,
    preferences JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, module)
);

CREATE INDEX idx_user_preferences_user_module ON user_preferences(user_id, module);

-- Crear tabla user_roles
CREATE TABLE IF NOT EXISTS user_roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role VARCHAR NOT NULL CHECK (role IN ('admin', 'user', 'pro', 'enterprise')),
    permissions TEXT[] DEFAULT ARRAY[]::text[],
    expires_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_user_roles_user_role ON user_roles(user_id, role);

-- Crear tabla user_audit_log
CREATE TABLE IF NOT EXISTS user_audit_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    action VARCHAR NOT NULL,
    entity_type VARCHAR,
    entity_id UUID,
    old_values JSONB,
    new_values JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audit_log_user_created ON user_audit_log(user_id, created_at DESC);
CREATE INDEX idx_audit_log_entity ON user_audit_log(entity_type);

-- ============================================================================
-- MÓDULO: TAREAS
-- ============================================================================

CREATE TABLE IF NOT EXISTS task_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR NOT NULL,
    color VARCHAR DEFAULT '#0ea5e9',
    icon VARCHAR,
    description TEXT,
    is_default BOOLEAN DEFAULT false,
    "order" INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP
);

CREATE INDEX idx_task_categories_user_deleted ON task_categories(user_id, deleted_at);

CREATE TABLE IF NOT EXISTS task_statuses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR NOT NULL,
    color VARCHAR DEFAULT '#6b7280',
    type VARCHAR CHECK (type IN ('todo', 'in_progress', 'done')),
    "order" INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_task_statuses_user_type ON task_statuses(user_id, type);

CREATE TABLE IF NOT EXISTS task_priorities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR NOT NULL,
    level INTEGER NOT NULL,
    color VARCHAR,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, level)
);

CREATE TABLE IF NOT EXISTS tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR NOT NULL,
    description TEXT,
    category_id UUID REFERENCES task_categories(id) ON DELETE SET NULL,
    status_id UUID NOT NULL REFERENCES task_statuses(id),
    priority_id UUID REFERENCES task_priorities(id) ON DELETE SET NULL,
    due_date DATE,
    scheduled_date DATE,
    estimated_duration INTEGER,
    actual_duration INTEGER,
    is_recurring BOOLEAN DEFAULT false,
    recurrence_pattern VARCHAR,
    parent_task_id UUID REFERENCES tasks(id) ON DELETE CASCADE,
    assigned_to UUID REFERENCES users(id) ON DELETE SET NULL,
    progress INTEGER DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP
);

CREATE INDEX idx_tasks_user_deleted ON tasks(user_id, deleted_at);
CREATE INDEX idx_tasks_user_due ON tasks(user_id, due_date);
CREATE INDEX idx_tasks_status ON tasks(status_id);
CREATE INDEX idx_tasks_category ON tasks(category_id);

CREATE TABLE IF NOT EXISTS task_tags (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR NOT NULL,
    color VARCHAR,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, name)
);

CREATE TABLE IF NOT EXISTS task_tag_assignments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
    tag_id UUID NOT NULL REFERENCES task_tags(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(task_id, tag_id)
);

CREATE TABLE IF NOT EXISTS task_subtasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
    title VARCHAR NOT NULL,
    is_completed BOOLEAN DEFAULT false,
    completed_at TIMESTAMP,
    "order" INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_task_subtasks_task ON task_subtasks(task_id);

CREATE TABLE IF NOT EXISTS task_reminders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
    remind_at TIMESTAMP NOT NULL,
    type VARCHAR DEFAULT 'in_app' CHECK (type IN ('in_app', 'email', 'push')),
    is_sent BOOLEAN DEFAULT false,
    sent_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_task_reminders_task ON task_reminders(task_id);
CREATE INDEX idx_task_reminders_send_pending ON task_reminders(is_sent, remind_at);

CREATE TABLE IF NOT EXISTS task_attachments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
    file_name VARCHAR NOT NULL,
    file_url VARCHAR NOT NULL,
    file_size BIGINT,
    mime_type VARCHAR,
    uploaded_by UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_task_attachments_task ON task_attachments(task_id);

-- ============================================================================
-- MÓDULO: HÁBITOS
-- ============================================================================

CREATE TABLE IF NOT EXISTS habits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR NOT NULL,
    description TEXT,
    color VARCHAR DEFAULT '#22c55e',
    icon VARCHAR,
    category VARCHAR,
    frequency VARCHAR DEFAULT 'daily' CHECK (frequency IN ('daily', 'weekly', 'monthly')),
    target_days_per_week INTEGER DEFAULT 7,
    start_date DATE DEFAULT CURRENT_DATE,
    end_date DATE,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP
);

CREATE INDEX idx_habits_user_active ON habits(user_id, is_active);
CREATE INDEX idx_habits_created ON habits(created_at DESC);

CREATE TABLE IF NOT EXISTS habit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    habit_id UUID NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    completed BOOLEAN DEFAULT true,
    notes TEXT,
    duration_minutes INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(habit_id, date)
);

CREATE INDEX idx_habit_logs_habit_completed ON habit_logs(habit_id, completed);

CREATE TABLE IF NOT EXISTS habit_streaks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    habit_id UUID NOT NULL UNIQUE REFERENCES habits(id) ON DELETE CASCADE,
    current_streak INTEGER DEFAULT 0,
    longest_streak INTEGER DEFAULT 0,
    last_completed_date DATE,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS habit_goals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    habit_id UUID NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
    goal_type VARCHAR CHECK (goal_type IN ('days', 'hours', 'count')),
    goal_value INTEGER NOT NULL,
    period VARCHAR CHECK (period IN ('week', 'month', 'year')),
    start_date DATE NOT NULL,
    end_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_habit_goals_habit ON habit_goals(habit_id);

CREATE TABLE IF NOT EXISTS habit_statistics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    habit_id UUID NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
    period_type VARCHAR CHECK (period_type IN ('week', 'month', 'year', 'all_time')),
    completion_rate DECIMAL CHECK (completion_rate >= 0 AND completion_rate <= 100),
    total_completions INTEGER,
    total_days_tracked INTEGER,
    average_duration INTEGER,
    calculated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(habit_id, period_type)
);

CREATE INDEX idx_habit_statistics_habit ON habit_statistics(habit_id);

-- ============================================================================
-- MÓDULO: CALENDARIO
-- ============================================================================

CREATE TABLE IF NOT EXISTS calendar_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid