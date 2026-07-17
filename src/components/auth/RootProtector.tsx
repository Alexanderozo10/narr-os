'use client';

import { useSessionInit } from '@/contexts/SessionInitContext';
import { useEffect, useState } from 'react';

interface RootProtectorProps {
  children: React.ReactNode;
  loginComponent: React.ReactNode;
}

/**
 * RootProtector Component
 * Protege TODA la aplicación requiriendo autenticación
 * Si no hay sesión, muestra el login
 * Si hay sesión, muestra el contenido
 */
export function RootProtector({ children, loginComponent }: RootProtectorProps) {
  const { isSessionInitialized, userId } = useSessionInit();
  const [isReady, setIsReady] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    // Esperar a que la sesión se inicialice
    if (isSessionInitialized) {
      console.log('✅ Sesión inicializada. userId:', userId || 'null');
      setIsReady(true);

      // Determinar qué mostrar
      if (!userId) {
        console.log('🔒 No hay sesión - mostrando login');
        setShowLogin(true);
      } else {
        console.log('✅ Sesión activa - mostrando aplicación');
        setShowLogin(false);
      }
    }
  }, [isSessionInitialized, userId]);

  // Mientras se inicializa la sesión
  if (!isReady) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-600 border-t-blue-500 mx-auto mb-4"></div>
          <p className="text-slate-400">Inicializando sesión...</p>
        </div>
      </div>
    );
  }

  // Si no hay usuario autenticado, mostrar login
  if (showLogin) {
    return <>{loginComponent}</>;
  }

  // Si hay usuario, mostrar la aplicación
  return <>{children}</>;
}
