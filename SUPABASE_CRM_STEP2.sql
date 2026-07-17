-- ============================================
-- STEP 2: AGREGAR RESTRICCIONES, ÍNDICES Y RLS
-- ============================================

-- ============================================
-- FOREIGN KEYS (Agregar si no existen)
-- ============================================

DO $$
BEGIN
  BEGIN
    ALTER TABLE public.crm_opportunities
    ADD CONSTRAINT fk_opportunities_client
    FOREIGN KEY (client_id) REFERENCES public.crm_clients(id) ON DELETE CASCADE;
  EXCEPTION WHEN duplicate_object THEN NULL;
  END;

  BEGIN
    ALTER TABLE public.crm_documents
    ADD CONSTRAINT fk_documents_client
    FOREIGN KEY (client_id) REFERENCES public.crm_clients(id) ON DELETE CASCADE;
  EXCEPTION WHEN duplicate_object THEN NULL;
  END;

  BEGIN
    ALTER TABLE public.crm_comments
    ADD CONSTRAINT fk_comments_client
    FOREIGN KEY (client_id) REFERENCES public.crm_clients(id) ON DELETE CASCADE;
  EXCEPTION WHEN duplicate_object THEN NULL;
  END;

  BEGIN
    ALTER TABLE public.crm_activity
    ADD CONSTRAINT fk_activity_client
    FOREIGN KEY (client_id) REFERENCES public.crm_clients(id) ON DELETE CASCADE;
  EXCEPTION WHEN duplicate_object THEN NULL;
  END;
END $$;

-- ============================================
-- ÍNDICES
-- ============================================

-- crm_clients indexes
CREATE INDEX IF NOT EXISTS crm_clients_user_id_idx ON public.crm_clients(user_id);
CREATE INDEX IF NOT EXISTS crm_clients_status_idx ON public.crm_clients(status);
CREATE INDEX IF NOT EXISTS crm_clients_priority_idx ON public.crm_clients(priority);

-- crm_companies indexes
CREATE INDEX IF NOT EXISTS crm_companies_user_id_idx ON public.crm_companies(user_id);
CREATE INDEX IF NOT EXISTS crm_companies_industry_idx ON public.crm_companies(industry);

-- crm_opportunities indexes
CREATE INDEX IF NOT EXISTS crm_opportunities_user_id_idx ON public.crm_opportunities(user_id);
CREATE INDEX IF NOT EXISTS crm_opportunities_client_id_idx ON public.crm_opportunities(client_id);
CREATE INDEX IF NOT EXISTS crm_opportunities_status_idx ON public.crm_opportunities(status);

-- crm_documents indexes
CREATE INDEX IF NOT EXISTS crm_documents_user_id_idx ON public.crm_documents(user_id);
CREATE INDEX IF NOT EXISTS crm_documents_client_id_idx ON public.crm_documents(client_id);

-- crm_comments indexes
CREATE INDEX IF NOT EXISTS crm_comments_user_id_idx ON public.crm_comments(user_id);
CREATE INDEX IF NOT EXISTS crm_comments_client_id_idx ON public.crm_comments(client_id);

-- crm_activity indexes
CREATE INDEX IF NOT EXISTS crm_activity_user_id_idx ON public.crm_activity(user_id);
CREATE INDEX IF NOT EXISTS crm_activity_client_id_idx ON public.crm_activity(client_id);

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Enable RLS on all tables
ALTER TABLE public.crm_clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crm_companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crm_opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crm_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crm_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crm_activity ENABLE ROW LEVEL SECURITY;

-- crm_clients policies
CREATE POLICY "Users can view their own clients"
ON public.crm_clients FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own clients"
ON public.crm_clients FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own clients"
ON public.crm_clients FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own clients"
ON public.crm_clients FOR DELETE USING (auth.uid() = user_id);

-- crm_companies policies
CREATE POLICY "Users can view their own companies"
ON public.crm_companies FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own companies"
ON public.crm_companies FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own companies"
ON public.crm_companies FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own companies"
ON public.crm_companies FOR DELETE USING (auth.uid() = user_id);

-- crm_opportunities policies
CREATE POLICY "Users can view their own opportunities"
ON public.crm_opportunities FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own opportunities"
ON public.crm_opportunities FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own opportunities"
ON public.crm_opportunities FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own opportunities"
ON public.crm_opportunities FOR DELETE USING (auth.uid() = user_id);

-- crm_documents policies
CREATE POLICY "Users can view their own documents"
ON public.crm_documents FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own documents"
ON public.crm_documents FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own documents"
ON public.crm_documents FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own documents"
ON public.crm_documents FOR DELETE USING (auth.uid() = user_id);

-- crm_comments policies
CREATE POLICY "Users can view their own comments"
ON public.crm_comments FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own comments"
ON public.crm_comments FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own comments"
ON public.crm_comments FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own comments"
ON public.crm_comments FOR DELETE USING (auth.uid() = user_id);

-- crm_activity policies
CREATE POLICY "Users can view their own activity"
ON public.crm_activity FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own activity"
ON public.crm_activity FOR INSERT WITH CHECK (auth.uid() = user_id);
