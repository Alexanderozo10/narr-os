/**
 * @file PageHeader.tsx
 * @description Encabezado reutilizable para páginas de módulos.
 */

'use client';

import { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
  breadcrumbs?: Breadcrumb[];
}

/**
 * PageHeader - Encabezado consistente para páginas
 */
export function PageHeader({
  title,
  description,
  icon,
  action,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <div className="mb-8">
      {/* Breadcrumbs */}
      {breadcrumbs && (
        <div className="flex items-center gap-2 mb-4">
          <a href="/dashboard" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600">
            Dashboard
          </a>
          {breadcrumbs.map((crumb, index) => (
            <div key={index} className="flex items-center gap-2">
              <ChevronRight size={16} className="text-gray-400 dark:text-gray-600" />
              {crumb.href ? (
                <a href={crumb.href} className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600">
                  {crumb.label}
                </a>
              ) : (
                <span className="text-sm text-gray-900 dark:text-white font-medium">{crumb.label}</span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4">
          {icon && <div className="text-4xl">{icon}</div>}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{title}</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2 max-w-2xl">{description}</p>
          </div>
        </div>
        {action && <div>{action}</div>}
      </div>
    </div>
  );
}
