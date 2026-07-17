/**
 * @file LifeRadar.tsx
 * @description Widget exclusivo RADAR DE VIDA - Gráfico radar 8 ejes
 * Muestra balance en: Salud, Finanzas, Trabajo, Universidad, Productividad, Vida Personal, Relaciones, Bienestar
 * Se actualiza automáticamente con datos de los módulos
 */

'use client';

import { motion } from 'framer-motion';
import { Radar } from 'lucide-react';

interface LifeRadarData {
  health: number;
  finances: number;
  work: number;
  university: number;
  productivity: number;
  personalLife: number;
  relationships: number;
  wellness: number;
}

interface LifeRadarProps {
  data?: LifeRadarData;
  size?: number;
}

const AXES = [
  { key: 'health', label: '❤️ Salud', color: '#ef4444' },
  { key: 'productivity', label: '📈 Productividad', color: '#3b82f6' },
  { key: 'work', label: '💼 Trabajo', color: '#8b5cf6' },
  { key: 'finances', label: '💰 Finanzas', color: '#10b981' },
  { key: 'university', label: '🎓 Universidad', color: '#06b6d4' },
  { key: 'personalLife', label: '🏠 Vida Personal', color: '#f59e0b' },
  { key: 'relationships', label: '🤝 Relaciones', color: '#ec4899' },
  { key: 'wellness', label: '🧠 Bienestar', color: '#14b8a6' },
];

const calculateRadarPoints = (data: LifeRadarData, size: number) => {
  const radius = size / 2 - 40;
  const centerX = size / 2;
  const centerY = size / 2;
  const angleSlice = (Math.PI * 2) / AXES.length;

  const points = AXES.map((axis, i) => {
    const angle = angleSlice * i - Math.PI / 2;
    const value = (data[axis.key as keyof LifeRadarData] || 0) / 100;

    const x = centerX + radius * value * Math.cos(angle);
    const y = centerY + radius * value * Math.sin(angle);

    return { x, y, angle, value };
  });

  return { points, centerX, centerY, radius };
};

const drawGridLines = (size: number, levels: number) => {
  const centerX = size / 2;
  const centerY = size / 2;
  const maxRadius = size / 2 - 40;
  const lines = [];

  for (let level = 1; level <= levels; level++) {
    const radius = (maxRadius / levels) * level;
    lines.push({
      cx: centerX,
      cy: centerY,
      r: radius,
    });
  }

  return lines;
};

const drawAxisLines = (size: number) => {
  const centerX = size / 2;
  const centerY = size / 2;
  const radius = size / 2 - 40;
  const angleSlice = (Math.PI * 2) / AXES.length;
  const lines = [];

  for (let i = 0; i < AXES.length; i++) {
    const angle = angleSlice * i - Math.PI / 2;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);

    lines.push({
      x1: centerX,
      y1: centerY,
      x2: x,
      y2: y,
    });
  }

  return lines;
};

export function LifeRadar({
  data = {
    health: 75,
    finances: 80,
    work: 85,
    university: 70,
    productivity: 88,
    personalLife: 65,
    relationships: 78,
    wellness: 72,
  },
  size = 400,
}: LifeRadarProps) {
  const { points, centerX, centerY, radius } = calculateRadarPoints(data, size);
  const gridLines = drawGridLines(size, 5);
  const axisLines = drawAxisLines(size);

  // Crear path del polígono
  const polygonPath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  const radarVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  // Calcular promedio general
  const average = Math.round(
    (Object.values(data).reduce((a, b) => a + b, 0) / AXES.length)
  );

  // Determinar estado general
  const getStatus = (avg: number) => {
    if (avg >= 85) return { text: 'Excelente', emoji: '🔥', color: 'text-green-500' };
    if (avg >= 70) return { text: 'Muy Bien', emoji: '💪', color: 'text-blue-500' };
    if (avg >= 50) return { text: 'Regular', emoji: '⚖️', color: 'text-yellow-500' };
    return { text: 'Necesita Mejora', emoji: '📈', color: 'text-red-500' };
  };

  const status = getStatus(average);

  return (
    <motion.div variants={containerVariants} className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Radar className="w-5 h-5 text-primary" />
          <div>
            <h2 className="text-2xl font-bold text-foreground">Radar de Vida</h2>
            <p className="text-sm text-muted-foreground">Balance integral de tu vida</p>
          </div>
        </div>
        <div className="text-right">
          <p className={`text-4xl font-bold ${status.color}`}>{average}</p>
          <p className="text-sm text-muted-foreground">{status.text} {status.emoji}</p>
        </div>
      </div>

      {/* Radar Chart */}
      <motion.div
        variants={radarVariants}
        className="flex justify-center bg-gradient-to-br from-slate-700/10 to-slate-600/10 border border-slate-500/30 rounded-lg p-8"
      >
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {/* Grid circles */}
          {gridLines.map((line, i) => (
            <circle
              key={`grid-${i}`}
              cx={line.cx}
              cy={line.cy}
              r={line.r}
              fill="none"
              stroke="rgba(148, 163, 184, 0.2)"
              strokeWidth="1"
            />
          ))}

          {/* Axis lines */}
          {axisLines.map((line, i) => (
            <line
              key={`axis-${i}`}
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke="rgba(148, 163, 184, 0.1)"
              strokeWidth="1"
            />
          ))}

          {/* Background polygon (target) */}
          <path
            d={polygonPath}
            fill="rgba(59, 130, 246, 0.05)"
            stroke="rgba(59, 130, 246, 0.2)"
            strokeWidth="2"
          />

          {/* Data polygon */}
          <motion.path
            d={polygonPath}
            fill="rgba(59, 130, 246, 0.2)"
            stroke="rgb(59, 130, 246)"
            strokeWidth="3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          />

          {/* Axis labels */}
          {points.map((point, i) => {
            const labelDistance = radius + 50;
            const labelX = centerX + labelDistance * Math.cos(point.angle);
            const labelY = centerY + labelDistance * Math.sin(point.angle);

            return (
              <g key={`label-${i}`}>
                {/* Data point */}
                <motion.circle
                  cx={point.x}
                  cy={point.y}
                  r="4"
                  fill={AXES[i].color}
                  initial={{ r: 0 }}
                  animate={{ r: 4 }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                />

                {/* Axis label */}
                <text
                  x={labelX}
                  y={labelY}
                  textAnchor="middle"
                  dy="0.3em"
                  fill="currentColor"
                  className="text-xs font-semibold text-muted-foreground"
                >
                  {AXES[i].label}
                </text>
              </g>
            );
          })}

          {/* Center circle */}
          <circle cx={centerX} cy={centerY} r="3" fill="rgb(59, 130, 246)" />
        </svg>
      </motion.div>

      {/* Data Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {AXES.map((axis, i) => (
          <motion.div
            key={axis.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
            className="bg-gradient-to-br from-slate-700/10 to-slate-600/10 border border-slate-500/30 rounded-lg p-3 text-center"
          >
            <p className="text-sm font-bold text-foreground">
              {data[axis.key as keyof LifeRadarData]}
            </p>
            <p className="text-xs text-muted-foreground mt-1">{axis.label}</p>
            <div className="w-full bg-slate-700/30 rounded-full h-1 mt-2 overflow-hidden">
              <motion.div
                className="h-full transition-all"
                style={{ backgroundColor: axis.color }}
                initial={{ width: 0 }}
                animate={{
                  width: `${data[axis.key as keyof LifeRadarData]}%`,
                }}
                transition={{ delay: 0.2 + i * 0.05, duration: 0.8 }}
              ></motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Insights */}
      <div className="space-y-2 text-sm">
        <p className="font-semibold text-foreground">💡 Insights:</p>
        <ul className="text-muted-foreground space-y-1 text-xs">
          <li>• Tu vida está balanceada en {AXES.length} áreas clave</li>
          <li>• Áreas fuertes: {AXES.filter((a) => data[a.key as keyof LifeRadarData] >= 80)
            .map((a) => a.label.split(' ')[1])
            .join(', ') || 'Ninguna'}</li>
          <li>• Áreas para mejorar: {AXES.filter((a) => data[a.key as keyof LifeRadarData] < 70)
            .map((a) => a.label.split(' ')[1])
            .join(', ') || 'Ninguna'}</li>
        </ul>
      </div>
    </motion.div>
  );
}
