'use client';

import { ReactNode } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
  hint?: string;
}

/**
 * Unified Input component with validation and accessibility
 */
export const Input = ({
  label,
  error,
  icon,
  hint,
  id,
  className = '',
  ...props
}: InputProps) => {
  const inputId = id || `input-${Math.random()}`;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          {label}
          {props.required && <span className="text-error-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        {icon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-600 pointer-events-none">{icon}</div>}

        <input
          id={inputId}
          className={`w-full px-4 py-2 ${icon ? 'pl-10' : ''} rounded-lg border-2 transition-all duration-250 focus:outline-none dark:bg-slate-700 dark:text-white ${
            error
              ? 'border-error-500 focus:border-error-600 focus:ring-2 focus:ring-error-500/20'
              : 'border-slate-200 dark:border-slate-600 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20'
          } ${className}`}
          {...props}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
        />
      </div>

      {error && (
        <p id={`${inputId}-error`} className="mt-1 text-sm text-error-500 dark:text-error-400">
          {error}
        </p>
      )}

      {hint && !error && (
        <p id={`${inputId}-hint`} className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {hint}
        </p>
      )}
    </div>
  );
};

export default Input;
