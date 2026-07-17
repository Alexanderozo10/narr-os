-- Crear tabla de hábitos
CREATE TABLE IF NOT EXISTS public.habits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  emoji TEXT,
  color TEXT,
  category TEXT,
  status TEXT DEFAULT 'active',
  difficulty TEXT,
  frequency TEXT,
  custom_days TEXT[],
  start_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  target_date TIMESTAMP WITH TIME ZONE,
  paused_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  current_streak INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  total_completed INTEGER DEFAULT 0,
  completion_rate NUMERIC DEFAULT 0,
  target_value NUMERIC,
  unit TEXT,
  last_logged_date TIMESTAMP WITH TIME ZONE,
  reminder_time TEXT,
  reminder_enabled BOOLEAN DEFAULT true,
  xp_reward INTEGER DEFAULT 0,
  coins_reward INTEGER DEFAULT 0,
  achievement_unlock TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  deleted_at TIMESTAMP WITH TIME ZONE,

  CONSTRAINT habits_title_not_empty CHECK (title != '')
);

-- Crear índices para queries frecuentes
CREATE INDEX habits_user_id_idx ON public.habits(user_id);
CREATE INDEX habits_status_idx ON public.habits(status);
CREATE INDEX habits_created_at_idx ON public.habits(created_at DESC);
CREATE INDEX habits_user_status_idx ON public.habits(user_id, status);

-- Habilitar RLS
ALTER TABLE public.habits ENABLE ROW LEVEL SECURITY;

-- Política: Usuarios solo pueden ver sus propios hábitos
CREATE POLICY habits_select_policy ON public.habits
  FOR SELECT
  USING (auth.uid() = user_id);

-- Política: Usuarios solo pueden crear hábitos para sí mismos
CREATE POLICY habits_insert_policy ON public.habits
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Política: Usuarios solo pueden actualizar sus propios hábitos
CREATE POLICY habits_update_policy ON public.habits
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Política: Usuarios solo pueden eliminar sus propios hábitos
CREATE POLICY habits_delete_policy ON public.habits
  FOR DELETE
  USING (auth.uid() = user_id);

-- Crear tabla de logs de hábitos
CREATE TABLE IF NOT EXISTS public.habit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  habit_id UUID NOT NULL REFERENCES public.habits(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  completed BOOLEAN DEFAULT true,
  value NUMERIC,
  notes TEXT,
  logged_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear índices para habit_logs
CREATE INDEX habit_logs_habit_id_idx ON public.habit_logs(habit_id);
CREATE INDEX habit_logs_user_id_idx ON public.habit_logs(user_id);
CREATE INDEX habit_logs_logged_at_idx ON public.habit_logs(logged_at DESC);

-- Habilitar RLS en habit_logs
ALTER TABLE public.habit_logs ENABLE ROW LEVEL SECURITY;

-- Políticas para habit_logs
CREATE POLICY habit_logs_select_policy ON public.habit_logs
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY habit_logs_insert_policy ON public.habit_logs
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY habit_logs_update_policy ON public.habit_logs
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY habit_logs_delete_policy ON public.habit_logs
  FOR DELETE
  USING (auth.uid() = user_id);

-- Comentarios
COMMENT ON TABLE public.habits IS 'Tabla de hábitos del usuario con gamificación';
COMMENT ON TABLE public.habit_logs IS 'Registro de completación de hábitos';
