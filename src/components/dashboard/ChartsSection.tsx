/**
 * @file ChartsSection.tsx
 * @description Sección de GRÁFICAS - Visualizaciones de datos en tiempo real
 * Productividad semanal, Hábitos, Balance financiero, Distribución del tiempo, Life Score
 */

'use client';

import { motion } from 'framer-motion';
import { BarChart3 } from 'lucide-react';

interface ChartData {
  label: string;
  value: number;
  maxValue?: number;
}

interface ChartsSectionProps {
  weeklyProductivity?: ChartData[];
  weeklyHabits?: ChartData[];
  financialBalance?: ChartData[];
  timeDistribution?: ChartData[];
  lifeScoreTrend?: ChartData[];
}

// Mini Chart Component
const MiniBarChart = ({
  data,
  title,
  color = 'from-blue-500 to-cyan-500',
}: {
  data: ChartData[];
  title: string;
  color?: string;
}) => {
  const maxValue = Math.max(
    ...data.map((d) => d.maxValue || d.value),
    100
  );

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-bold text-foreground">{title}</h3>
      <div className="space-y-2">
        {data.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground w-12 truncate">{item.label}</span>
            <div className="flex-1 h-2 bg-slate-700/30 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(item.value / maxValue) * 100}%` }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className={`h-full bg-gradient-to-r ${color} rounded-full`}
              ></motion.div>
            </div>
            <span className="text-xs font-semibold text-foreground w-8 text-right">
              {Math.round(item.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Mini Pie Chart Component
const MiniPieChart = ({
  data,
  title,
}: {
  data: ChartData[];
  title: string;
}) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const colors = [
    'from-blue-500 to-cyan-500',
    'from-purple-500 to-pink-500',
    'from-orange-500 to-red-500',
    'from-green-500 to-emerald-500',
  ];

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-bold text-foreground">{title}</h3>
      <div className="flex items-center gap-4">
        {/* Pie segments */}
        <div className="relative w-24 h-24">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            {data.map((item, index) => {
              const startAngle = data
                .slice(0, index)
                .reduce((sum, d) => sum + (d.value / total) * 360, 0);
              const endAngle = startAngle + (item.value / total) * 360;

              const startRad = (startAngle * Math.PI) / 180;
              const endRad = (endAngle * Math.PI) / 180;

              const x1 = 50 + 30 * Math.cos(startRad);
              const y1 = 50 + 30 * Math.sin(startRad);
              const x2 = 50 + 30 * Math.cos(endRad);
              const y2 = 50 + 30 * Math.sin(endRad);

              const largeArc = endAngle - startAngle > 180 ? 1 : 0;

              const pathData = [
                `M 50 50`,
                `L ${x1} ${y1}`,
                `A 30 30 0 ${largeArc} 1 ${x2} ${y2}`,
                'Z',
              ].join(' ');

              const colorClass = colors[index % colors.length];
              const colorStops = colorClass.split(' ');
              const colorStart = colorStops[1];
              const colorEnd = colorStops[3];

              return (
                <motion.path
                  key={index}
                  d={pathData}
                  fill={`url(#gradient-${index})`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <defs>
                    <linearGradient
                      id={`gradient-${index}`}
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor={colorStart} />
                      <stop offset="100%" stopColor={colorEnd} />
                    </linearGradient>
                  </defs>
                </motion.path>
              );
            })}
          </svg>
        </div>

        {/* Legend */}
        <div className="space-y-1">
          {data.map((item, index) => (
            <div key={index} className="flex items-center gap-2 text-xs">
              <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${colors[index % colors.length]}`}></div>
              <span className="text-muted-foreground">
                {item.label} ({Math.round((item.value / total) * 100)}%)
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export function ChartsSection({
  weeklyProductivity = [
    { label: 'Lun', value: 12 },
    { label: 'Mar', value: 15 },
    { label: 'Mié', value: 10 },
    { label: 'Jue', value: 18 },
    { label: 'Vie', value: 16 },
    { label: 'Sáb', value: 8 },
    { label: 'Dom', value: 6 },
  ],
  weeklyHabits = [
    { label: 'Lun', value: 5 },
    { label: 'Mar', value: 6 },
    { label: 'Mié', value: 4 },
    { label: 'Jue', value: 6 },
    { label: 'Vie', value: 5 },
    { label: 'Sáb', value: 3 },
    { label: 'Dom', value: 2 },
  ],
  financialBalance = [
    { label: 'Ingresos', value: 2500 },
    { label: 'Gastos', value: 1800 },
  ],
  timeDistribution = [
    { label: 'Trabajo', value: 8 },
    { label: 'Descanso', value: 8 },
    { label: 'Personal', value: 5 },
    { label: 'Sueño', value: 3 },
  ],
  lifeScoreTrend = [
    { label: 'Lun', value: 85 },
    { label: 'Mar', value: 88 },
    { label: 'Mié', value: 82 },
    { label: 'Jue', value: 90 },
    { label: 'Vie', value: 92 },
    { label: 'Sáb', value: 78 },
    { label: 'Dom', value: 80 },
  ],
}: ChartsSectionProps) {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  return (
    <motion.div variants={containerVariants} className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-primary" />
        <h2 className="text-2xl font-bold text-foreground">Análisis y Gráficas</h2>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Productividad Semanal */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-blue-500/10 to-blue-400/10 border border-blue-400/30 rounded-lg p-6"
        >
          <MiniBarChart
            data={weeklyProductivity}
            title="Productividad Semanal"
            color="from-blue-500 to-cyan-500"
          />
        </motion.div>

        {/* Hábitos Semanales */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="bg-gradient-to-br from-purple-500/10 to-purple-400/10 border border-purple-400/30 rounded-lg p-6"
        >
          <MiniBarChart
            data={weeklyHabits}
            title="Hábitos Completados"
            color="from-purple-500 to-pink-500"
          />
        </motion.div>

        {/* Balance Financiero */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-green-500/10 to-green-400/10 border border-green-400/30 rounded-lg p-6"
        >
          <MiniBarChart
            data={financialBalance}
            title="Balance Financiero"
            color="from-green-500 to-emerald-500"
          />
        </motion.div>

        {/* Distribución del Tiempo */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="bg-gradient-to-br from-orange-500/10 to-orange-400/10 border border-orange-400/30 rounded-lg p-6"
        >
          <MiniPieChart data={timeDistribution} title="Distribución del Día" />
        </motion.div>

        {/* Life Score Trend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="md:col-span-2 bg-gradient-to-br from-cyan-500/10 to-cyan-400/10 border border-cyan-400/30 rounded-lg p-6"
        >
          <MiniBarChart
            data={lifeScoreTrend}
            title="Tendencia de Life Score"
            color="from-cyan-500 to-blue-500"
          />
        </motion.div>
      </div>

      {/* Note */}
      <div className="bg-slate-700/20 border border-slate-500/30 rounded-lg p-4 text-xs text-muted-foreground">
        <p>
          📊 <span className="font-semibold">Nota:</span> Las gráficas se actualizan automáticamente
          con tus datos. Estos son ejemplos de visualización. Los datos reales provienen de tus módulos.
        </p>
      </div>
    </motion.div>
  );
}
