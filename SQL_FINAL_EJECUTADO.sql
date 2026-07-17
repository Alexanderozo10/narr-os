-- ============================================
-- SQL FINAL EJECUTADO PARA MÓDULO DE HÁBITOS
-- ============================================
-- Ejecutar en orden en Supabase SQL Editor

-- 1. DESHABILITAR RLS (desarrollo - sin filtros por usuario)
ALTER TABLE public.habits DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.habit_completions DISABLE ROW LEVEL SECURITY;

-- 2. OTORGAR PERMISOS A ROLES (permite acceso a PostgREST)
GRANT SELECT, INSERT, UPDATE, DELETE ON public.habits TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.habit_completions TO authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.habits TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.habit_completions TO anon;

-- 3. VERIFICAR QUE FUNCIONÓ
SELECT
  c.relname as tabla,
  c.relrowsecurity as rls_enabled
FROM pg_class c
JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE c.relname IN ('habits', 'habit_completions')
AND n.nspname = 'public'
ORDER BY c.relname;

-- Resultado esperado:
-- tabla | rls_enabled
-- habit_completions | false
-- habits | false

-- ============================================
-- PARA PRODUCCIÓN (re-habilitar RLS)
-- ============================================
-- Cuando esté listo para producción, ejecutar:

/*
ALTER TABLE public.habits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.habit_completions ENABLE ROW LEVEL SECURITY;

-- Las políticas ya existen desde FIX_RLS_FINAL.sql
-- Solo ejecutar si se deshabilitaron las políticas:

CREATE POLICY "Users can view their own habits"
ON public.habits FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own habits"
ON public.habits FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own habits"
ON public.habits FOR UPDATE
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own habits"
ON public.habits FOR DELETE
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can view their own habit completions"
ON public.habit_completions FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own habit completions"
ON public.habit_completions FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own habit completions"
ON public.habit_completions FOR DELETE
TO authenticated
USING (auth.uid() = user_id);
*/
