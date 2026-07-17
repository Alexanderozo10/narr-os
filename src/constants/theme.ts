/**
 * Centralized theme constants for NARR OS
 * Used alongside Tailwind CSS for consistent design system
 */

export const THEME = {
  colors: {
    primary: '#0ea5e9',
    secondary: '#a855f7',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',

    dark: {
      bg: '#0f172a',
      surface: '#1e293b',
      border: '#334155',
      text: '#f1f5f9',
      textSecondary: '#94a3b8',
    },

    light: {
      bg: '#ffffff',
      surface: '#f8fafc',
      border: '#e2e8f0',
      text: '#0f172a',
      textSecondary: '#64748b',
    },
  },

  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px',
    '3xl': '64px',
  },

  borderRadius: {
    xs: '4px',
    sm: '6px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    '2xl': '20px',
  },

  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
  },

  transitions: {
    fast: '150ms',
    normal: '250ms',
    slow: '350ms',
  },
} as const;

// Module colors for consistent module theming
export const MODULE_COLORS = {
  tasks: 'from-blue-500 to-blue-600',
  finances: 'from-green-500 to-green-600',
  habits: 'from-red-500 to-red-600',
  calendar: 'from-indigo-500 to-indigo-600',
  crm: 'from-purple-500 to-purple-600',
  university: 'from-pink-500 to-pink-600',
  'knowledge-hub': 'from-cyan-500 to-cyan-600',
  gamification: 'from-amber-500 to-amber-600',
  ia: 'from-purple-500 to-purple-600',
} as const;

// Animation presets
export const ANIMATION = {
  pageTransition: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.3 },
  },

  cardEnter: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.3 },
  },

  cardHover: {
    whileHover: { y: -4 },
    transition: { duration: 0.2 },
  },

  staggerContainer: {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  },

  staggerItem: {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.3 },
  },
} as const;
