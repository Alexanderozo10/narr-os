-- Add 'type' column to tasks table if it doesn't exist
ALTER TABLE public.tasks
ADD COLUMN IF NOT EXISTS type TEXT DEFAULT 'task';

-- Update comment for the new column
COMMENT ON COLUMN public.tasks.type IS 'Task type: task, project, objective, event, meeting, call, purchase, payment, study, commercial_visit, email, other';
