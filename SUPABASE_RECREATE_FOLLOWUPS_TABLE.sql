-- ============================================
-- RECREAR TABLA crm_followups CON ESTRUCTURA CORRECTA
-- ============================================

-- Primero, eliminar la tabla si existe
DROP TABLE IF EXISTS public.crm_followups CASCADE;

-- Crear tabla con estructura correcta
CREATE TABLE public.crm_followups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Relación con contacto
  contact_id UUID NOT NULL,

  -- Usuario propietario
  user_id UUID NOT NULL,

  -- Datos del seguimiento
  type VARCHAR(50) NOT NULL DEFAULT 'call', -- 'call', 'email', 'meeting', 'other'
  scheduled_date DATE NOT NULL,
  completed_date DATE,

  -- Contenido
  title VARCHAR(255),
  description TEXT,
  notes TEXT,

  -- Estado
  completed BOOLEAN DEFAULT FALSE,
  result TEXT,

  -- Metadatos
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  deleted_at TIMESTAMP WITH TIME ZONE,

  -- Constraints
  CONSTRAINT fk_contact FOREIGN KEY (contact_id)
    REFERENCES public.contacts(id) ON DELETE CASCADE,
  CONSTRAINT fk_user FOREIGN KEY (user_id)
    REFERENCES auth.users(id) ON DELETE CASCADE
);

-- Índices para mejorar rendimiento
CREATE INDEX idx_crm_followups_contact_id ON public.crm_followups(contact_id);
CREATE INDEX idx_crm_followups_user_id ON public.crm_followups(user_id);
CREATE INDEX idx_crm_followups_scheduled_date ON public.crm_followups(scheduled_date);
CREATE INDEX idx_crm_followups_completed ON public.crm_followups(completed);
CREATE INDEX idx_crm_followups_deleted_at ON public.crm_followups(deleted_at);

-- Habilitar RLS
ALTER TABLE public.crm_followups ENABLE ROW LEVEL SECURITY;

-- Crear políticas RLS
CREATE POLICY "Users can view their own followups"
ON public.crm_followups FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own followups"
ON public.crm_followups FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own followups"
ON public.crm_followups FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own followups"
ON public.crm_followups FOR DELETE
USING (auth.uid() = user_id);

-- ============================================
-- TABLA RECREADA CON ÉXITO
-- ============================================
