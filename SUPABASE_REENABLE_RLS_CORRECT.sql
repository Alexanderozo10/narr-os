-- ============================================
-- REACTIVAR RLS CON POLÍTICAS CORRECTAS
-- ============================================

-- 1. Habilitar RLS en crm_followups
ALTER TABLE public.crm_followups ENABLE ROW LEVEL SECURITY;

-- 2. Habilitar RLS en contacts
ALTER TABLE public.contacts ENABLE ROW LEVEL SECURITY;

-- ============================================
-- POLÍTICAS PARA crm_followups
-- ============================================

-- Ver propios seguimientos
DROP POLICY IF EXISTS "Users can view their own followups" ON public.crm_followups;
CREATE POLICY "Users can view their own followups"
ON public.crm_followups FOR SELECT
USING (auth.uid() = user_id);

-- Crear seguimientos propios
DROP POLICY IF EXISTS "Users can create their own followups" ON public.crm_followups;
CREATE POLICY "Users can create their own followups"
ON public.crm_followups FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Actualizar seguimientos propios
DROP POLICY IF EXISTS "Users can update their own followups" ON public.crm_followups;
CREATE POLICY "Users can update their own followups"
ON public.crm_followups FOR UPDATE
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- Eliminar seguimientos propios
DROP POLICY IF EXISTS "Users can delete their own followups" ON public.crm_followups;
CREATE POLICY "Users can delete their own followups"
ON public.crm_followups FOR DELETE
USING (auth.uid() = user_id);

-- ============================================
-- POLÍTICAS PARA contacts
-- ============================================

-- Ver propios contactos
DROP POLICY IF EXISTS "Users can view their own contacts" ON public.contacts;
CREATE POLICY "Users can view their own contacts"
ON public.contacts FOR SELECT
USING (auth.uid() = user_id);

-- Crear contactos propios
DROP POLICY IF EXISTS "Users can create their own contacts" ON public.contacts;
CREATE POLICY "Users can create their own contacts"
ON public.contacts FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Actualizar contactos propios
DROP POLICY IF EXISTS "Users can update their own contacts" ON public.contacts;
CREATE POLICY "Users can update their own contacts"
ON public.contacts FOR UPDATE
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- Eliminar contactos propios
DROP POLICY IF EXISTS "Users can delete their own contacts" ON public.contacts;
CREATE POLICY "Users can delete their own contacts"
ON public.contacts FOR DELETE
USING (auth.uid() = user_id);

-- ============================================
-- RLS REACTIVADO CON POLÍTICAS CORRECTAS
-- ============================================
