-- ============================================================================
-- NARR OS - ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

-- NOTA: Estos policies asumen que auth.uid() devuelve el UUID del usuario autenticado
-- En Supabase, esto se configura automáticamente en el JWT

-- ============================================================================
-- MÓDULO: USUARIOS
-- ============================================================================

-- Políticas para user_settings
ALTER TABLE user_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own settings"
    ON user_settings FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own settings"
    ON user_settings FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own settings"
    ON user_settings FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- Políticas para user_preferences
ALTER TABLE user_preferences ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own preferences"
    ON user_preferences FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own preferences"
    ON user_preferences FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own preferences"
    ON user_preferences FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- Políticas para user_roles
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own roles"
    ON user_roles FOR SELECT
    USING (auth.uid() = user_id);

-- Políticas para user_audit_log
ALTER TABLE user_audit_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own audit log"
    ON user_audit_log FOR SELECT
    USING (auth.uid() = user_id);

-- ============================================================================
-- MÓDULO: TAREAS
-- ============================================================================

-- Políticas para task_categories
ALTER TABLE task_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own categories"
    ON task_categories FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can create categories"
    ON task_categories FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own categories"
    ON task_categories FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own categories"
    ON task_categories FOR DELETE
    USING (auth.uid() = user_id);

-- Políticas para tasks
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own tasks"
    ON tasks FOR SELECT
    USING (auth.uid() = user_id OR auth.uid() = assigned_to);

CREATE POLICY "Users can create tasks"
    ON tasks FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own tasks"
    ON tasks FOR UPDATE
    USING (auth.uid() = user_id OR auth.uid() = assigned_to);

CREATE POLICY "Users can delete their own tasks"
    ON tasks FOR DELETE
    USING (auth.uid() = user_id);

-- Políticas para task_tags
ALTER TABLE task_tags ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own tags"
    ON task_tags FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own tags"
    ON task_tags FOR UPDATE
    USING (auth.uid() = user_id);

-- Políticas para task_subtasks
ALTER TABLE task_subtasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view subtasks of their tasks"
    ON task_subtasks FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM tasks t
            WHERE t.id = task_subtasks.task_id
            AND t.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can manage subtasks of their tasks"
    ON task_subtasks FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM tasks t
            WHERE t.id = task_subtasks.task_id
            AND t.user_id = auth.uid()
        )
    );

-- Políticas para task_reminders
ALTER TABLE task_reminders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view reminders for their tasks"
    ON task_reminders FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM tasks t
            WHERE t.id = task_reminders.task_id
            AND t.user_id = auth.uid()
        )
    );

-- ============================================================================
-- MÓDULO: HÁBITOS
-- ============================================================================

-- Políticas para habits
ALTER TABLE habits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own habits"
    ON habits FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can create habits"
    ON habits FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own habits"
    ON habits FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own habits"
    ON habits FOR DELETE
    USING (auth.uid() = user_id);

-- Políticas para habit_logs
ALTER TABLE habit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view logs of their habits"
    ON habit_logs FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM habits h
            WHERE h.id = habit_logs.habit_id
            AND h.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can manage logs of their habits"
    ON habit_logs FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM habits h
            WHERE h.id = habit_logs.habit_id
            AND h.user_id = auth.uid()
        )
    );

-- Políticas para habit_streaks
ALTER TABLE habit_streaks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view streaks of their habits"
    ON habit_streaks FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM habits h
            WHERE h.id = habit_streaks.habit_id
            AND h.user_id = auth.uid()
        )
    );

-- ============================================================================
-- MÓDULO: CALENDARIO
-- ============================================================================

-- Políticas para calendar_events
ALTER TABLE calendar_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own events"
    ON calendar_events FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can create events"
    ON calendar_events FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own events"
    ON calendar_events FOR UPDATE
    USING (auth.uid() = user_id);

-- Políticas para calendar_attendees
ALTER TABLE calendar_attendees ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view attendees of their events"
    ON calendar_attendees FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM calendar_events ce
            WHERE ce.id = calendar_attendees.event_id
            AND ce.user_id = auth.uid()
        )
    );

-- ============================================================================
-- MÓDULO: FINANZAS
-- ============================================================================

-- Políticas para financial_accounts
ALTER TABLE financial_accounts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own accounts"
    ON financial_accounts FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own accounts"
    ON financial_accounts FOR UPDATE
    USING (auth.uid() = user_id);

-- Políticas para financial_transactions
ALTER TABLE financial_transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own transactions"
    ON financial_transactions FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can create transactions"
    ON financial_transactions FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own transactions"
    ON financial_transactions FOR UPDATE
    USING (auth.uid() = user_id);

-- Políticas para financial_budgets
ALTER TABLE financial_budgets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own budgets"
    ON financial_budgets FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own budgets"
    ON financial_budgets FOR UPDATE
    USING (auth.uid() = user_id);

-- ============================================================================
-- MÓDULO: CRM
-- ============================================================================

-- Políticas para crm_companies
ALTER TABLE crm_companies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own companies"
    ON crm_companies FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own companies"
    ON crm_companies FOR UPDATE
    USING (auth.uid() = user_id);

-- Políticas para crm_contacts
ALTER TABLE crm_contacts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own contacts"
    ON crm_contacts FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own contacts"
    ON crm_contacts FOR UPDATE
    USING (auth.uid() = user_id);

-- Políticas para crm_opportunities
ALTER TABLE crm_opportunities ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own opportunities"
    ON crm_opportunities FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own opportunities"
    ON crm_opportunities FOR UPDATE
    USING (auth.uid() = user_id);

-- ============================================================================
-- MÓDULO: UNIVERSIDAD
-- ============================================================================

-- Políticas para university_subjects
ALTER TABLE university_subjects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own subjects"
    ON university_subjects FOR SELECT
    USING (auth.uid() = user_id);

-- Políticas para university_exams
ALTER TABLE university_exams ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own exams"
    ON university_exams FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own exams"
    ON university_exams FOR UPDATE
    USING (auth.uid() = user_id);

-- Políticas para university_notes
ALTER TABLE university_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own notes"
    ON university_notes FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own notes"
    ON university_notes FOR UPDATE
    USING (auth.uid() = user_id);

-- ============================================================================
-- MÓDULO: KNOWLEDGE HUB
-- ============================================================================

-- Políticas para knowledge_documents
ALTER TABLE knowledge_documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own documents"
    ON knowledge_documents FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own documents"
    ON knowledge_documents FOR UPDATE
    USING (auth.uid() = user_id);

-- Políticas para knowledge_notes
ALTER TABLE knowledge_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own notes"
    ON knowledge_notes FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own notes"
    ON knowledge_notes FOR UPDATE
    USING (auth.uid() = user_id);

-- ============================================================================
-- MÓDULO: GAMIFICACIÓN
-- ============================================================================

-- Políticas para gamification_levels
ALTER TABLE gamification_levels ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own level"
    ON gamification_levels FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own level"
    ON gamification_levels FOR UPDATE
    USING (auth.uid() = user_id);

-- Políticas para gamification_user_achievements
ALTER TABLE gamification_user_achievements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own achievements"
    ON gamification_user_achievements FOR SELECT
    USING (auth.uid() = user_id);

-- Políticas para gamification_life_score
ALTER TABLE gamification_life_score ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own life score"
    ON gamification_life_score FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own life score"
    ON gamification_life_score FOR UPDATE
    USING (auth.uid() = user_id);

-- ============================================================================
-- MÓDULO: IA
-- ============================================================================

-- Políticas para ai_conversations
ALTER TABLE ai_conversations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own conversations"
    ON ai_conversations FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can create conversations"
    ON ai_conversations FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own conversations"
    ON ai_conversations FOR UPDATE
    USING (auth.uid() = user_id);

-- Políticas para ai_messages
ALTER TABLE ai_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view messages in their conversations"
    ON ai_messages FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM ai_conversations ac
            WHERE ac.id = ai_messages.conversation_id
            AND ac.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can add messages to their conversations"
    ON ai_messages FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM ai_conversations ac
            WHERE ac.id = ai_messages.conversation_id
            AND ac.user_id = auth.uid()
        )
    );

-- Políticas para ai_recommendations
ALTER TABLE ai_recommendations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own recommendations"
    ON ai_recommendations FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own recommendations"
    ON ai_recommendations FOR UPDATE
    USING (auth.uid() = user_id);

-- Políticas para ai_automations
ALTER TABLE ai_automations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own automations"
    ON ai_automations FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own automations"
    ON ai_automations FOR UPDATE
    USING (auth.uid() = user_id);
