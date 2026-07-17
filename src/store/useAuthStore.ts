/**
 * @file useAuthStore.ts
 * @description Store global de autenticación usando Zustand.
 * Mantiene el estado del usuario autenticado, loading, errores y proporciona
 * acciones para actualizar el estado de autenticación en toda la aplicación.
 *
 * Ventajas de Zustand:
 * - Store minimalista (sin boilerplate de Redux)
 * - Suscripciones selectivas (solo re-render si el estado que usa cambió)
 * - TypeScript first-class support
 * - No requiere providers complejos
 */

import { create } from 'zustand';
import type { User } from '@supabase/supabase-js';

/**
 * Interfaz que define el estado y acciones del store de autenticación
 */
interface IAuthState {
  // ============ Estado ============
  user: User | null;
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;

  // ============ Acciones ============
  /**
   * Establece el usuario autenticado
   * @param user - Usuario de Supabase o null si no autenticado
   */
  setUser: (user: User | null) => void;

  /**
   * Establece el estado de carga
   * @param isLoading - true si está cargando, false si completó
   */
  setIsLoading: (isLoading: boolean) => void;

  /**
   * Establece que la inicialización está completa
   * Se usa al iniciar la app para verificar sesión guardada
   */
  setIsInitialized: (isInitialized: boolean) => void;

  /**
   * Establece un mensaje de error
   * @param error - Mensaje de error o null si no hay error
   */
  setError: (error: string | null) => void;

  /**
   * Resetea el store a estado inicial
   * Se usa al logout
   */
  reset: () => void;

  /**
   * Limpia solo el error (mantiene user y loading)
   */
  clearError: () => void;
}

/**
 * Store de Zustand para autenticación
 *
 * Uso en componentes:
 * ```tsx
 * const user = useAuthStore((state) => state.user);
 * const isLoading = useAuthStore((state) => state.isLoading);
 * const setUser = useAuthStore((state) => state.setUser);
 * ```
 *
 * O con destructuring:
 * ```tsx
 * const { user, isLoading, setUser } = useAuthStore();
 * ```
 */
export const useAuthStore = create<IAuthState>((set) => ({
  // ============ Estado Inicial ============
  user: null,
  isLoading: true, // true inicial porque está verificando sesión guardada
  isInitialized: false,
  error: null,

  // ============ Acciones ============
  setUser: (user) => set({ user }),

  setIsLoading: (isLoading) => set({ isLoading }),

  setIsInitialized: (isInitialized) => set({ isInitialized }),

  setError: (error) => set({ error }),

  reset: () =>
    set({
      user: null,
      isLoading: false,
      isInitialized: true,
      error: null,
    }),

  clearError: () => set({ error: null }),
}));
