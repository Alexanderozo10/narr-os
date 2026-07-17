-- ============================================
-- ELIMINAR TABLAS NO UTILIZADAS
-- Solo mantenemos: contacts y crm_followups
-- ============================================

-- Drop en orden de dependencias (por FK)
DROP TABLE IF EXISTS public.crm_activity CASCADE;
DROP TABLE IF EXISTS public.crm_comments CASCADE;
DROP TABLE IF EXISTS public.crm_documents CASCADE;
DROP TABLE IF EXISTS public.crm_opportunities CASCADE;
DROP TABLE IF EXISTS public.crm_companies CASCADE;
DROP TABLE IF EXISTS public.crm_clients CASCADE;

-- ============================================
-- RESULTADO FINAL:
-- ✅ contacts (tabla de contactos - EN USO)
-- ✅ crm_followups (tabla de seguimientos - EN USO)
-- ============================================
