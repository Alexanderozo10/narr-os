-- ============================================================================
-- SCRIPT PARA LIMPIAR TODOS LOS DATOS DE LA BASE DE DATOS
-- ============================================================================
-- ADVERTENCIA: Esto ELIMINARÁ TODOS LOS DATOS. Los cambios son IRREVERSIBLES
-- ============================================================================

-- ============================================================================
-- ELIMINAR DATOS DE TODAS LAS TABLAS (en orden de dependencias)
-- ============================================================================

-- Calendar Events primero (dependen de otros módulos)
DELETE FROM events;

-- CRM
DELETE FROM crm_followups;
DELETE FROM contacts;

-- University
DELETE FROM forums;
DELETE FROM workshops;
DELETE FROM exams;
DELETE FROM courses;

-- Finance
DELETE FROM debts;
DELETE FROM investments;
DELETE FROM saving_goals;
DELETE FROM financial_movements;
DELETE FROM movements;

-- Knowledge Hub
DELETE FROM documents;
DELETE FROM notes;

-- Habits
DELETE FROM habit_completions;
DELETE FROM habits;

-- ============================================================================
-- VERIFICAR QUE ESTÁ LIMPIO
-- ============================================================================

SELECT 'contacts' as tabla, COUNT(*) as registros FROM contacts
UNION ALL
SELECT 'crm_followups', COUNT(*) FROM crm_followups
UNION ALL
SELECT 'courses', COUNT(*) FROM courses
UNION ALL
SELECT 'exams', COUNT(*) FROM exams
UNION ALL
SELECT 'workshops', COUNT(*) FROM workshops
UNION ALL
SELECT 'forums', COUNT(*) FROM forums
UNION ALL
SELECT 'financial_movements', COUNT(*) FROM financial_movements
UNION ALL
SELECT 'saving_goals', COUNT(*) FROM saving_goals
UNION ALL
SELECT 'investments', COUNT(*) FROM investments
UNION ALL
SELECT 'debts', COUNT(*) FROM debts
UNION ALL
SELECT 'notes', COUNT(*) FROM notes
UNION ALL
SELECT 'documents', COUNT(*) FROM documents
UNION ALL
SELECT 'habit_completions', COUNT(*) FROM habit_completions
UNION ALL
SELECT 'events', COUNT(*) FROM events
UNION ALL
SELECT 'habits', COUNT(*) FROM habits
UNION ALL
SELECT 'movements', COUNT(*) FROM movements
ORDER BY tabla;

-- ✅ SI VES QUE TODOS LOS REGISTROS SON 0, LA LIMPIEZA FUE EXITOSA
