-- ============================================
-- OTORGAR PERMISOS A TABLAS CRM
-- ============================================

-- Permisos en crm_followups para usuarios autenticados
GRANT SELECT ON public.crm_followups TO authenticated;
GRANT INSERT ON public.crm_followups TO authenticated;
GRANT UPDATE ON public.crm_followups TO authenticated;
GRANT DELETE ON public.crm_followups TO authenticated;

-- Permisos en contacts para usuarios autenticados
GRANT SELECT ON public.contacts TO authenticated;
GRANT INSERT ON public.contacts TO authenticated;
GRANT UPDATE ON public.contacts TO authenticated;
GRANT DELETE ON public.contacts TO authenticated;

-- ============================================
-- PERMISOS OTORGADOS CORRECTAMENTE
-- ============================================
