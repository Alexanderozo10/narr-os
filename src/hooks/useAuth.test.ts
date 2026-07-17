/**
 * @file useAuth.test.ts
 * @description Tests básicos para el hook useAuth.
 * Prueba los casos principales de autenticación.
 */

import { renderHook, act, waitFor } from '@testing-library/react';
import { useAuth } from './useAuth';
import { useAuthStore } from '@/store/useAuthStore';
import { supabase } from '@/lib/supabase-client';

// Mock de Supabase
jest.mock('@/lib/supabase-client', () => ({
  supabase: {
    auth: {
      getUser: jest.fn(),
      onAuthStateChange: jest.fn(),
      signInWithOAuth: jest.fn(),
      signInWithPassword: jest.fn(),
      signUp: jest.fn(),
      signOut: jest.fn(),
    },
  },
}));

describe('useAuth Hook', () => {
  beforeEach(() => {
    // Limpiar store antes de cada test
    useAuthStore.setState({
      user: null,
      isLoading: false,
      isInitialized: false,
      error: null,
    });

    jest.clearAllMocks();
  });

  /**
   * Test 1: Inicialización de autenticación
   * Verifica que el hook obtiene la sesión actual al montar
   */
  it('should initialize and fetch current user on mount', async () => {
    const mockUser = {
      id: '123',
      email: 'test@example.com',
      user_metadata: {},
    };

    (supabase.auth.getUser as jest.Mock).mockResolvedValue({
      data: { user: mockUser },
      error: null,
    });

    (supabase.auth.onAuthStateChange as jest.Mock).mockReturnValue({
      data: { subscription: { unsubscribe: jest.fn() } },
    });

    const { result } = renderHook(() => useAuth());

    // Inicialmente está cargando
    expect(result.current.isLoading).toBe(true);

    // Esperar a que se complete la inicialización
    await waitFor(() => {
      expect(result.current.isInitialized).toBe(true);
    });

    // Verificar que se obtuvo el usuario
    expect(result.current.user).toEqual(mockUser);
    expect(result.current.error).toBeNull();
  });

  /**
   * Test 2: Manejo de error en inicialización
   */
  it('should handle initialization error', async () => {
    (supabase.auth.getUser as jest.Mock).mockResolvedValue({
      data: { user: null },
      error: new Error('Failed to get user'),
    });

    (supabase.auth.onAuthStateChange as jest.Mock).mockReturnValue({
      data: { subscription: { unsubscribe: jest.fn() } },
    });

    const { result } = renderHook(() => useAuth());

    await waitFor(() => {
      expect(result.current.isInitialized).toBe(true);
    });

    expect(result.current.user).toBeNull();
    expect(result.current.error).toBeTruthy();
  });

  /**
   * Test 3: Login con email exitoso
   */
  it('should handle email login successfully', async () => {
    const mockUser = {
      id: '123',
      email: 'test@example.com',
      user_metadata: {},
    };

    (supabase.auth.getUser as jest.Mock).mockResolvedValue({
      data: { user: null },
      error: null,
    });

    (supabase.auth.onAuthStateChange as jest.Mock).mockReturnValue({
      data: { subscription: { unsubscribe: jest.fn() } },
    });

    (supabase.auth.signInWithPassword as jest.Mock).mockResolvedValue({
      data: { user: mockUser },
      error: null,
    });

    const { result } = renderHook(() => useAuth());

    await waitFor(() => {
      expect(result.current.isInitialized).toBe(true);
    });

    // Ejecutar login
    await act(async () => {
      await result.current.signInWithEmail('test@example.com', 'password123');
    });

    expect(result.current.error).toBeNull();
  });

  /**
   * Test 4: Login con email fallido
   */
  it('should handle email login error', async () => {
    (supabase.auth.getUser as jest.Mock).mockResolvedValue({
      data: { user: null },
      error: null,
    });

    (supabase.auth.onAuthStateChange as jest.Mock).mockReturnValue({
      data: { subscription: { unsubscribe: jest.fn() } },
    });

    const errorMessage = 'Invalid email or password';
    (supabase.auth.signInWithPassword as jest.Mock).mockResolvedValue({
      data: { user: null },
      error: new Error(errorMessage),
    });

    const { result } = renderHook(() => useAuth());

    await waitFor(() => {
      expect(result.current.isInitialized).toBe(true);
    });

    // Intentar login
    await act(async () => {
      try {
        await result.current.signInWithEmail('test@example.com', 'wrong');
      } catch (e) {
        // Error esperado
      }
    });

    expect(result.current.error).toBeTruthy();
  });

  /**
   * Test 5: Logout exitoso
   */
  it('should handle logout', async () => {
    const mockUser = {
      id: '123',
      email: 'test@example.com',
      user_metadata: {},
    };

    (supabase.auth.getUser as jest.Mock).mockResolvedValue({
      data: { user: mockUser },
      error: null,
    });

    (supabase.auth.onAuthStateChange as jest.Mock).mockReturnValue({
      data: { subscription: { unsubscribe: jest.fn() } },
    });

    (supabase.auth.signOut as jest.Mock).mockResolvedValue({
      error: null,
    });

    const { result } = renderHook(() => useAuth());

    await waitFor(() => {
      expect(result.current.user).toBeTruthy();
    });

    // Ejecutar logout
    await act(async () => {
      await result.current.signOut();
    });

    expect(result.current.user).toBeNull();
    expect(result.current.error).toBeNull();
  });

  /**
   * Test 6: Signup con email
   */
  it('should handle email signup', async () => {
    (supabase.auth.getUser as jest.Mock).mockResolvedValue({
      data: { user: null },
      error: null,
    });

    (supabase.auth.onAuthStateChange as jest.Mock).mockReturnValue({
      data: { subscription: { unsubscribe: jest.fn() } },
    });

    (supabase.auth.signUp as jest.Mock).mockResolvedValue({
      data: { user: { email: 'newuser@example.com' } },
      error: null,
    });

    const { result } = renderHook(() => useAuth());

    await waitFor(() => {
      expect(result.current.isInitialized).toBe(true);
    });

    // Ejecutar signup
    await act(async () => {
      await result.current.signUpWithEmail(
        'newuser@example.com',
        'Password123',
        'New User'
      );
    });

    expect(result.current.error).toBeNull();
  });

  /**
   * Test 7: Limpiar error
   */
  it('should clear error', async () => {
    (supabase.auth.getUser as jest.Mock).mockResolvedValue({
      data: { user: null },
      error: null,
    });

    (supabase.auth.onAuthStateChange as jest.Mock).mockReturnValue({
      data: { subscription: { unsubscribe: jest.fn() } },
    });

    const { result } = renderHook(() => useAuth());

    // Simular un error
    useAuthStore.setState({ error: 'Some error' });

    // Limpiar error
    act(() => {
      result.current.clearError();
    });

    expect(result.current.error).toBeNull();
  });
});
