-- ============================================
-- VERIFICACIÓN SIMPLE DE RLS
-- ============================================

-- 1. Verificar que RLS está HABILITADO en ambas tablas
SELECT
  c.relname as tabla,
  c.relrowsecurity as rls_habilitado
FROM pg_class c
JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE c.relname IN ('habits', 'habit_completions')
AND n.nspname = 'public'
ORDER BY c.relname;

-- Resultado esperado:
-- tabla | rls_habilitado
-- habit_completions | true
-- habits | true

-- ============================================

-- 2. Ver todas las políticas RLS activas
SELECT
  schemaname,
  tablename,
  policyname,
  cmd as operacion
FROM pg_policies
WHERE tablename IN ('habits', 'habit_completions')
AND schemaname = 'public'
ORDER BY tablename, policyname;

-- Resultado esperado: 7 filas totales
-- 4 para habits (SELECT, INSERT, UPDATE, DELETE)
-- 3 para habit_completions (SELECT, INSERT, DELETE)

-- ============================================

-- 3. Contar políticas por tabla
SELECT
  tablename,
  COUNT(*) as num_politicas
FROM pg_policies
WHERE tablename IN ('habits', 'habit_completions')
AND schemaname = 'public'
GROUP BY tablename
ORDER BY tablename;

-- Resultado esperado:
-- tablename | num_politicas
-- habit_completions | 3
-- habits | 4
