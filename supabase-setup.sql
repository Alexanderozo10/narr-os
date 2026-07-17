-- ============================================================================
-- NARR OS CRM MODULE - DATABASE SCHEMA SETUP
-- ============================================================================

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- CREATE ENUMS (Tipos de datos)
-- ============================================================================

CREATE TYPE client_status AS ENUM (
  'prospect',
  'contacted',
  'meeting',
  'proposal',
  'negotiation',
  'won',
  'lost',
  'client',
  'supplier',
  'ally',
  'inactive'
);

CREATE TYPE client_priority AS ENUM (
  'critical',
  'high',
  'medium',
  'low'
);

CREATE TYPE followup_type AS ENUM (
  'call',
  'email',
  'meeting',
  'whatsapp',
  'video',
  'visit',
  'other'
);

CREATE TYPE followup_status AS ENUM (
  'pending',
  'completed',
  'cancelled'
);

CREATE TYPE opportunity_status AS ENUM (
  'prospect',
  'contacted',
  'meeting',
  'proposal',
  'negotiation',
  'won',
  'lost'
);

CREATE TYPE document_type AS ENUM (
  'pdf',
  'doc',
  'xls',
  'ppt',
  'txt',
  'image',
  'video',
  'audio',
  'other'
);

-- ============================================================================
-- TABLE: crm_companies
-- ============================================================================

CREATE TABLE IF NOT EXISTS crm_companies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  
  -- Información General
  name TEXT NOT NULL,
  industry TEXT,
  website TEXT,
  phone TEXT,
  email TEXT,
  city TEXT,
  address TEXT,
  
  -- Metadata
  notes TEXT,
  tags TEXT[] DEFAULT '{}',
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMP WITH TIME ZONE
);

-- ============================================================================
-- TABLE: crm_clients
-- ============================================================================

CREATE TABLE IF NOT EXISTS crm_clients (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  
  -- Información General
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  company_id UUID REFERENCES crm_companies(id) ON DELETE SET NULL,
  position TEXT,
  
  -- Ubicación
  city TEXT,
  address TEXT,
  
  -- Redes Sociales y Enlaces
  website TEXT,
  linkedin TEXT,
  instagram TEXT,
  facebook TEXT,
  whatsapp TEXT,
  
  -- Información Comercial
  status client_status DEFAULT 'prospect',
  priority client_priority DEFAULT 'medium',
  estimated_value DECIMAL(15, 2),
  closure_probability INTEGER CHECK (closure_probability >= 0 AND closure_probability <= 100),
  origin TEXT,
  
  -- Historial
  last_contact TIMESTAMP WITH TIME ZONE,
  next_followup TIMESTAMP WITH TIME ZONE,
  
  -- Metadata
  notes TEXT,
  tags TEXT[] DEFAULT '{}',
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMP WITH TIME ZONE
);

-- ============================================================================
-- TABLE: crm_opportunities
-- ============================================================================

CREATE TABLE IF NOT EXISTS crm_opportunities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES crm_clients(id) ON DELETE CASCADE,
  
  -- Información Básica
  name TEXT NOT NULL,
  value DECIMAL(15, 2) NOT NULL,
  probability INTEGER NOT NULL CHECK (probability >= 0 AND probability <= 100),
  status opportunity_status DEFAULT 'prospect',
  
  -- Fechas
  estimated_close_date DATE,
  
  -- Productos/Servicios
  products TEXT,
  comments TEXT,
  
  -- Cálculos (actualizado por trigger)
  weighted_value DECIMAL(15, 2) GENERATED ALWAYS AS (value * probability / 100) STORED,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMP WITH TIME ZONE
);

-- ============================================================================
-- TABLE: crm_followups
-- ============================================================================

CREATE TABLE IF NOT EXISTS crm_followups (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES crm_clients(id) ON DELETE CASCADE,
  
  -- Información
  type followup_type NOT NULL,
  scheduled_date TIMESTAMP WITH TIME ZONE NOT NULL,
  completed_date TIMESTAMP WITH TIME ZONE,
  
  -- Resultado
  result TEXT,
  comments TEXT,
  status followup_status DEFAULT 'pending',
  
  -- Siguiente seguimiento
  next_followup TIMESTAMP WITH TIME ZONE,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMP WITH TIME ZONE
);

-- ============================================================================
-- TABLE: crm_documents
-- ============================================================================

CREATE TABLE IF NOT EXISTS crm_documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  client_id UUID REFERENCES crm_clients(id) ON DELETE CASCADE,
  
  -- Información
  title TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_type document_type,
  file_size DECIMAL(15, 2),
  category TEXT,
  
  -- Metadata
  tags TEXT[] DEFAULT '{}',
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMP WITH TIME ZONE
);

-- ============================================================================
-- TABLE: crm_comments
-- ============================================================================

CREATE TABLE IF NOT EXISTS crm_comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES crm_clients(id) ON DELETE CASCADE,
  
  -- Contenido
  content TEXT NOT NULL,
  
  -- Timestamps (NUNCA BORRAR - historial inmutable)
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- INDEXES - Para Performance
-- ============================================================================

-- crm_clients indexes
CREATE INDEX IF NOT EXISTS idx_crm_clients_user_id_status 
  ON crm_clients(user_id, status);

CREATE INDEX IF NOT EXISTS idx_crm_clients_user_id_created_at 
  ON crm_clients(user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_crm_clients_user_id_email 
  ON crm_clients(user_id, email);

CREATE INDEX IF NOT EXISTS idx_crm_clients_company_id 
  ON crm_clients(company_id);

-- crm_opportunities indexes
CREATE INDEX IF NOT EXISTS idx_crm_opportunities_user_id_status 
  ON crm_opportunities(user_id, status);

CREATE INDEX IF NOT EXISTS idx_crm_opportunities_user_id_client_id 
  ON crm_opportunities(user_id, client_id);

CREATE INDEX IF NOT EXISTS idx_crm_opportunities_user_id_created_at 
  ON crm_opportunities(user_id, created_at DESC);

-- crm_followups indexes
CREATE INDEX IF NOT EXISTS idx_crm_followups_user_id_client_id 
  ON crm_followups(user_id, client_id);

CREATE INDEX IF NOT EXISTS idx_crm_followups_user_id_scheduled_date 
  ON crm_followups(user_id, scheduled_date);

CREATE INDEX IF NOT EXISTS idx_crm_followups_user_id_status 
  ON crm_followups(user_id, status);

-- crm_documents indexes
CREATE INDEX IF NOT EXISTS idx_crm_documents_user_id_client_id 
  ON crm_documents(user_id, client_id);

-- crm_comments indexes
CREATE INDEX IF NOT EXISTS idx_crm_comments_user_id_client_id 
  ON crm_comments(user_id, client_id);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================

-- crm_companies RLS
ALTER TABLE crm_companies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own companies" 
  ON crm_companies FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own companies" 
  ON crm_companies FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own companies" 
  ON crm_companies FOR UPDATE 
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own companies" 
  ON crm_companies FOR DELETE 
  USING (auth.uid() = user_id);

-- crm_clients RLS
ALTER TABLE crm_clients ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own clients" 
  ON crm_clients FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own clients" 
  ON crm_clients FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own clients" 
  ON crm_clients FOR UPDATE 
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own clients" 
  ON crm_clients FOR DELETE 
  USING (auth.uid() = user_id);

-- crm_opportunities RLS
ALTER TABLE crm_opportunities ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own opportunities" 
  ON crm_opportunities FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own opportunities" 
  ON crm_opportunities FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own opportunities" 
  ON crm_opportunities FOR UPDATE 
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own opportunities" 
  ON crm_opportunities FOR DELETE 
  USING (auth.uid() = user_id);

-- crm_followups RLS
ALTER TABLE crm_followups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own followups" 
  ON crm_followups FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own followups" 
  ON crm_followups FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own followups" 
  ON crm_followups FOR UPDATE 
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own followups" 
  ON crm_followups FOR DELETE 
  USING (auth.uid() = user_id);

-- crm_documents RLS
ALTER TABLE crm_documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own documents" 
  ON crm_documents FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own documents" 
  ON crm_documents FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own documents" 
  ON crm_documents FOR UPDATE 
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own documents" 
  ON crm_documents FOR DELETE 
  USING (auth.uid() = user_id);

-- crm_comments RLS
ALTER TABLE crm_comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own comments" 
  ON crm_comments FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own comments" 
  ON crm_comments FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own comments" 
  ON crm_comments FOR UPDATE 
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Comments are never deleted - no DELETE policy

-- ============================================================================
-- VERIFICATION QUERIES
-- ============================================================================

-- SELECT COUNT(*) as tables_count FROM information_schema.tables WHERE table_schema='public';
-- SELECT COUNT(*) FROM crm_clients;
-- SELECT COUNT(*) FROM crm_companies;
-- SELECT COUNT(*) FROM crm_opportunities;
-- SELECT COUNT(*) FROM crm_followups;
-- SELECT COUNT(*) FROM crm_documents;
-- SELECT COUNT(*) FROM crm_comments;

