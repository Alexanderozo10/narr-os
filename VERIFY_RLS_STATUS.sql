-- ============================================
-- VERIFICAR ESTADO DE RLS Y POLÍTICAS
-- ============================================

-- 1. Verificar que RLS está HABILITADO
SELECT
  c.relname as tablename,
  c.relrowsecurity as rowsecurity
FROM pg_class c
JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE c.relname IN ('habits', 'habit_completions')
AND n.nspname = 'public';

-- Debe retornar: rowsecurity = true para ambas

-- 2. Verificar políticas existentes
SELECT
  schemaname,
  tablename,
  policyname,
  qual
FROM pg_policies
WHERE tablename IN ('habits', 'habit_completions')
AND schemaname = 'public' ORDER BY tablename, policyname;

-- Debe retornar 7 políticas en total:
-- 4 para habits: SELECT, INSERT, UPDATE, DELETE
-- 3 para habit_completions: SELECT, INSERT, DELETE

-- 3. Verificar que las políticas tienen "TO authenticated"
SELECT
  schemaname,
  tablename,
  policyname,
  cmd,
  roles,
  qual,
  with_check
FROM pg_policies
WHERE tablename IN ('habits', 'habit_completions')
AND schemaname = 'public'
ORDER BY tablename, policyname;

-- 4. Contar total de políticas por tabla
SELECT
  tablename,
  COUNT(*) as policy_count
FROM pg_policies
WHERE tablename IN ('habits', 'habit_completions')
AND schemaname = 'public'
GROUP BY tablename;

-- Debe retornar:
-- habits: 4
-- habit_completions: 3
