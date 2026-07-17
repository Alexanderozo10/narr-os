-- ============================================
-- FIX CRM_FOLLOWUPS - Deshabilitar/Reconfigura RLS
-- ============================================

-- Primero, deshabilitar RLS para que podamos ver qué pasa
ALTER TABLE public.crm_followups DISABLE ROW LEVEL SECURITY;

-- Luego, habilitar nuevamente con políticas correctas
ALTER TABLE public.crm_followups ENABLE ROW LEVEL SECURITY;

-- Crear políticas seguras
DROP POLICY IF EXISTS "Users can view their own followups" ON public.crm_followups;
CREATE POLICY "Users can view their own followups"
ON public.crm_followups FOR SELECT
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can create their own followups" ON public.crm_followups;
CREATE POLICY "Users can create their own followups"
ON public.crm_followups FOR INSERT
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own followups" ON public.crm_followups;
CREATE POLICY "Users can update their own followups"
ON public.crm_followups FOR UPDATE
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete their own followups" ON public.crm_followups;
CREATE POLICY "Users can delete their own followups"
ON public.crm_followups FOR DELETE
USING (auth.uid() = user_id);

-- ============================================
-- DONE - RLS reconfigured
-- ============================================
