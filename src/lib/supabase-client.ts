/**
 * @file supabase-client.ts
 * @description Cliente Supabase para navegador usando @supabase/ssr
 * Maneja cookies automáticamente para sincronizar sesión con servidor
 */

import { createBrowserClient } from '@supabase/ssr';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ SUPABASE_URL o SUPABASE_ANON_KEY no configuradas');
}

// Tipo para globalThis con nuestra propiedad Supabase
declare global {
  var __supabase_client__: ReturnType<typeof createBrowserClient> | undefined;
  var __supabase_creating__: boolean;
}

/**
 * Proxy singleton - lazy load SOLO cuando se acceda
 * createBrowserClient maneja cookies automáticamente
 */
export const supabase = new Proxy({} as any, {
  get: (target, prop) => {
    if (!globalThis.__supabase_client__) {
      if (!globalThis.__supabase_creating__) {
        globalThis.__supabase_creating__ = true;

        try {
          console.log('🔧 Creando cliente Supabase con createBrowserClient...');

          // createBrowserClient maneja cookies automáticamente ✅
          globalThis.__supabase_client__ = createBrowserClient(
            supabaseUrl,
            supabaseAnonKey,
            {
              auth: {
                persistSession: true,
                autoRefreshToken: true,
                detectSessionInUrl: true,
              },
            }
          );

          console.log('✅ Cliente Supabase creado (cookies auto-sincronizadas)');
        } catch (error) {
          console.error('❌ Error creando cliente Supabase:', error);
          globalThis.__supabase_creating__ = false;
        }
      }
    }

    return globalThis.__supabase_client__?.[prop as keyof typeof globalThis.__supabase_client__];
  },
});
