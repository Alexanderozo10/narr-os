-- ============================================
-- ELIMINAR CONSTRAINT Y ACTUALIZAR ESTADOS
-- ============================================

-- Paso 1: Eliminar constraint (si existe)
DO $$
BEGIN
  ALTER TABLE public.contacts DROP CONSTRAINT IF EXISTS contacts_status_check;
EXCEPTION WHEN OTHERS THEN
  NULL;
END $$;

-- Esperar un poco
DO $$ BEGIN
  RAISE NOTICE 'Eliminado constraint antiguo';
END $$;

-- Paso 2: Actualizar 'active' → 'won'
UPDATE public.contacts SET status = 'won' WHERE status = 'active';

-- Paso 3: Actualizar 'inactive' → 'lost'
UPDATE public.contacts SET status = 'lost' WHERE status = 'inactive';

-- Paso 4: Actualizar 'lead' → 'prospect'
UPDATE public.contacts SET status = 'prospect' WHERE status = 'lead';

-- Paso 5: Crear constraint nuevo
DO $$
BEGIN
  ALTER TABLE public.contacts
  ADD CONSTRAINT contacts_status_check
  CHECK (status IN ('prospect', 'contacted', 'meeting', 'proposal', 'negotiation', 'won', 'lost'));
  RAISE NOTICE 'Constraint creado exitosamente';
EXCEPTION WHEN OTHERS THEN
  RAISE NOTICE 'Error: %', SQLERRM;
END $$;

-- ============================================
-- ACTUALIZACIÓN COMPLETADA
-- ============================================
