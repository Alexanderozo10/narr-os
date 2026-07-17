-- ============================================================================
-- Crear tabla de historial de actividades del CRM
-- ============================================================================

-- Crear tabla crm_activity para registrar historial de cambios
CREATE TABLE IF NOT EXISTS public.crm_activity (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID NOT NULL REFERENCES public.crm_contacts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL DEFAULT auth.uid(),

  -- Información de la actividad
  type TEXT NOT NULL CHECK (type IN ('created', 'updated', 'status_changed', 'followup_created', 'followup_completed', 'deleted', 'note', 'opportunity_created', 'task_created', 'document_added')),
  description TEXT NOT NULL,
  old_value TEXT,
  new_value TEXT,

  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

  -- Índices para performance
  CONSTRAINT client_id_not_null CHECK (client_id IS NOT NULL)
);

-- Crear índices
CREATE INDEX IF NOT EXISTS crm_activity_client_id_idx ON public.crm_activity(client_id);
CREATE INDEX IF NOT EXISTS crm_activity_user_id_idx ON public.crm_activity(user_id);
CREATE INDEX IF NOT EXISTS crm_activity_type_idx ON public.crm_activity(type);
CREATE INDEX IF NOT EXISTS crm_activity_created_at_idx ON public.crm_activity(created_at DESC);
CREATE INDEX IF NOT EXISTS crm_activity_client_created_idx ON public.crm_activity(client_id, created_at DESC);

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================

-- Habilitar RLS
ALTER TABLE public.crm_activity ENABLE ROW LEVEL SECURITY;

-- Policy: Los usuarios solo ven sus propias actividades
CREATE POLICY "Users can view own activities" ON public.crm_activity
  FOR SELECT USING (auth.uid() = user_id);

-- Policy: Los usuarios solo pueden insertar sus propias actividades
CREATE POLICY "Users can create own activities" ON public.crm_activity
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Policy: Los usuarios solo pueden actualizar sus propias actividades
CREATE POLICY "Users can update own activities" ON public.crm_activity
  FOR UPDATE USING (auth.uid() = user_id);

-- Policy: Los usuarios no pueden eliminar actividades (audit trail)
-- CREATE POLICY "No delete activities" ON public.crm_activity
--   FOR DELETE USING (false);

-- ============================================================================
-- Grants a rol authenticated
-- ============================================================================

GRANT SELECT, INSERT, UPDATE ON public.crm_activity TO authenticated;
