/**
 * @file CompletionPercentage.tsx
 * @description Componente de porcentaje de completitud animado con círculo progresivo
 *
 * Muestra el progreso de un hábito con una animación circular fluida.
 * Soporta diferentes tamaños y colores personalizados.
 */

'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export interface CompletionPercentageProps {
  /** Porcentaje de completitud (0-100) */
  percentage: number;
  /** Tamaño del círculo en píxeles */
  size?: number;
  /** Color del círculo progresivo (hex) */
  color?: string;
  /** Color de fondo (hex) */
  backgroundColor?: string;
  /** Mostrar animación al montar */
  animate?: boolean;
  /** Duración de la animación en segundos */
  animationDuration?: number;
  /** Texto adicional debajo del porcentaje */
  label?: string;
  /** Grosor del trazo */
  strokeWidth?: number;
}

/**
 * CompletionPercentage - Círculo animado de progreso
 *
 * @example
 * <CompletionPercentage
 *   percentage={75}
 *   size={200}
 *   color="#10b981"
 *   label="Completitud"
 * />
 */
export function CompletionPercentage({
  percentage,
  size = 150,
  color = '#10b981',
  backgroundColor = '#e5e7eb',
  animate = true,
  animationDuration = 1.5,
  label,
  strokeWidth = 8,
}: CompletionPercentageProps) {
  const [displayPercentage, setDisplayPercentage] = useState(0);

  // Animar el número del porcentaje
  useEffect(() => {
    if (!animate) {
      setDisplayPercentage(percentage);
      return;
    }

    let current = 0;
    const target = Math.min(percentage, 100);
    const increment = target / (animationDuration * 60); // 60fps

    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setDisplayPercentage(target);
        clearInterval(interval);
      } else {
        setDisplayPercentage(Math.round(current));
      }
    }, 1000 / 60);

    return () => clearInterval(interval);
  }, [percentage, animate, animationDuration]);

  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (displayPercentage / 100) * circumference;

  const centerX = size / 2;
  const centerY = size / 2;

  return (
    <motion.div
      className="flex flex-col items-center justify-center"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          {/* Círculo de fondo */}
          <circle
            cx={centerX}
            cy={centerY}
            r={radius}
            fill="none"
            stroke={backgroundColor}
            strokeWidth={strokeWidth}
          />

          {/* Círculo de progreso animado */}
          <motion.circle
            cx={centerX}
            cy={centerY}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{
              duration: animationDuration,
              ease: 'easeOut',
            }}
            strokeLinecap="round"
          />
        </svg>

        {/* Contenido central */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            className="text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <motion.span
              className="text-4xl font-bold"
              style={{
                background: `linear-gradient(135deg, ${color}, #10b981)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {displayPercentage}
            </motion.span>
            <span className="text-2xl font-bold text-gray-400 ml-1">%</span>
          </motion.div>
        </div>
      </div>

      {label && (
        <motion.p
          className="mt-6 text-center text-sm font-semibold text-gray-600 dark:text-gray-400"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {label}
        </motion.p>
      )}
    </motion.div>
  );
}
