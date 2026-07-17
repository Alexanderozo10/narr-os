/**
 * @file page.tsx (Home)
 * @description Página de inicio que actúa como Splash Screen.
 * Muestra un loader mientras se verifica la autenticación.
 * Si usuario está logueado → redirige a dashboard (middleware)
 * Si usuario NO está logueado → redirige a login (middleware)
 *
 * Este archivo principalmente mantiene un loader visible mientras
 * el middleware determina dónde redirigir al usuario.
 */

'use client';

import { LoadingSpinner } from '@/components/common/LoadingSpinner';

/**
 * Página de Home/Splash
 *
 * Muestra el logo y un spinner de carga.
 * El middleware redirige automáticamente basado en autenticación.
 */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary-50 to-secondary-50">
      {/* Logo */}
      <div className="mb-12 text-center">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent mb-2">
          NARR OS
        </h1>
        <p className="text-gray-600 text-lg">Personal Operating System</p>
      </div>

      {/* Loading Spinner */}
      <LoadingSpinner text="Inicializando..." size="lg" color="#0ea5e9" />

      {/* Footer */}
      <div className="fixed bottom-4 text-center text-gray-500 text-xs">
        <p>© 2024 NARR OS. Todos los derechos reservados.</p>
      </div>
    </div>
  );
}
