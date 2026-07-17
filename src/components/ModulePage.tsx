'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ModulePageProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  actions?: React.ReactNode;
}

/**
 * ModulePage - Layout compartido para todas las páginas de módulos
 * Proporciona estructura consistente con Sidebar integrado
 */
export function ModulePage({ title, description, icon, children, actions }: ModulePageProps) {
  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-shrink-0 bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-indigo-500/10 border-b border-border/50 px-8 py-6"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="text-4xl">{icon}</div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">{title}</h1>
              <p className="text-muted-foreground mt-1">{description}</p>
            </div>
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="p-8"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
