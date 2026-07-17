-- ============================================
-- ACTUALIZAR ESTADOS ANTIGUOS A NUEVOS
-- Mapeo:
-- 'active' → 'won' (Ganado)
-- 'inactive' → 'lost' (Perdido)
-- 'lead' → 'prospect' (Prospecto)
-- ============================================

-- Primero, eliminar el constraint antiguo
ALTER TABLE public.contacts
DROP CONSTRAINT IF EXISTS contacts_status_check;

-- Actualizar 'active' a 'won'
UPDATE public.contacts
SET status = 'won'
WHERE status = 'active';

-- Actualizar 'inactive' a 'lost'
UPDATE public.contacts
SET status = 'lost'
WHERE status = 'inactive';

-- Actualizar 'lead' a 'prospect'
UPDATE public.contacts
SET status = 'prospect'
WHERE status = 'lead';

-- Ahora crear el constraint nuevo con los 7 estados
ALTER TABLE public.contacts
ADD CONSTRAINT contacts_status_check
CHECK (status IN ('prospect', 'contacted', 'meeting', 'proposal', 'negotiation', 'won', 'lost'));

-- ============================================
-- ESTADOS ACTUALIZADOS CORRECTAMENTE
-- ============================================
