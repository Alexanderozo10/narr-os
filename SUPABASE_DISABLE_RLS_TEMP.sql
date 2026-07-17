-- ============================================
-- DESHABILITAR RLS TEMPORALMENTE
-- Solo para debugging - SE DEBE REACTIVAR DESPUÉS
-- ============================================

-- Deshabilitar RLS para ver si es el problema
ALTER TABLE public.crm_followups DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.contacts DISABLE ROW LEVEL SECURITY;

-- ============================================
-- RLS DESHABILITADO - Intenta guardar ahora
-- ============================================
