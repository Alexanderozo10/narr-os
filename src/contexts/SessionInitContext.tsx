/**
 * @file SessionInitContext.tsx
 * @description Contexto para coordinar la inicialización de sesión
 * Asegura que AuthProvider termine de obtener la sesión ANTES de que
 * los hooks de Supabase carguen datos del usuario
 */

'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase-client';

interface SessionInitContextType {
  isSessionInitialized: boolean;
  userId: string | null;
}

const SessionInitContext = createContext<SessionInitContextType>({
  isSessionInitialized: false,
  userId: null,
});

/**
 * SessionInitProvider
 * Debe envolver AuthProvider para inicializar la sesión primero
 */
export function SessionInitProvider({ children }: { children: React.ReactNode }) {
  const [isSessionInitialized, setIsSessionInitialized] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  // Inicializar sesión y escuchar cambios de auth
  useEffect(() => {
    let isMounted = true;

    const initSession = async () => {
      try {
        console.log('🚀 [SessionInit] Inicializando sesión...');

        // Primero intentar obtener el usuario actual (más confiable)
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
          // Si no hay usuario, intentar obtener la sesión
          const {
            data: { session },
          } = await supabase.auth.getSession();

          if (isMounted) {
            const uid = session?.user?.id || null;
            setUserId(uid);
            console.log('✅ [SessionInit] Sesión obtenida. userId:', uid || '❌ NO AUTENTICADO');
            setIsSessionInitialized(true);
          }
        } else {
          // Usuario obtenido correctamente
          if (isMounted) {
            setUserId(user.id);
            console.log('✅ [SessionInit] Usuario obtenido. userId:', user.id);
            setIsSessionInitialized(true);
          }
        }
      } catch (err) {
        console.error('❌ [SessionInit] Error al obtener sesión:', err);
        if (isMounted) {
          setUserId(null);
          setIsSessionInitialized(true);
        }
      }
    };

    // Obtener sesión inicial
    initSession();

    // TAMBIÉN escuchar cambios de auth en tiempo real
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (isMounted) {
        const uid = session?.user?.id || null;
        console.log('🔄 [SessionInit] Auth state cambió:', event, 'userId:', uid || '❌ DESLOGUEADO');
        setUserId(uid);
        setIsSessionInitialized(true);
      }
    });

    return () => {
      isMounted = false;
      subscription?.unsubscribe();
    };
  }, []);

  return (
    <SessionInitContext.Provider value={{ isSessionInitialized, userId }}>
      {children}
    </SessionInitContext.Provider>
  );
}

/**
 * Hook para usar el contexto de inicialización de sesión
 */
export function useSessionInit() {
  const context = useContext(SessionInitContext);
  if (!context) {
    throw new Error('useSessionInit debe usarse dentro de SessionInitProvider');
  }
  return context;
}
