/**
 * @file useAuth.ts
 * @description Hook personalizado para autenticación con Supabase y Google OAuth.
 * Proporciona acceso al estado del usuario y funciones para login/logout.
 *
 * Este hook encapsula toda la lógica de autenticación, haciendo que los componentes
 * no tengan que conocer los detalles de Supabase.
 */

'use client';

import { useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase-client';
import { useAuthStore } from '@/store/useAuthStore';
import type { User } from '@supabase/supabase-js';

/**
 * Interfaz de retorno del hook useAuth
 */
interface IUseAuthReturn {
  user: User | null;
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;
  signInWithGoogle: () => Promise<void>;
  signUpWithEmail: (email: string, password: string, displayName?: string) => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  clearError: () => void;
}

/**
 * Hook para autenticación
 *
 * Maneja:
 * - Verificación de sesión al montar
 * - Listeners de cambios de autenticación
 * - Login con Google OAuth
 * - Registro con email/password
 * - Logout
 * - Manejo de errores
 *
 * Uso:
 * ```tsx
 * const { user, isLoading, signInWithGoogle, signOut } = useAuth();
 *
 * if (isLoading) return <Spinner />;
 *
 * if (!user) {
 *   return <button onClick={signInWithGoogle}>Login with Google</button>;
 * }
 *
 * return <div>Bienvenido, {user.email}</div>;
 * ```
 */
export function useAuth(): IUseAuthReturn {
  const router = useRouter();
  const {
    user,
    isLoading,
    isInitialized,
    error,
    setUser,
    setIsLoading,
    setIsInitialized,
    setError,
    clearError,
  } = useAuthStore();

  /**
   * Verifica la sesión al montar el hook
   * Se ejecuta solo una vez cuando el componente monta
   */
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        setIsLoading(true);

        // Obtener usuario actual de Supabase
        const {
          data: { user },
          error,
        } = await supabase.auth.getUser();

        if (error) {
          throw error;
        }

        // Actualizar estado con usuario actual (puede ser null)
        setUser(user);
        setError(null);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Error al verificar sesión';
        setError(errorMessage);
        setUser(null);
      } finally {
        setIsLoading(false);
        setIsInitialized(true);
      }
    };

    initializeAuth();

    // Escuchar cambios de autenticación (login/logout en otra pestaña, etc)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);

      // Si se deslogueó, limpiar estado
      if (event === 'SIGNED_OUT') {
        setError(null);
      }
    });

    // Cleanup: desuscribirse al desmontar
    return () => {
      subscription?.unsubscribe();
    };
  }, [setUser, setIsLoading, setIsInitialized, setError]);

  /**
   * Login con Google usando OAuth de Supabase
   */
  const signInWithGoogle = useCallback(async () => {
    try {
      clearError();
      setIsLoading(true);

      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${typeof window !== 'undefined' ? window.location.origin : ''}/auth/callback`,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        },
      });

      if (error) {
        throw error;
      }

      // El redirect se maneja automáticamente por Supabase
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al iniciar sesión con Google';
      setError(errorMessage);
      console.error('Google login error:', err);
    } finally {
      setIsLoading(false);
    }
  }, [clearError, setIsLoading, setError]);

  /**
   * Registro con email y contraseña
   * Crea nuevo usuario en Supabase Auth
   */
  const signUpWithEmail = useCallback(
    async (email: string, password: string, displayName?: string) => {
      try {
        clearError();
        setIsLoading(true);

        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              display_name: displayName || email.split('@')[0],
            },
            emailRedirectTo: `${typeof window !== 'undefined' ? window.location.origin : ''}/auth/callback`,
          },
        });

        if (error) {
          throw error;
        }

        setError(null);
        // Usuario se crea pero necesita confirmar email (o usar en desarrollo sin confirmación)
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Error al registrarse';
        setError(errorMessage);
        console.error('Sign up error:', err);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [clearError, setIsLoading, setError]
  );

  /**
   * Login con email y contraseña
   */
  const signInWithEmail = useCallback(
    async (email: string, password: string) => {
      try {
        clearError();
        setIsLoading(true);

        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          throw error;
        }

        setError(null);
        // Redirigir al dashboard después de login exitoso
        router.push('/dashboard');
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Email o contraseña incorrectos';
        setError(errorMessage);
        console.error('Email login error:', err);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [clearError, setIsLoading, setError, router]
  );

  /**
   * Logout del usuario actual
   * Limpia la sesión en Supabase y redirige a login
   */
  const signOut = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const { error } = await supabase.auth.signOut();

      if (error) {
        throw error;
      }

      // Reset store al estado inicial
      setUser(null);

      // Redirigir a login
      router.push('/auth/login');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al cerrar sesión';
      setError(errorMessage);
      console.error('Sign out error:', err);
    } finally {
      setIsLoading(false);
    }
  }, [setIsLoading, setError, setUser, router]);

  return {
    user,
    isLoading,
    isInitialized,
    error,
    signInWithGoogle,
    signUpWithEmail,
    signInWithEmail,
    signOut,
    clearError,
  };
}
