-- ============================================
-- ACTUALIZAR CONSTRAINT DE STATUS EN CONTACTS
-- ============================================

-- Eliminar constraint antiguo
ALTER TABLE public.contacts
DROP CONSTRAINT IF EXISTS contacts_status_check;

-- Crear constraint nuevo con 7 estados del pipeline
ALTER TABLE public.contacts
ADD CONSTRAINT contacts_status_check
CHECK (status IN ('prospect', 'contacted', 'meeting', 'proposal', 'negotiation', 'won', 'lost'));

-- ============================================
-- CONSTRAINT ACTUALIZADO
-- Estados soportados:
-- - prospect (🔵 Prospecto)
-- - contacted (🟡 Contactado)
-- - meeting (🟠 Reunión)
-- - proposal (🟣 Propuesta)
-- - negotiation (🔴 Negociación)
-- - won (🟢 Ganado)
-- - lost (⚫ Perdido)
-- ============================================
