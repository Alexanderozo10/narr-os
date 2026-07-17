/**
 * @file EventTypeIndicator.tsx
 * @description Visual indicator for event type/module
 * Shows icon, name and color for linked module events
 */

'use client';

import React from 'react';
import {
  MODULE_COLORS,
  MODULE_ICONS,
  MODULE_LABELS,
  MODULE_DESCRIPTIONS,
  LinkedModuleType,
} from '@/types';

interface EventTypeIndicatorProps {
  moduleType: LinkedModuleType | undefined;
  showLabel?: boolean;
  showDescription?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'badge' | 'chip' | 'inline';
}

export const EventTypeIndicator: React.FC<EventTypeIndicatorProps> = ({
  moduleType,
  showLabel = true,
  showDescription = false,
  size = 'md',
  variant = 'badge',
}) => {
  if (!moduleType) return null;

  const color = MODULE_COLORS[moduleType];
  const icon = MODULE_ICONS[moduleType];
  const label = MODULE_LABELS[moduleType];
  const description = MODULE_DESCRIPTIONS[moduleType];

  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-2',
    lg: 'text-base px-4 py-3',
  };

  const iconSizes = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  if (variant === 'inline') {
    return (
      <span className="inline-flex items-center gap-1">
        <span className={iconSizes[size]}>{icon}</span>
        {showLabel && <span className="font-medium">{label}</span>}
      </span>
    );
  }

  if (variant === 'chip') {
    return (
      <div
        className={`
          inline-flex items-center gap-2 rounded-full
          ${sizeClasses[size]}
          transition-all hover:scale-105
        `}
        style={{
          backgroundColor: color + '20',
          border: `1px solid ${color}`,
          color: color,
        }}
        title={showDescription ? description : label}
      >
        <span className={iconSizes[size]}>{icon}</span>
        {showLabel && <span className="font-medium">{label}</span>}
      </div>
    );
  }

  // Badge variant (default)
  return (
    <div
      className={`
        inline-flex items-center gap-2 rounded
        ${sizeClasses[size]}
        transition-all
      `}
      style={{
        backgroundColor: color + '33',
        border: `1px solid ${color}`,
        color: color,
      }}
      title={showDescription ? description : label}
    >
      <span className={iconSizes[size]}>{icon}</span>
      {showLabel && <span className="font-semibold">{label}</span>}
    </div>
  );
};

export default EventTypeIndicator;
