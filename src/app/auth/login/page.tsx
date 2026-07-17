/**
 * @file auth/login/page.tsx
 * @description Página de login de NARR OS.
 * Diseño: Según Design System (colores primarios, tipografía Inter, animaciones)
 * Features:
 * - Login con email/password
 * - Login con Google OAuth
 * - Links a signup y forgot password
 * - Validación de errores
 * - Loading states
 */

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/Card';

/**
 * Página de Login
 *
 * Componente cliente que maneja:
 * - Formulario de email/password
 * - Login con Google
 * - Validación y manejo de errores
 * - Redirección al dashboard si login exitoso
 */
export default function LoginPage() {
  const router = useRouter();
  const { signInWithGoogle, signInWithEmail, error, isLoading, clearError } = useAuth();

  // Estado del formulario email
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  /**
   * Manejar submit del formulario
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // Validación básica
    if (!email || !password) {
      setFormError('Email y contraseña son requeridos');
      return;
    }

    if (password.length < 6) {
      setFormError('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    try {
      await signInWithEmail(email, password);
      // El hook redirige automáticamente al dashboard
    } catch (err) {
      // Error manejado por hook y mostrado en error state
      console.error('Login error:', err);
    }
  };

  /**
   * Manejar login con Google
   */
  const handleGoogleLogin = async () => {
    setFormError(null);
    try {
      await signInWithGoogle();
      // El redirect es manejado por Google OAuth automáticamente
    } catch (err) {
      console.error('Google login error:', err);
    }
  };

  return (
    <div style={{minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #f5f7fa 0%, #e8eef5 100%)', padding: '20px', fontFamily: 'system-ui, -apple-system, sans-serif'}}>
      <div style={{width: '100%', maxWidth: '480px', backgroundColor: '#ffffff', borderRadius: '20px', boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)', padding: '60px 40px', textAlign: 'center'}}>
        <div style={{marginBottom: '40px'}}>
          <h1 style={{fontSize: '72px', fontWeight: '800', marginBottom: '24px', background: 'linear-gradient(to right, #667eea, #764ba2)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-2px'}}>
            NARR OS
          </h1>
          <p style={{fontSize: '16px', color: '#6b7280', marginBottom: '8px', fontWeight: '500'}}>Tu Personal Operating System</p>
          <p style={{fontSize: '14px', color: '#9ca3af'}}>Unifica tu vida en un solo lugar</p>
        </div>

        <div style={{marginTop: '40px'}}>
          {/* Mostrar errores */}
          {(formError || error) && (
            <div style={{backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '16px', marginBottom: '20px'}}>
              <p style={{color: '#991b1b', fontSize: '14px', fontWeight: '500', margin: 0}}>{formError || error}</p>
              {error && (
                <button
                  onClick={clearError}
                  style={{color: '#dc2626', fontSize: '12px', marginTop: '8px', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline'}}
                >
                  Descartar
                </button>
              )}
            </div>
          )}

          {/* Formulario de email/password */}
          <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
            {/* Input: Email */}
            <div>
              <label htmlFor="email" style={{display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '12px'}}>
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                disabled={isLoading}
                style={{width: '100%', padding: '14px 16px', border: '2px solid #e5e7eb', borderRadius: '10px', backgroundColor: '#ffffff', color: '#111827', fontSize: '14px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', transition: 'all 0.3s ease'}}
                onFocus={(e) => {(e.currentTarget as HTMLElement).style.borderColor = '#0ea5e9'; (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 3px rgba(14, 165, 233, 0.1)'}}
                onBlur={(e) => {(e.currentTarget as HTMLElement).style.borderColor = '#e5e7eb'; (e.currentTarget as HTMLElement).style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)'}}
                className=""
              />
            </div>

            {/* Input: Contraseña */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                disabled={isLoading}
                style={{width: '100%', padding: '14px 16px', border: '2px solid #e5e7eb', borderRadius: '10px', backgroundColor: '#ffffff', color: '#111827', fontSize: '14px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', transition: 'all 0.3s ease'}}
                onFocus={(e) => {(e.currentTarget as HTMLElement).style.borderColor = '#0ea5e9'; (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 3px rgba(14, 165, 233, 0.1)'}}
                onBlur={(e) => {(e.currentTarget as HTMLElement).style.borderColor = '#e5e7eb'; (e.currentTarget as HTMLElement).style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)'}}
                className=""
              />
            </div>

            {/* Recordar contraseña + Olvidé */}
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', marginTop: '12px'}}>
              <label style={{display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: '#6b7280'}}>
                <input type="checkbox" style={{cursor: 'pointer'}} />
                <span>Recuerda mi contraseña</span>
              </label>
              <Link
                href="/auth/forgot-password"
                style={{color: '#667eea', textDecoration: 'none', fontWeight: '500', transition: 'color 0.3s'}}
                onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = '#764ba2'}
                onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = '#667eea'}
              >
                Olvidé mi contraseña
              </Link>
            </div>

            {/* Botón: Inicia sesión */}
            <button
              type="submit"
              disabled={isLoading}
              style={{width: '100%', padding: '14px 24px', fontSize: '16px', fontWeight: '600', color: '#ffffff', backgroundColor: '#0ea5e9', border: 'none', borderRadius: '10px', cursor: isLoading ? 'not-allowed' : 'pointer', boxShadow: '0 4px 12px rgba(14, 165, 233, 0.3)', transition: 'all 0.3s ease', opacity: isLoading ? 0.6 : 1}}
              onMouseEnter={(e) => !isLoading && ((e.currentTarget as HTMLElement).style.backgroundColor = '#0284c7')}
              onMouseLeave={(e) => !isLoading && ((e.currentTarget as HTMLElement).style.backgroundColor = '#0ea5e9')}
            >
              {isLoading ? 'Iniciando sesión...' : 'Inicia sesión'}
            </button>
          </form>

          {/* Divisor */}
          <div style={{display: 'flex', alignItems: 'center', gap: '16px', margin: '32px 0'}}>
            <div style={{flex: 1, height: '1px', backgroundColor: '#e5e7eb'}} />
            <span style={{color: '#9ca3af', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px'}}>O</span>
            <div style={{flex: 1, height: '1px', backgroundColor: '#e5e7eb'}} />
          </div>

          {/* Botón: Google OAuth */}
          <button
            onClick={handleGoogleLogin}
            disabled={isLoading}
            style={{width: '100%', padding: '10px 16px', fontSize: '13px', fontWeight: '500', color: '#374151', backgroundColor: '#ffffff', border: '2px solid #e5e7eb', borderRadius: '12px', cursor: isLoading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'all 0.3s ease', opacity: isLoading ? 0.6 : 1}}
            onMouseEnter={(e) => !isLoading && ((e.currentTarget as HTMLElement).style.backgroundColor = '#f9fafb')}
            onMouseLeave={(e) => !isLoading && ((e.currentTarget as HTMLElement).style.backgroundColor = '#ffffff')}
          >
            <svg style={{width: '16px', height: '16px'}} viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            {isLoading ? 'Conectando...' : 'Inicia sesión con Google'}
          </button>

          {/* Link a Sign Up */}
          <p style={{textAlign: 'center', color: '#6b7280', fontSize: '14px', marginTop: '24px'}}>
            ¿Sin cuenta?{' '}
            <Link
              href="/auth/signup"
              style={{color: '#667eea', fontWeight: '600', textDecoration: 'none', transition: 'color 0.3s'}}
              onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = '#764ba2'}
              onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = '#667eea'}
            >
              Crea una aquí
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
