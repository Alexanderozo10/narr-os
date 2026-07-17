/**
 * @file LoadingSpinner.tsx
 * @description Componente de spinner de carga reutilizable.
 * Usado en pantalla de splash y mientras se verifica autenticación.
 */

'use client';

interface ILoadingSpinnerProps {
  /**
   * Texto a mostrar debajo del spinner (opcional)
   */
  text?: string;
  /**
   * Tamaño del spinner: 'sm' | 'md' | 'lg'
   * Default: 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * Color del spinner
   * Default: '#0ea5e9' (primary)
   */
  color?: string;
}

/**
 * LoadingSpinner Component
 *
 * Muestra un spinner de carga centrado.
 *
 * Uso:
 * ```tsx
 * <LoadingSpinner text="Cargando..." size="lg" />
 * ```
 */
export function LoadingSpinner({
  text = 'Cargando...',
  size = 'md',
  color = '#0ea5e9',
}: ILoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        {/* Spinner animado */}
        <div className={`${sizeClasses[size]} mx-auto mb-4`}>
          <div
            className="rounded-full border-4 border-gray-200 border-t-current animate-spin"
            style={{ borderTopColor: color }}
          />
        </div>

        {/* Texto de carga */}
        {text && <p className={`${textSizeClasses[size]} text-gray-600`}>{text}</p>}
      </div>
    </div>
  );
}
