/**
 * @file CalendarEventBadge.tsx
 * @description Small badge to display on calendar events showing module type
 */

'use client';

import React, { useState } from 'react';
import {
  MODULE_COLORS,
  MODULE_ICONS,
  MODULE_LABELS,
  MODULE_DESCRIPTIONS,
  LinkedModuleType,
} from '@/types';

interface CalendarEventBadgeProps {
  moduleType: LinkedModuleType | undefined;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  showTooltip?: boolean;
  onClick?: () => void;
  className?: string;
}

export const CalendarEventBadge: React.FC<CalendarEventBadgeProps> = ({
  moduleType,
  position = 'top-left',
  showTooltip = true,
  onClick,
  className = '',
}) => {
  const [showTip, setShowTip] = useState(false);

  if (!moduleType) return null;

  const color = MODULE_COLORS[moduleType];
  const icon = MODULE_ICONS[moduleType];
  const label = MODULE_LABELS[moduleType];
  const description = MODULE_DESCRIPTIONS[moduleType];

  const positionClasses = {
    'top-left': 'top-1 left-1',
    'top-right': 'top-1 right-1',
    'bottom-left': 'bottom-1 left-1',
    'bottom-right': 'bottom-1 right-1',
  };

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={() => setShowTip(true)}
      onMouseLeave={() => setShowTip(false)}
    >
      <button
        onClick={onClick}
        className={`
          absolute ${positionClasses[position]}
          flex items-center justify-center
          w-6 h-6 rounded-full
          text-xs font-bold
          shadow-md hover:shadow-lg
          transition-all hover:scale-110
          cursor-pointer z-10
        `}
        style={{
          backgroundColor: color,
          color: 'white',
          border: `2px solid rgba(255,255,255,0.8)`,
        }}
        title={showTooltip ? label : undefined}
      >
        <span className="text-xs">{icon}</span>
      </button>

      {/* Tooltip */}
      {showTip && showTooltip && (
        <div
          className="absolute z-50 px-2 py-1 text-xs font-medium rounded shadow-lg whitespace-nowrap bg-popover text-popover-foreground border border-border"
          style={{
            [position.includes('bottom') ? 'bottom' : 'top']: '-30px',
            [position.includes('right') ? 'right' : 'left']: '0',
            backgroundColor: color,
            color: 'white',
            border: 'none',
          }}
        >
          <div className="font-semibold">{label}</div>
          <div className="text-xs opacity-90">{description}</div>

          {/* Arrow */}
          <div
            className="absolute w-2 h-2"
            style={{
              [position.includes('bottom') ? 'top' : 'bottom']: '-4px',
              [position.includes('right') ? 'right' : 'left']: '6px',
              backgroundColor: color,
              transform: 'rotate(45deg)',
            }}
          />
        </div>
      )}
    </div>
  );
};

export default CalendarEventBadge;
