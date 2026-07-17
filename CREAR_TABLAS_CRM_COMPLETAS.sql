-- ============================================
-- CREAR TABLAS FALTANTES DE CRM
-- ============================================
-- Este script crea las 6 tablas faltantes para completar el módulo CRM

-- 1. CRM_CLIENTS - Cliente completo con todos los fields
CREATE TABLE IF NOT EXISTS public.crm_clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,

  -- Información General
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

  -- Información Comercial
  status VARCHAR(50) DEFAULT 'prospect', -- prospect, contacted, meeting, proposal, negotiation, won, lost, client, supplier, ally, inactive
  priority VARCHAR(50) DEFAULT 'medium', -- critical, high, medium, low
  estimated_value DECIMAL(12, 2),
  closure_probability DECIMAL(5, 2), -- 0-100
  origin VARCHAR(100), -- referral, website, social_media, advertising, cold_call, email, trade_show, other

  -- Historial
  last_contact TIMESTAMP WITH TIME ZONE,
  next_followup TIMESTAMP WITH TIME ZONE,

  -- Metadata
  tags TEXT[],
  deleted_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS crm_clients_user_id_idx ON public.crm_clients(user_id);
CREATE INDEX IF NOT EXISTS crm_clients_status_idx ON public.crm_clients(status);
CREATE INDEX IF NOT EXISTS crm_clients_priority_idx ON public.crm_clients(priority);
CREATE INDEX IF NOT EXISTS crm_clients_company_idx ON public.crm_clients(company);

-- 2. CRM_COMPANIES - Información de empresa
CREATE TABLE IF NOT EXISTS public.crm_companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,

  name VARCHAR(255) NOT NULL,
  industry VARCHAR(100),
  size VARCHAR(50), -- small, medium, large, enterprise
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

CREATE INDEX IF NOT EXISTS crm_companies_user_id_idx ON public.crm_companies(user_id);
CREATE INDEX IF NOT EXISTS crm_companies_industry_idx ON public.crm_companies(industry);

-- 3. CRM_OPPORTUNITIES - Oportunidades de venta
CREATE TABLE IF NOT EXISTS public.crm_opportunities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES public.crm_clients(id) ON DELETE CASCADE,

  name VARCHAR(255) NOT NULL,
  description TEXT,
  value DECIMAL(12, 2) NOT NULL,
  probability DECIMAL(5, 2), -- 0-100%
  status VARCHAR(50), -- discovery, proposal, negotiation, won, lost

  estimated_close_date DATE,
  closed_at TIMESTAMP WITH TIME ZONE,

  products TEXT[], -- Array of product/service names
  comments TEXT,

  -- Cálculos
  weighted_value DECIMAL(12, 2), -- value * probability / 100

  deleted_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS crm_opportunities_user_id_idx ON public.crm_opportunities(user_id);
CREATE INDEX IF NOT EXISTS crm_opportunities_client_id_idx ON public.crm_opportunities(client_id);
CREATE INDEX IF NOT EXISTS crm_opportunities_status_idx ON public.crm_opportunities(status);

-- 4. CRM_DOCUMENTS - Documentos asociados a clientes
CREATE TABLE IF NOT EXISTS public.crm_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES public.crm_clients(id) ON DELETE CASCADE,

  name VARCHAR(255) NOT NULL,
  url VARCHAR(500) NOT NULL,
  type VARCHAR(50), -- pdf, excel, word, ppt, image, audio, video, other
  size BIGINT, -- bytes

  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  deleted_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS crm_documents_user_id_idx ON public.crm_documents(user_id);
CREATE INDEX IF NOT EXISTS crm_documents_client_id_idx ON public.crm_documents(client_id);

-- 5. CRM_COMMENTS - Comentarios sobre clientes
CREATE TABLE IF NOT EXISTS public.crm_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES public.crm_clients(id) ON DELETE CASCADE,

  content TEXT NOT NULL,

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
  -- Never delete, only add to history
);

CREATE INDEX IF NOT EXISTS crm_comments_user_id_idx ON public.crm_comments(user_id);
CREATE INDEX IF NOT EXISTS crm_comments_client_id_idx ON public.crm_comments(client_id);
CREATE INDEX IF NOT EXISTS crm_comments_created_at_idx ON public.crm_comments(created_at);

-- 6. CRM_ACTIVITY - Historial de actividad
CREATE TABLE IF NOT EXISTS public.crm_activity (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES public.crm_clients(id) ON DELETE CASCADE,

  type VARCHAR(50), -- followup, note, status_change, opportunity_created, task_created, document_added
  title VARCHAR(255) NOT NULL,
  description TEXT,

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS crm_activity_user_id_idx ON public.crm_activity(user_id);
CREATE INDEX IF NOT EXISTS crm_activity_client_id_idx ON public.crm_activity(client_id);
CREATE INDEX IF NOT EXISTS crm_activity_type_idx ON public.crm_activity(type);
CREATE INDEX IF NOT EXISTS crm_activity_created_at_idx ON public.crm_activity(created_at);

-- ============================================
-- ENABLE ROW LEVEL SECURITY
-- ============================================

-- CRM Clients
ALTER TABLE public.crm_clients ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own clients" ON public.crm_clients FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own clients" ON public.crm_clients FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own clients" ON public.crm_clients FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own clients" ON public.crm_clients FOR DELETE USING (auth.uid() = user_id);

-- CRM Companies
ALTER TABLE public.crm_companies ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own companies" ON public.crm_companies FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own companies" ON public.crm_companies FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own companies" ON public.crm_companies FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own companies" ON public.crm_companies FOR DELETE USING (auth.uid() = user_id);

-- CRM Opportunities
ALTER TABLE public.crm_opportunities ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own opportunities" ON public.crm_opportunities FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own opportunities" ON public.crm_opportunities FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own opportunities" ON public.crm_opportunities FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own opportunities" ON public.crm_opportunities FOR DELETE USING (auth.uid() = user_id);

-- CRM Documents
ALTER TABLE public.crm_documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own documents" ON public.crm_documents FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own documents" ON public.crm_documents FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own documents" ON public.crm_documents FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own documents" ON public.crm_documents FOR DELETE USING (auth.uid() = user_id);

-- CRM Comments
ALTER TABLE public.crm_comments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own comments" ON public.crm_comments FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own comments" ON public.crm_comments FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own comments" ON public.crm_comments FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own comments" ON public.crm_comments FOR DELETE USING (auth.uid() = user_id);

-- CRM Activity
ALTER TABLE public.crm_activity ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own activity" ON public.crm_activity FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own activity" ON public.crm_activity FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ============================================
-- COMPLETE - All CRM tables created
-- ============================================
-- Total: 8 tablas (contacts, crm_followups ya existían)
-- Nuevas: crm_clients, crm_companies, crm_opportunities, crm_documents, crm_comments, crm_activity
-- RLS: Configurado en todas
-- Índices: Optimizados para búsquedas comunes
