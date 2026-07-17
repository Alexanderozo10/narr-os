-- ============================================
-- AGREGAR COLUMNA update_status_to A crm_followups
-- ============================================

ALTER TABLE public.crm_followups
ADD COLUMN update_status_to VARCHAR(50);

-- Agregar constraint para los valores válidos
ALTER TABLE public.crm_followups
ADD CONSTRAINT crm_followups_update_status_check
CHECK (update_status_to IS NULL OR update_status_to IN ('prospect', 'contacted', 'meeting', 'proposal', 'negotiation', 'won', 'lost'));

-- ============================================
-- COLUMNA AGREGADA CORRECTAMENTE
-- ============================================
