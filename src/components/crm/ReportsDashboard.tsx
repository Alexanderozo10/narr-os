/**
 * @file ReportsDashboard.tsx
 * @description Dashboard de reportes con gráficos y métricas
 */

'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { Card } from '@/components/ui/Card';
import { reportsService } from '@/services/crm/reportsService';
import type { Contact } from '@/services/crm/contactsService';
import type { CRMFollowup } from '@/types/crm';

interface ReportsDashboardProps {
  contacts: Contact[];
  followups: CRMFollowup[];
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#6b7280'];

export function ReportsDashboard({ contacts, followups }: ReportsDashboardProps) {
  const metrics = useMemo(() => ({
    conversion: reportsService.getConversionMetrics(contacts),
    timeInStage: reportsService.getTimeInStage(contacts, 
      ['prospect', 'contacted', 'meeting', 'proposal', 'negotiation', 'won', 'lost']
    ),
    trends: reportsService.getMonthlyTrends(contacts),
    summary: reportsService.getExecutiveSummary(contacts, followups),
  }), [contacts, followups]);

  const stageLabels: Record<string, string> = {
    prospect: '🔵 Prospecto',
    contacted: '🟡 Contactado',
    meeting: '🟠 Reunión',
    proposal: '🟣 Propuesta',
    negotiation: '🔴 Negociación',
    won: '🟢 Ganado',
    lost: '⚫ Perdido',
  };

  // Mapear datos para gráficos con etiquetas en español
  const conversionData = metrics.conversion.stages.map(stage => ({
    ...stage,
    stageLabel: stageLabels[stage.stage] || stage.stage,
  }));

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-lg bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/20"
        >
          <p className="text-xs text-muted-foreground">Total de Contactos</p>
          <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-2">
            {metrics.summary.totalContacts}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-4 rounded-lg bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20"
        >
          <p className="text-xs text-muted-foreground">Tasa de Conversión</p>
          <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">
            {metrics.summary.conversionRate}%
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-4 rounded-lg bg-gradient-to-br from-orange-500/10 to-orange-500/5 border border-orange-500/20"
        >
          <p className="text-xs text-muted-foreground">Ganados (Este Mes)</p>
          <p className="text-3xl font-bold text-orange-600 dark:text-orange-400 mt-2">
            {metrics.summary.wonThisMonth}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-4 rounded-lg bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20"
        >
          <p className="text-xs text-muted-foreground">Seguimientos Pendientes</p>
          <p className="text-3xl font-bold text-purple-600 dark:text-purple-400 mt-2">
            {metrics.summary.pendingFollowups}
          </p>
        </motion.div>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Conversión por Etapa */}
        <Card className="p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">📊 Conversión por Etapa</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={conversionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="stageLabel" angle={-45} textAnchor="end" height={80} />
              <YAxis label={{ value: 'Cantidad', angle: -90, position: 'insideLeft' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#f3f4f6' }}
                formatter={(value) => [`${value} contactos`, 'Cantidad']}
              />
              <Bar dataKey="count" fill="#3b82f6" name="Cantidad" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Distribución Actual */}
        <Card className="p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">🔄 Distribución Actual</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={conversionData.filter(s => s.count > 0)}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.stageLabel}: ${entry.percentage.toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {conversionData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#f3f4f6' }}
                formatter={(value) => `${value} contactos`}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Tendencias Mensuales */}
        <Card className="p-6 lg:col-span-2">
          <h3 className="text-lg font-bold text-foreground mb-4">📈 Tendencias Últimos 6 Meses</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={metrics.trends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="month" 
                label={{ value: 'Mes', position: 'insideBottomRight', offset: -5 }}
              />
              <YAxis 
                label={{ value: 'Cantidad', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#f3f4f6' }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="converted"
                stroke="#10b981"
                strokeWidth={2}
                name="✅ Ganados"
                connectNulls
              />
              <Line
                type="monotone"
                dataKey="lost"
                stroke="#ef4444"
                strokeWidth={2}
                name="❌ Perdidos"
                connectNulls
              />
              <Line
                type="monotone"
                dataKey="inProgress"
                stroke="#f59e0b"
                strokeWidth={2}
                name="⏳ En Progreso"
                connectNulls
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Tiempo en Etapas */}
      <Card className="p-6">
        <h3 className="text-lg font-bold text-foreground mb-4">⏱️ Días Promedio por Etapa</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.entries(metrics.timeInStage).map(([stage, days]) => (
            <div
              key={stage}
              className="p-3 rounded-lg bg-background border border-border/30"
            >
              <p className="text-sm text-muted-foreground mb-1">
                {stageLabels[stage] || stage}
              </p>
              <p className="text-2xl font-bold text-foreground">{days} días</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
