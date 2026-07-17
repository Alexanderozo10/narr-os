-- ============================================
-- RESET COMPLETO - Borra todo y recrea
-- ============================================

-- Drop en orden de dependencias (comentado por seguridad)
DROP TABLE IF EXISTS public.crm_activity CASCADE;
DROP TABLE IF EXISTS public.crm_comments CASCADE;
DROP TABLE IF EXISTS public.crm_documents CASCADE;
DROP TABLE IF EXISTS public.crm_opportunities CASCADE;
DROP TABLE IF EXISTS public.crm_companies CASCADE;
DROP TABLE IF EXISTS public.crm_clients CASCADE;

-- ============================================
-- 1. CREATE crm_clients (Base - Sin dependencias)
-- ============================================
CREATE TABLE public.crm_clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  company VARCHAR(255),
  position VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(20),
  whatsapp VARCHAR(20),
  city VARCHAR(100),
  address VARCHAR(500),
  website VARCHAR(500),
  linkedin VARCHAR(500),
  instagram VARCHAR(500),
  facebook VARCHAR(500),
  notes TEXT,
  status VARCHAR(50) DEFAULT 'prospect',
  priority VARCHAR(50) DEFAULT 'medium',
  estimated_value DECIMAL(12, 2),
  closure_probability DECIMAL(5, 2),
  origin VARCHAR(100),
  last_contact TIMESTAMP WITH TIME ZONE,
  next_followup TIMESTAMP WITH TIME ZONE,
  tags TEXT[],
  deleted_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX crm_clients_user_id_idx ON public.crm_clients(user_id);
CREATE INDEX crm_clients_status_idx ON public.crm_clients(status);

-- ============================================
-- 2. CREATE crm_companies (Base - Sin dependencias)
-- ============================================
CREATE TABLE public.crm_companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  industry VARCHAR(100),
  size VARCHAR(50),
  revenue DECIMAL(15, 2),
  website VARCHAR(500),
  headquarters VARCHAR(255),
  phone VARCHAR(20),
  email VARCHAR(255),
  notes TEXT,
  tags TEXT[],
  deleted_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX crm_companies_user_id_idx ON public.crm_companies(user_id);

-- ============================================
-- 3. CREATE crm_opportunities (Depende de crm_clients)
-- ============================================
CREATE TABLE public.crm_opportunities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES public.crm_clients(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  value DECIMAL(12, 2) NOT NULL,
  probability DECIMAL(5, 2),
  status VARCHAR(50),
  estimated_close_date DATE,
  closed_at TIMESTAMP WITH TIME ZONE,
  products TEXT[],
  comments TEXT,
  weighted_value DECIMAL(12, 2),
  deleted_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX crm_opportunities_user_id_idx ON public.crm_opportunities(user_id);
CREATE INDEX crm_opportunities_client_id_idx ON public.crm_opportunities(client_id);

-- ============================================
-- 4. CREATE crm_documents (Depende de crm_clients)
-- ============================================
CREATE TABLE public.crm_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES public.crm_clients(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  url VARCHAR(500) NOT NULL,
  type VARCHAR(50),
  size BIGINT,
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  deleted_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX crm_documents_user_id_idx ON public.crm_documents(user_id);
CREATE INDEX crm_documents_client_id_idx ON public.crm_documents(client_id);

-- ============================================
-- 5. CREATE crm_comments (Depende de crm_clients)
-- ============================================
CREATE TABLE public.crm_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES public.crm_clients(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX crm_comments_user_id_idx ON public.crm_comments(user_id);
CREATE INDEX crm_comments_client_id_idx ON public.crm_comments(client_id);

-- ============================================
-- 6. CREATE crm_activity (Depende de crm_clients)
-- ============================================
CREATE TABLE public.crm_activity (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES public.crm_clients(id) ON DELETE CASCADE,
  type VARCHAR(50),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX crm_activity_user_id_idx ON public.crm_activity(user_id);
CREATE INDEX crm_activity_client_id_idx ON public.crm_activity(client_id);

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

ALTER TABLE public.crm_clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crm_companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crm_opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crm_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crm_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crm_activity ENABLE ROW LEVEL SECURITY;

-- crm_clients
CREATE POLICY "Users can view their own clients"
ON public.crm_clients FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own clients"
ON public.crm_clients FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own clients"
ON public.crm_clients FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own clients"
ON public.crm_clients FOR DELETE USING (auth.uid() = user_id);

-- crm_companies
CREATE POLICY "Users can view their own companies"
ON public.crm_companies FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own companies"
ON public.crm_companies FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own companies"
ON public.crm_companies FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own companies"
ON public.crm_companies FOR DELETE USING (auth.uid() = user_id);

-- crm_opportunities
CREATE POLICY "Users can view their own opportunities"
ON public.crm_opportunities FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own opportunities"
ON public.crm_opportunities FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own opportunities"
ON public.crm_opportunities FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own opportunities"
ON public.crm_opportunities FOR DELETE USING (auth.uid() = user_id);

-- crm_documents
CREATE POLICY "Users can view their own documents"
ON public.crm_documents FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own documents"
ON public.crm_documents FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own documents"
ON public.crm_documents FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own documents"
ON public.crm_documents FOR DELETE USING (auth.uid() = user_id);

-- crm_comments
CREATE POLICY "Users can view their own comments"
ON public.crm_comments FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own comments"
ON public.crm_comments FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own comments"
ON public.crm_comments FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own comments"
ON public.crm_comments FOR DELETE USING (auth.uid() = user_id);

-- crm_activity
CREATE POLICY "Users can view their own activity"
ON public.crm_activity FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own activity"
ON public.crm_activity FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ============================================
-- DONE - All tables created successfully
-- ============================================
