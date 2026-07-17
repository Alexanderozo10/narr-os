/**
 * @file calendar_setup.sql
 * @description SQL setup for Intelligent Calendar Center tables
 */

-- ============================================================================
-- EVENTS TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  type text NOT NULL CHECK (type IN ('meeting', 'task', 'habit', 'finance', 'university', 'personal', 'work', 'other')),
  category text NOT NULL,
  color text,
  start_date date NOT NULL,
  end_date date NOT NULL,
  is_all_day boolean DEFAULT false,
  start_time text,
  end_time text,
  location text,
  video_call_link text,
  participants text[],
  tags text[],
  priority text DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  status text DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'in_progress', 'completed', 'cancelled')),
  recurrence text DEFAULT 'none' CHECK (recurrence IN ('none', 'daily', 'weekly', 'monthly', 'yearly', 'custom')),
  recurrence_end_date date,
  recurrence_custom_days integer[],
  reminders jsonb DEFAULT '[]',
  attachments jsonb DEFAULT '[]',
  linked_module_id uuid,
  linked_module_type text,
  is_external_sync boolean DEFAULT false,
  external_id text,
  notes text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  deleted_at timestamp with time zone,
  CONSTRAINT valid_dates CHECK (end_date >= start_date)
);

-- ============================================================================
-- TIME_BLOCKS TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.time_blocks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  color text,
  icon text,
  start_time text NOT NULL,
  end_time text NOT NULL,
  days_of_week integer[] NOT NULL,
  description text,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- ============================================================================
-- CALENDAR_SETTINGS TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.calendar_settings (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  week_start_day integer DEFAULT 0 CHECK (week_start_day IN (0, 1)),
  default_event_duration integer DEFAULT 60,
  default_reminder integer DEFAULT 30,
  work_hours_start text DEFAULT '09:00',
  work_hours_end text DEFAULT '18:00',
  timezone text DEFAULT 'America/Bogota',
  theme text DEFAULT 'dark' CHECK (theme IN ('light', 'dark')),
  time_format text DEFAULT '24h' CHECK (time_format IN ('12h', '24h')),
  date_format text DEFAULT 'dd/MM/yyyy',
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- ============================================================================
-- INDEXES
-- ============================================================================

-- Events indexes
CREATE INDEX IF NOT EXISTS idx_events_user_id ON public.events(user_id);
CREATE INDEX IF NOT EXISTS idx_events_start_date ON public.events(start_date);
CREATE INDEX IF NOT EXISTS idx_events_end_date ON public.events(end_date);
CREATE INDEX IF NOT EXISTS idx_events_type ON public.events(type);
CREATE INDEX IF NOT EXISTS idx_events_category ON public.events(category);
CREATE INDEX IF NOT EXISTS idx_events_status ON public.events(status);
CREATE INDEX IF NOT EXISTS idx_events_priority ON public.events(priority);
CREATE INDEX IF NOT EXISTS idx_events_user_date ON public.events(user_id, start_date, end_date);
CREATE INDEX IF NOT EXISTS idx_events_deleted_at ON public.events(deleted_at);

-- Time blocks indexes
CREATE INDEX IF NOT EXISTS idx_time_blocks_user_id ON public.time_blocks(user_id);
CREATE INDEX IF NOT EXISTS idx_time_blocks_active ON public.time_blocks(is_active);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.time_blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.calendar_settings ENABLE ROW LEVEL SECURITY;

-- Events RLS Policies
DROP POLICY IF EXISTS "Users can view their own events" ON public.events;
DROP POLICY IF EXISTS "Users can create their own events" ON public.events;
DROP POLICY IF EXISTS "Users can update their own events" ON public.events;
DROP POLICY IF EXISTS "Users can delete their own events" ON public.events;

CREATE POLICY "Users can view their own events"
  ON public.events FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own events"
  ON public.events FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own events"
  ON public.events FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own events"
  ON public.events FOR DELETE USING (auth.uid() = user_id);

-- Time blocks RLS Policies
DROP POLICY IF EXISTS "Users can view their own time blocks" ON public.time_blocks;
DROP POLICY IF EXISTS "Users can create their own time blocks" ON public.time_blocks;
DROP POLICY IF EXISTS "Users can update their own time blocks" ON public.time_blocks;
DROP POLICY IF EXISTS "Users can delete their own time blocks" ON public.time_blocks;

CREATE POLICY "Users can view their own time blocks"
  ON public.time_blocks FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own time blocks"
  ON public.time_blocks FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own time blocks"
  ON public.time_blocks FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own time blocks"
  ON public.time_blocks FOR DELETE USING (auth.uid() = user_id);

-- Calendar settings RLS Policies
DROP POLICY IF EXISTS "Users can view their own settings" ON public.calendar_settings;
DROP POLICY IF EXISTS "Users can update their own settings" ON public.calendar_settings;

CREATE POLICY "Users can view their own settings"
  ON public.calendar_settings FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own settings"
  ON public.calendar_settings FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- ============================================================================
-- TRIGGERS (Auto update updated_at)
-- ============================================================================

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_events_updated_at ON public.events;
CREATE TRIGGER update_events_updated_at
  BEFORE UPDATE ON public.events
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_time_blocks_updated_at ON public.time_blocks;
CREATE TRIGGER update_time_blocks_updated_at
  BEFORE UPDATE ON public.time_blocks
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_calendar_settings_updated_at ON public.calendar_settings;
CREATE TRIGGER update_calendar_settings_updated_at
  BEFORE UPDATE ON public.calendar_settings
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- ============================================================================
-- VIEWS (Optional - for analytics)
-- ============================================================================

CREATE OR REPLACE VIEW public.calendar_stats AS
SELECT
  user_id,
  COUNT(*) as total_events,
  COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_events,
  COUNT(CASE WHEN status = 'in_progress' THEN 1 END) as in_progress_events,
  COUNT(CASE WHEN status = 'scheduled' AND start_date > CURRENT_DATE THEN 1 END) as upcoming_events,
  COUNT(CASE WHEN status = 'scheduled' AND start_date < CURRENT_DATE THEN 1 END) as overdue_events
FROM public.events
WHERE deleted_at IS NULL
GROUP BY user_id;

-- ============================================================================
-- DOCUMENTATION
-- ============================================================================

COMMENT ON TABLE public.events IS 'Stores all calendar events for users';
COMMENT ON TABLE public.time_blocks IS 'Stores time blocks (work hours, focus time, etc)';
COMMENT ON TABLE public.calendar_settings IS 'Stores user calendar preferences and settings';

COMMENT ON COLUMN public.events.id IS 'Unique identifier for the event';
COMMENT ON COLUMN public.events.user_id IS 'Reference to the user who created the event';
COMMENT ON COLUMN public.events.title IS 'Event title (required)';
COMMENT ON COLUMN public.events.type IS 'Type of event (meeting, task, habit, etc)';
COMMENT ON COLUMN public.events.status IS 'Current status of the event (scheduled, in_progress, completed, cancelled)';
COMMENT ON COLUMN public.events.recurrence IS 'Recurrence pattern for recurring events';
COMMENT ON COLUMN public.events.deleted_at IS 'Soft delete timestamp';

COMMENT ON COLUMN public.time_blocks.days_of_week IS 'Array of days (0-6) when this time block applies';

COMMENT ON COLUMN public.calendar_settings.timezone IS 'User timezone for correct event display';
COMMENT ON COLUMN public.calendar_settings.work_hours_start IS 'Work day start time in HH:MM format';
COMMENT ON COLUMN public.calendar_settings.work_hours_end IS 'Work day end time in HH:MM format';
