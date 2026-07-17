-- ============================================
-- FIX FINAL: Re-habilitar RLS correctamente
-- ============================================

-- 1. HABILITAR RLS
ALTER TABLE public.habits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.habit_completions ENABLE ROW LEVEL SECURITY;

-- 2. LIMPIAR POLÍTICAS ANTIGUAS
DROP POLICY IF EXISTS "Users can view their own habits" ON public.habits;
DROP POLICY IF EXISTS "Users can create their own habits" ON public.habits;
DROP POLICY IF EXISTS "Users can update their own habits" ON public.habits;
DROP POLICY IF EXISTS "Users can delete their own habits" ON public.habits;
DROP POLICY IF EXISTS "Users can view their own habit completions" ON public.habit_completions;
DROP POLICY IF EXISTS "Users can create their own habit completions" ON public.habit_completions;
DROP POLICY IF EXISTS "Users can delete their own habit completions" ON public.habit_completions;

-- 3. CREAR NUEVAS POLÍTICAS (SIMPLE - Solo auth users)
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

-- Habit Completions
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

-- 4. VERIFICAR ESTADO FINAL
SELECT
  schemaname,
  tablename,
  rowsecurity,
  (SELECT count(*) FROM pg_policies WHERE pg_policies.tablename = pg_class.relname) as policy_count
FROM pg_class c
JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE tablename IN ('habits', 'habit_completions');
