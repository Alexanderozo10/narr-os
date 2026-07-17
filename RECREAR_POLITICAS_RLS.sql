-- ============================================
-- SCRIPT PARA ELIMINAR Y RECREAR POLÍTICAS RLS
-- ============================================
-- Ejecutar si las políticas ya existen

-- Drop existing policies
DROP POLICY IF EXISTS "Users can view their own events" ON public.calendar_events;
DROP POLICY IF EXISTS "Users can create their own events" ON public.calendar_events;
DROP POLICY IF EXISTS "Users can update their own events" ON public.calendar_events;
DROP POLICY IF EXISTS "Users can delete their own events" ON public.calendar_events;

DROP POLICY IF EXISTS "Users can view their own movements" ON public.financial_movements;
DROP POLICY IF EXISTS "Users can create their own movements" ON public.financial_movements;
DROP POLICY IF EXISTS "Users can update their own movements" ON public.financial_movements;
DROP POLICY IF EXISTS "Users can delete their own movements" ON public.financial_movements;

DROP POLICY IF EXISTS "Users can view their own goals" ON public.saving_goals;
DROP POLICY IF EXISTS "Users can create their own goals" ON public.saving_goals;
DROP POLICY IF EXISTS "Users can update their own goals" ON public.saving_goals;
DROP POLICY IF EXISTS "Users can delete their own goals" ON public.saving_goals;

DROP POLICY IF EXISTS "Users can view their own investments" ON public.investments;
DROP POLICY IF EXISTS "Users can create their own investments" ON public.investments;
DROP POLICY IF EXISTS "Users can update their own investments" ON public.investments;
DROP POLICY IF EXISTS "Users can delete their own investments" ON public.investments;

DROP POLICY IF EXISTS "Users can view their own debts" ON public.debts;
DROP POLICY IF EXISTS "Users can create their own debts" ON public.debts;
DROP POLICY IF EXISTS "Users can update their own debts" ON public.debts;
DROP POLICY IF EXISTS "Users can delete their own debts" ON public.debts;

DROP POLICY IF EXISTS "Users can view their own contacts" ON public.contacts;
DROP POLICY IF EXISTS "Users can create their own contacts" ON public.contacts;
DROP POLICY IF EXISTS "Users can update their own contacts" ON public.contacts;
DROP POLICY IF EXISTS "Users can delete their own contacts" ON public.contacts;

DROP POLICY IF EXISTS "Users can view their own followups" ON public.crm_followups;
DROP POLICY IF EXISTS "Users can create their own followups" ON public.crm_followups;
DROP POLICY IF EXISTS "Users can update their own followups" ON public.crm_followups;
DROP POLICY IF EXISTS "Users can delete their own followups" ON public.crm_followups;

DROP POLICY IF EXISTS "Users can view their own courses" ON public.courses;
DROP POLICY IF EXISTS "Users can create their own courses" ON public.courses;
DROP POLICY IF EXISTS "Users can update their own courses" ON public.courses;
DROP POLICY IF EXISTS "Users can delete their own courses" ON public.courses;

DROP POLICY IF EXISTS "Users can view their own exams" ON public.exams;
DROP POLICY IF EXISTS "Users can create their own exams" ON public.exams;
DROP POLICY IF EXISTS "Users can update their own exams" ON public.exams;
DROP POLICY IF EXISTS "Users can delete their own exams" ON public.exams;

DROP POLICY IF EXISTS "Users can view their own workshops" ON public.workshops;
DROP POLICY IF EXISTS "Users can create their own workshops" ON public.workshops;
DROP POLICY IF EXISTS "Users can update their own workshops" ON public.workshops;
DROP POLICY IF EXISTS "Users can delete their own workshops" ON public.workshops;

DROP POLICY IF EXISTS "Users can view their own forums" ON public.forums;
DROP POLICY IF EXISTS "Users can create their own forums" ON public.forums;
DROP POLICY IF EXISTS "Users can update their own forums" ON public.forums;
DROP POLICY IF EXISTS "Users can delete their own forums" ON public.forums;

DROP POLICY IF EXISTS "Users can view their own notes" ON public.notes;
DROP POLICY IF EXISTS "Users can create their own notes" ON public.notes;
DROP POLICY IF EXISTS "Users can update their own notes" ON public.notes;
DROP POLICY IF EXISTS "Users can delete their own notes" ON public.notes;

DROP POLICY IF EXISTS "Users can view their own documents" ON public.documents;
DROP POLICY IF EXISTS "Users can create their own documents" ON public.documents;
DROP POLICY IF EXISTS "Users can update their own documents" ON public.documents;
DROP POLICY IF EXISTS "Users can delete their own documents" ON public.documents;

-- Now create fresh policies

-- Calendar Events RLS
ALTER TABLE public.calendar_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own events" ON public.calendar_events
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own events" ON public.calendar_events
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own events" ON public.calendar_events
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own events" ON public.calendar_events
  FOR DELETE USING (auth.uid() = user_id);

-- Financial Movements RLS
ALTER TABLE public.financial_movements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own movements" ON public.financial_movements
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own movements" ON public.financial_movements
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own movements" ON public.financial_movements
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own movements" ON public.financial_movements
  FOR DELETE USING (auth.uid() = user_id);

-- Saving Goals RLS
ALTER TABLE public.saving_goals ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own goals" ON public.saving_goals
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own goals" ON public.saving_goals
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own goals" ON public.saving_goals
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own goals" ON public.saving_goals
  FOR DELETE USING (auth.uid() = user_id);

-- Investments RLS
ALTER TABLE public.investments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own investments" ON public.investments
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own investments" ON public.investments
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own investments" ON public.investments
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own investments" ON public.investments
  FOR DELETE USING (auth.uid() = user_id);

-- Debts RLS
ALTER TABLE public.debts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own debts" ON public.debts
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own debts" ON public.debts
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own debts" ON public.debts
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own debts" ON public.debts
  FOR DELETE USING (auth.uid() = user_id);

-- Contacts RLS
ALTER TABLE public.contacts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own contacts" ON public.contacts
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own contacts" ON public.contacts
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own contacts" ON public.contacts
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own contacts" ON public.contacts
  FOR DELETE USING (auth.uid() = user_id);

-- CRM Followups RLS
ALTER TABLE public.crm_followups ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own followups" ON public.crm_followups
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own followups" ON public.crm_followups
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own followups" ON public.crm_followups
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own followups" ON public.crm_followups
  FOR DELETE USING (auth.uid() = user_id);

-- Courses RLS
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own courses" ON public.courses
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own courses" ON public.courses
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own courses" ON public.courses
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own courses" ON public.courses
  FOR DELETE USING (auth.uid() = user_id);

-- Exams RLS
ALTER TABLE public.exams ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own exams" ON public.exams
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own exams" ON public.exams
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own exams" ON public.exams
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own exams" ON public.exams
  FOR DELETE USING (auth.uid() = user_id);

-- Workshops RLS
ALTER TABLE public.workshops ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own workshops" ON public.workshops
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own workshops" ON public.workshops
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own workshops" ON public.workshops
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own workshops" ON public.workshops
  FOR DELETE USING (auth.uid() = user_id);

-- Forums RLS
ALTER TABLE public.forums ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own forums" ON public.forums
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own forums" ON public.forums
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own forums" ON public.forums
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own forums" ON public.forums
  FOR DELETE USING (auth.uid() = user_id);

-- Notes RLS
ALTER TABLE public.notes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own notes" ON public.notes
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own notes" ON public.notes
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own notes" ON public.notes
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own notes" ON public.notes
  FOR DELETE USING (auth.uid() = user_id);

-- Documents RLS
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own documents" ON public.documents
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own documents" ON public.documents
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own documents" ON public.documents
  FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own documents" ON public.documents
  FOR DELETE USING (auth.uid() = user_id);

-- ============================================
-- DONE
-- ============================================
