/**
 * @file AuthProvider.tsx
 * @description Proveedor de contexto de autenticación para toda la aplicación.
 * Inicializa el estado de autenticación a nivel global y lo mantiene activo
 * incluso cuando cambias entre páginas.
 *
 * Este componente debe envolver la aplicación en el layout raíz.
 * Proporciona acceso al contexto AuthContext en cualquier componente cliente.
 */

'use client';

import { useAuth } from '@/hooks/useAuth';
import { useEffect } from 'react';
import { supabase } from '@/lib/supabase-client';

interface IAuthProviderProps {
  children: React.ReactNode;
}

/**
 * AuthProvider Component
 *
 * Inicializa el sistema de autenticación al montar.
 * Configura un listener global de Supabase que NO se desuscribe
 * cuando cambias entre páginas.
 *
 * Proporciona el estado a través de Zustand store y mantiene
 * el listener activo a nivel de aplicación.
 */
export function AuthProvider({ children }: IAuthProviderProps) {
  // Inicializar autenticación (Zustand)
  useAuth();

  // Listener GLOBAL de Supabase que se mantiene activo siempre
  useEffect(() => {
    let isMounted = true;

    const initGlobalSession = async () => {
      try {
        console.log('🔐 [AuthProvider] Inicializando sesión global de Supabase...');
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (isMounted) {
          const uid = session?.user?.id || null;
          console.log('🔐 [AuthProvider] Sesión obtenida, userId:', uid || 'null (no autenticado)');
        }
      } catch (err: any) {
        console.error('❌ [AuthProvider] Error al obtener sesión:', err);
      }
    };

    initGlobalSession();

    // Escuchar cambios de autenticación de forma GLOBAL
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (isMounted) {
        const uid = session?.user?.id || null;
        console.log('🔐 [AuthProvider] Auth state changed:', event, 'userId:', uid || 'null');
      }
    });

    return () => {
      isMounted = false;
      // IMPORTANTE: NO desuscribimos el listener global
      // Esto asegura que la sesión se mantenga incluso entre cambios de página
      // subscription?.unsubscribe();
    };
  }, []);

  return <>{children}</>;
}
