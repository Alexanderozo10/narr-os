/**
 * @file auth/signup/page.tsx
 * @description Página de registro de NARR OS.
 * Permite a nuevos usuarios crear una cuenta con email/password o Google OAuth.
 *
 * Features:
 * - Registro con email/password
 * - Registro con Google OAuth
 * - Validación de contraseñas
 * - Términos de servicio
 * - Link a login
 */

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/Card';

/**
 * Página de Sign Up
 *
 * Permite registro de nuevos usuarios.
 * Después del registro exitoso, usuario es redirigido a login
 * (algunos usuarios necesitan confirmar email primero).
 */
export default function SignupPage() {
  const router = useRouter();
  const { signUpWithEmail, signInWithGoogle, error, isLoading, clearError } = useAuth();

  // Estado del formulario
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  /**
   * Validar contraseña
   */
  const validatePassword = (pwd: string): string | null => {
    if (pwd.length < 8) {
      return 'La contraseña debe tener al menos 8 caracteres';
    }
    if (!/[A-Z]/.test(pwd)) {
      return 'Debe contener al menos una mayúscula';
    }
    if (!/[0-9]/.test(pwd)) {
      return 'Debe contener al menos un número';
    }
    return null;
  };

  /**
   * Manejar submit del formulario
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSuccessMessage(null);

    // Validaciones
    if (!fullName || !email || !password || !confirmPassword) {
      setFormError('Todos los campos son requeridos');
      return;
    }

    if (!agreeTerms) {
      setFormError('Debes aceptar los términos de servicio');
      return;
    }

    if (password !== confirmPassword) {
      setFormError('Las contraseñas no coinciden');
      return;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      setFormError(passwordError);
      return;
    }

    try {
      await signUpWithEmail(email, password, fullName);
      setSuccessMessage('¡Cuenta creada! Revisa tu email para confirmar.');

      // Redirigir a login después de un tiempo
      setTimeout(() => {
        router.push('/auth/login');
      }, 2000);
    } catch (err) {
      // Error manejado por el hook
      console.error('Signup error:', err);
    }
  };

  /**
   * Manejar login con Google
   */
  const handleGoogleSignup = async () => {
    setFormError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      console.error('Google signup error:', err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4 py-8">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="text-center mb-4">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
              NARR OS
            </h1>
          </div>
          <CardTitle className="text-2xl">Crea tu cuenta</CardTitle>
          <p className="text-gray-600 text-sm mt-2">Únete a NARR OS hoy</p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Mostrar errores */}
          {(formError || error) && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-700 text-sm">{formError || error}</p>
              {error && (
                <button
                  onClick={clearError}
                  className="text-red-600 text-xs mt-2 hover:underline"
                >
                  Descartar
                </button>
              )}
            </div>
          )}

          {/* Mostrar éxito */}
          {successMessage && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-green-700 text-sm">{successMessage}</p>
            </div>
          )}

          {/* Formulario de registro */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Input: Nombre completo */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                Nombre completo
              </label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Juan García"
                disabled={isLoading}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all disabled:bg-gray-100"
              />
            </div>

            {/* Input: Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                disabled={isLoading}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all disabled:bg-gray-100"
              />
            </div>

            {/* Input: Contraseña */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mín. 8 caracteres"
                disabled={isLoading}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all disabled:bg-gray-100"
              />
              <p className="text-xs text-gray-500 mt-1">Mínimo 8 caracteres, 1 mayúscula, 1 número</p>
            </div>

            {/* Input: Confirmar contraseña */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                Confirmar contraseña
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repite la contraseña"
                disabled={isLoading}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all disabled:bg-gray-100"
              />
            </div>

            {/* Checkbox: Términos */}
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                disabled={isLoading}
                className="mt-1"
              />
              <span className="text-sm text-gray-600">
                Acepto los{' '}
                <a href="#" className="text-primary-600 hover:underline">
                  Términos de Servicio
                </a>{' '}
                y la{' '}
                <a href="#" className="text-primary-600 hover:underline">
                  Política de Privacidad
                </a>
              </span>
            </label>

            {/* Botón: Crear cuenta */}
            <Button type="submit" disabled={isLoading} className="w-full" size="lg">
              {isLoading ? 'Creando cuenta...' : 'Crear cuenta'}
            </Button>
          </form>

          {/* Divisor */}
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-gray-500 text-sm">O</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Botón: Google */}
          <Button
            onClick={handleGoogleSignup}
            disabled={isLoading}
            variant="outline"
            className="w-full"
            size="lg"
          >
            Registrarse con Google
          </Button>

          {/* Link a Login */}
          <p className="text-center text-gray-600 text-sm">
            ¿Ya tienes cuenta?{' '}
            <Link href="/auth/login" className="text-primary-600 hover:text-primary-700 font-medium">
              Inicia sesión
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
