-- ============================================================================
-- NARR OS DATABASE SCHEMA - SQL Script Continuación
-- ============================================================================

CREATE TABLE IF NOT EXISTS calendar_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR NOT NULL,
    description TEXT,
    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP NOT NULL,
    location VARCHAR,
    event_type VARCHAR DEFAULT 'event' CHECK (event_type IN ('event', 'meeting', 'deadline')),
    color VARCHAR DEFAULT '#3b82f6',
    is_all_day BOOLEAN DEFAULT false,
    is_recurring BOOLEAN DEFAULT false,
    recurrence_pattern VARCHAR,
    recurrence_end_date DATE,
    reminder_minutes_before INTEGER DEFAULT 15,
    google_calendar_id VARCHAR,
    google_calendar_event_id VARCHAR,
    is_synced BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP
);

CREATE INDEX idx_calendar_events_user_time ON calendar_events(user_id, start_time);
CREATE INDEX idx_calendar_events_user_deleted ON calendar_events(user_id, deleted_at);

CREATE TABLE IF NOT EXISTS calendar_attendees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id UUID NOT NULL REFERENCES calendar_events(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    email VARCHAR NOT NULL,
    status VARCHAR DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined')),
    response_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(event_id, email)
);

CREATE TABLE IF NOT EXISTS calendar_sync_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    sync_type VARCHAR,
    status VARCHAR,
    last_sync_at TIMESTAMP,
    next_sync_at TIMESTAMP,
    error_message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_calendar_sync_user ON calendar_sync_logs(user_id, last_sync_at DESC);

-- ============================================================================
-- MÓDULO: FINANZAS
-- ============================================================================

CREATE TABLE IF NOT EXISTS financial_accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    account_type VARCHAR CHECK (account_type IN ('bank', 'credit_card', 'cash', 'investment')),
    name VARCHAR NOT NULL,
    currency VARCHAR DEFAULT 'MXN',
    balance DECIMAL DEFAULT 0,
    color VARCHAR,
    icon VARCHAR,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_financial_accounts_user_type ON financial_accounts(user_id, account_type);

CREATE TABLE IF NOT EXISTS financial_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR NOT NULL,
    type VARCHAR CHECK (type IN ('income', 'expense')),
    color VARCHAR,
    icon VARCHAR,
    is_default BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_financial_categories_user_type ON financial_categories(user_id, type);

CREATE TABLE IF NOT EXISTS financial_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    account_id UUID NOT NULL REFERENCES financial_accounts(id),
    category_id UUID REFERENCES financial_categories(id),
    type VARCHAR CHECK (type IN ('income', 'expense', 'transfer')),
    description VARCHAR NOT NULL,
    amount DECIMAL NOT NULL,
    date DATE NOT NULL,
    merchant VARCHAR,
    tags TEXT[] DEFAULT ARRAY[]::text[],
    notes TEXT,
    receipt_url VARCHAR,
    recurring BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_financial_transactions_user_date ON financial_transactions(user_id, date DESC);
CREATE INDEX idx_financial_transactions_account_date ON financial_transactions(account_id, date DESC);
CREATE INDEX idx_financial_transactions_category ON financial_transactions(category_id);

CREATE TABLE IF NOT EXISTS financial_budgets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    category_id UUID REFERENCES financial_categories(id),
    month DATE NOT NULL,
    budget_amount DECIMAL NOT NULL,
    alert_threshold DECIMAL DEFAULT 90,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, category_id, month)
);

CREATE INDEX idx_financial_budgets_user_month ON financial_budgets(user_id, month);

CREATE TABLE IF NOT EXISTS financial_savings_goals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR NOT NULL,
    description TEXT,
    target_amount DECIMAL NOT NULL,
    current_amount DECIMAL DEFAULT 0,
    currency VARCHAR DEFAULT 'MXN',
    target_date DATE,
    priority VARCHAR DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
    category VARCHAR,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_financial_savings_user_date ON financial_savings_goals(user_id, target_date);

CREATE TABLE IF NOT EXISTS financial_debts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    creditor VARCHAR NOT NULL,
    description TEXT,
    original_amount DECIMAL NOT NULL,
    current_balance DECIMAL NOT NULL,
    interest_rate DECIMAL,
    monthly_payment DECIMAL,
    start_date DATE NOT NULL,
    due_date DATE,
    is_paid BOOLEAN DEFAULT false,
    paid_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_financial_debts_user_paid ON financial_debts(user_id, is_paid);

CREATE TABLE IF NOT EXISTS financial_transfers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    from_account_id UUID NOT NULL REFERENCES financial_accounts(id),
    to_account_id UUID NOT NULL REFERENCES financial_accounts(id),
    amount DECIMAL NOT NULL,
    date DATE NOT NULL,
    description VARCHAR,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_financial_transfers_user_date ON financial_transfers(user_id, date DESC);

-- ============================================================================
-- MÓDULO: CRM
-- ============================================================================

CREATE TABLE IF NOT EXISTS crm_companies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR NOT NULL,
    industry VARCHAR,
    website VARCHAR,
    email VARCHAR,
    phone VARCHAR,
    address TEXT,
    city VARCHAR,
    country VARCHAR,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_crm_companies_user_name ON crm_companies(user_id, name);

CREATE TABLE IF NOT EXISTS crm_contacts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    company_id UUID REFERENCES crm_companies(id) ON DELETE SET NULL,
    first_name VARCHAR NOT NULL,
    last_name VARCHAR,
    email VARCHAR NOT NULL,
    phone VARCHAR,
    job_title VARCHAR,
    department VARCHAR,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_crm_contacts_user_company ON crm_contacts(user_id, company_id);
CREATE INDEX idx_crm_contacts_user_email ON crm_contacts(user_id, email);

CREATE TABLE IF NOT EXISTS crm_visits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    contact_id UUID NOT NULL REFERENCES crm_contacts(id),
    company_id UUID REFERENCES crm_companies(id) ON DELETE SET NULL,
    visit_type VARCHAR,
    date DATE NOT NULL,
    duration_minutes INTEGER,
    notes TEXT,
    next_follow_up DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_crm_visits_user_date ON crm_visits(user_id, date DESC);
CREATE INDEX idx_crm_visits_contact ON crm_visits(contact_id);

CREATE TABLE IF NOT EXISTS crm_opportunities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    company_id UUID NOT NULL REFERENCES crm_companies(id),
    contact_id UUID REFERENCES crm_contacts(id),
    name VARCHAR NOT NULL,
    description TEXT,
    value DECIMAL,
    status VARCHAR DEFAULT 'prospect' CHECK (status IN ('prospect', 'qualified', 'proposal', 'negotiation', 'won', 'lost')),
    probability INTEGER DEFAULT 50,
    estimated_close_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_crm_opportunities_user_status ON crm_opportunities(user_id, status);
CREATE INDEX idx_crm_opportunities_user_close_date ON crm_opportunities(user_id, estimated_close_date);

CREATE TABLE IF NOT EXISTS crm_activities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    contact_id UUID REFERENCES crm_contacts(id),
    company_id UUID REFERENCES crm_companies(id),
    opportunity_id UUID REFERENCES crm_opportunities(id),
    activity_type VARCHAR,
    subject VARCHAR NOT NULL,
    description TEXT,
    due_date DATE NOT NULL,
    completed_date DATE,
    priority VARCHAR DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_crm_activities_user_due_date ON crm_activities(user_id, due_date);
CREATE INDEX idx_crm_activities_user_completed ON crm_activities(user_id, completed_date);

-- ============================================================================
-- MÓDULO: UNIVERSIDAD
-- ============================================================================

CREATE TABLE IF NOT EXISTS university_subjects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR NOT NULL,
    code VARCHAR,
    credits INTEGER,
    semester INTEGER,
    color VARCHAR,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_university_subjects_user_semester ON university_subjects(user_id, semester);

CREATE TABLE IF NOT EXISTS university_instructors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR NOT NULL,
    email VARCHAR,
    phone VARCHAR,
    office VARCHAR,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_university_instructors_user_name ON university_instructors(user_id, name);

CREATE TABLE IF NOT EXISTS university_subject_instructors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subject_id UUID NOT NULL REFERENCES university_subjects(id),
    instructor_id UUID NOT NULL REFERENCES university_instructors(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(subject_id, instructor_id)
);

CREATE TABLE IF NOT EXISTS university_schedules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subject_id UUID NOT NULL REFERENCES university_subjects(id),
    day_of_week INTEGER,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    classroom VARCHAR,
    building VARCHAR,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_university_schedules_subject_day ON university_schedules(subject_id, day_of_week);

CREATE TABLE IF NOT EXISTS university_forums (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subject_id UUID NOT NULL REFERENCES university_subjects(id),
    title VARCHAR NOT NULL,
    content TEXT,
    created_by UUID NOT NULL REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_university_forums_subject ON university_forums(subject_id);

CREATE TABLE IF NOT EXISTS university_forum_replies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    forum_id UUID NOT NULL REFERENCES university_forums(id),
    content TEXT NOT NULL,
    created_by UUID NOT NULL REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_university_forum_replies_forum ON university_forum_replies(forum_id);

CREATE TABLE IF NOT EXISTS university_workshops (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    subject_id UUID REFERENCES university_subjects(id),
    name VARCHAR NOT NULL,
    date DATE NOT NULL,
    time TIME NOT NULL,
    location VARCHAR,
    instructor VARCHAR,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_university_workshops_user_date ON university_workshops(user_id, date);

CREATE TABLE IF NOT EXISTS university_exams (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    subject_id UUID NOT NULL REFERENCES university_subjects(id),
    exam_type VARCHAR,
    date DATE NOT NULL,
    time TIME,
    location VARCHAR,
    weight DECIMAL,
    score DECIMAL,
    max_score DECIMAL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_university_exams_user_subject ON university_exams(user_id, subject_id);

CREATE TABLE IF NOT EXISTS university_notes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    subject_id UUID NOT NULL REFERENCES university_subjects(id),
    title VARCHAR NOT NULL,
    content TEXT NOT NULL,
    date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_university_notes_user_subject_date ON university_notes(user_id, subject_id, date DESC);

CREATE TABLE IF NOT EXISTS university_grade_averages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    subject_id UUID NOT NULL REFERENCES university_subjects(id),
    average_grade DECIMAL DEFAULT 0,
    calculated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, subject_id)
);

CREATE TABLE IF NOT EXISTS university_files (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    subject_id UUID NOT NULL REFERENCES university_subjects(id),
    file_name VARCHAR NOT NULL,
    file_url VARCHAR NOT NULL,
    file_type VARCHAR,
    file_size BIGINT,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_university_files_user_subject ON university_files(user_id, subject_id);

-- ============================================================================
-- MÓDULO: KNOWLEDGE HUB
-- ============================================================================

CREATE TABLE IF NOT EXISTS knowledge_documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR NOT NULL,
    content TEXT NOT NULL,
    document_type VARCHAR,
    source_url VARCHAR,
    is_archived BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_knowledge_documents_user_archived ON knowledge_documents(user_id, is_archived);
CREATE INDEX idx_knowledge_documents_created ON knowledge_documents(created_at DESC);

CREATE TABLE IF NOT EXISTS knowledge_notes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR NOT NULL,
    content TEXT NOT NULL,
    color VARCHAR,
    is_pinned BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_knowledge_notes_user_pinned ON knowledge_notes(user_id, is_pinned);

CREATE TABLE IF NOT EXISTS knowledge_tags (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR NOT NULL,
    color VARCHAR,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, name)
);

CREATE TABLE IF NOT EXISTS knowledge_tag_assignments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_id UUID NOT NULL REFERENCES knowledge_documents(id) ON DELETE CASCADE,
    tag_id UUID NOT NULL REFERENCES knowledge_tags(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(document_id, tag_id)
);

-- ============================================================================
-- MÓDULO: GAMIFICACIÓN
-- ============================================================================

CREATE TABLE IF NOT EXISTS gamification_levels (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    level INTEGER DEFAULT 1,
    total_xp BIGINT DEFAULT 0,
    xp_for_next_level INTEGER,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_gamification_levels_user_level ON gamification_levels(user_id, level DESC);

CREATE TABLE IF NOT EXISTS gamification_achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR NOT NULL UNIQUE,
    description TEXT,
    icon VARCHAR,
    xp_reward INTEGER DEFAULT 0,
    criteria JSONB DEFAULT '{}',
    rarity VARCHAR DEFAULT 'common' CHECK (rarity IN ('common', 'rare', 'epic', 'legendary')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS gamification_user_achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    achievement_id UUID NOT NULL REFERENCES gamification_achievements(id),
    unlocked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, achievement_id)
);

CREATE INDEX idx_gamification_user_achievements_user ON gamification_user_achievements(user_id);
CREATE INDEX idx_gamification_user_achievements_unlocked ON gamification_user_achievements(user_id, unlocked_at DESC);

CREATE TABLE IF NOT EXISTS gamification_missions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR NOT NULL,
    description TEXT,
    mission_type VARCHAR,
    xp_reward INTEGER DEFAULT 0,
    criteria JSONB DEFAULT '{}',
    start_date TIMESTAMP NOT NULL,
    end_date TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_gamification_missions_type_date ON gamification_missions(mission_type, start_date);

CREATE TABLE IF NOT EXISTS gamification_user_missions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    mission_id UUID NOT NULL REFERENCES gamification_missions(id),
    progress INTEGER DEFAULT 0,
    completed_at TIMESTAMP,
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, mission_id)
);

CREATE INDEX idx_gamification_user_missions_user ON gamification_user_missions(user_id);
CREATE INDEX idx_gamification_user_missions_completed ON gamification_user_missions(user_id, completed_at);

CREATE TABLE IF NOT EXISTS gamification_life_score (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    health INTEGER DEFAULT 50,
    productivity INTEGER DEFAULT 50,
    relationships INTEGER DEFAULT 50,
    finances INTEGER DEFAULT 50,
    learning INTEGER DEFAULT 50,
    overall_score INTEGER DEFAULT 50,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_gamification_life_score_user ON gamification_life_score(user_id);

-- ============================================================================
-- MÓDULO: IA
-- ============================================================================

CREATE TABLE IF NOT EXISTS ai_conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR NOT NULL,
    model VARCHAR DEFAULT 'claude-3.5-sonnet',
    conversation_type VARCHAR DEFAULT 'general',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP
);

CREATE INDEX idx_ai_conversations_user_created ON ai_conversations(user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS ai_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID NOT NULL REFERENCES ai_conversations(id) ON DELETE CASCADE,
    role VARCHAR,
    content TEXT NOT NULL,
    tokens_used INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_ai_messages_conversation_created ON ai_messages(conversation_id, created_at);

CREATE TABLE IF NOT EXISTS ai_recommendations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    recommendation_type VARCHAR,
    title VARCHAR NOT NULL,
    description TEXT,
    priority VARCHAR DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
    confidence_score DECIMAL DEFAULT 0.5,
    accepted BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_ai_recommendations_user_created ON ai_recommendations(user_id, created_at DESC);
CREATE INDEX idx_ai_recommendations_user_accepted ON ai_recommendations(user_id, accepted);

CREATE TABLE IF NOT EXISTS ai_automations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR NOT NULL,
    description TEXT,
    trigger JSONB NOT NULL,
    action JSONB NOT NULL,
    is_active BOOLEAN DEFAULT true,
    last_run_at TIMESTAMP,
    run_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_ai_automations_user_active ON ai_automations(user_id, is_active);

-- ============================================================================
-- FUNCIONES Y TRIGGERS
-- ============================================================================

-- Función para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers para updated_at
CREATE TRIGGER user_settings_updated_at BEFORE UPDATE ON user_settings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER user_preferences_updated_at BEFORE UPDATE ON user_preferences
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER task_categories_updated_at BEFORE UPDATE ON task_categories
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER tasks_updated_at BEFORE UPDATE ON tasks
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER habits_updated_at BEFORE UPDATE ON habits
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER calendar_events_updated_at BEFORE UPDATE ON calendar_events
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER financial_accounts_updated_at BEFORE UPDATE ON financial_accounts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- VIEWS ÚTILES
-- ============================================================================

-- Vista: Tareas pendientes
CREATE OR REPLACE VIEW user_pending_tasks AS
SELECT
    t.id,
    t.user_id,
    t.title,
    t.due_date,
    t.priority_id,
    t.category_id,
    t.progress
FROM tasks t
JOIN task_statuses ts ON t.status_id = ts.id
WHERE ts.type != 'done' AND t.deleted_at IS NULL
ORDER BY t.due_date ASC;

-- Vista: Hábitos completados hoy
CREATE OR REPLACE VIEW today_completed_habits AS
SELECT
    h.id,
    h.user_id,
    h.name,
    hl.completed,
    hl.date
FROM habits h
LEFT JOIN habit_logs hl ON h.id = hl.habit_id AND hl.date = CURRENT_DATE
WHERE h.is_active = true;

-- Vista: Finanzas resumen
CREATE OR REPLACE VIEW financial_summary AS
SELECT
    user_id,
    SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) as total_income,
    SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) as total_expenses,
    SUM(balance) as total_balance,
    EXTRACT(MONTH FROM date) as month,
    EXTRACT(YEAR FROM date) as year
FROM financial_accounts
GROUP BY user_id, EXTRACT(MONTH FROM date), EXTRACT(YEAR FROM date);

-- Vista: Oportunidades activas
CREATE OR REPLACE VIEW active_opportunities AS
SELECT
    o.id,
    o.user_id,
    o.name,
    o.value,
    o.status,
    o.estimated_close_date,
    c.name as company_name
FROM crm_opportunities o
LEFT JOIN crm_companies c ON o.company_id = c.id
WHERE o.status IN ('prospect', 'qualified', 'proposal', 'negotiation')
ORDER BY o.estimated_close_date ASC;
