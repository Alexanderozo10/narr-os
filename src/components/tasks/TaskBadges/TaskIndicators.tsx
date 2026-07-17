'use client';

import { CheckCircle2, FileText, MessageCircle } from 'lucide-react';

interface TaskIndicatorsProps {
  subtasksDone?: number;
  subtasksTotal?: number;
  attachmentsCount?: number;
  commentsCount?: number;
  showZeros?: boolean;
}

/**
 * TaskIndicators Component
 * Muestra indicadores de subtareas, archivos y comentarios
 * Solo muestra si hay algo que mostrar
 */
export const TaskIndicators = ({
  subtasksDone = 0,
  subtasksTotal = 0,
  attachmentsCount = 0,
  commentsCount = 0,
  showZeros = false,
}: TaskIndicatorsProps) => {
  const indicators = [];

  // Subtasks
  if (subtasksTotal > 0) {
    const progress = subtasksTotal > 0 ? Math.round((subtasksDone / subtasksTotal) * 100) : 0;
    indicators.push(
      <div key="subtasks" className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
        <CheckCircle2 size={14} />
        <span className="font-medium">
          {subtasksDone}/{subtasksTotal}
        </span>
      </div>
    );
  }

  // Attachments
  if (attachmentsCount > 0 || showZeros) {
    indicators.push(
      <div key="attachments" className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
        <FileText size={14} />
        <span className="font-medium">{attachmentsCount}</span>
      </div>
    );
  }

  // Comments
  if (commentsCount > 0 || showZeros) {
    indicators.push(
      <div key="comments" className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
        <MessageCircle size={14} />
        <span className="font-medium">{commentsCount}</span>
      </div>
    );
  }

  if (indicators.length === 0) return null;

  return (
    <div className="flex items-center gap-3">
      {indicators}
    </div>
  );
};

export default TaskIndicators;
