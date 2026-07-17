/**
 * @file FollowupForm.tsx
 * @description Formulario para crear seguimientos en CRM
 */

'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Save, Loader } from 'lucide-react';
import { useCRM } from '@/hooks/useCRM';

interface FollowupFormProps {
  onSubmit: (data: {
    contactId: string;
    type: 'call' | 'email' | 'meeting' | 'other';
    nextFollowupDate: string;
    notes?: string;
    updateStatusTo?: 'prospect' | 'contacted' | 'meeting' | 'proposal' | 'negotiation' | 'won' | 'lost';
  }) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

const TYPE_OPTIONS = [
  { value: 'call', label: '📞 Llamada' },
  { value: 'email', label: '📧 Email' },
  { value: 'meeting', label: '👥 Reunión' },
  { value: 'other', label: '📝 Otro' },
];

const STATUS_OPTIONS = [
  { value: 'prospect', label: '🔵 Prospecto' },
  { value: 'contacted', label: '🟡 Contactado' },
  { value: 'meeting', label: '🟠 Reunión' },
  { value: 'proposal', label: '🟣 Propuesta' },
  { value: 'negotiation', label: '🔴 Negociación' },
  { value: 'won', label: '🟢 Ganado' },
  { value: 'lost', label: '⚫ Perdido' },
];

export function FollowupForm({ onSubmit, onClose, isLoading = false }: FollowupFormProps) {
  const { contacts, contactsLoading } = useCRM();
  const [formData, setFormData] = useState({
    contactId: '',
    type: 'call' as const,
    nextFollowupDate: new Date().toISOString().split('T')[0],
    notes: '',
    updateStatusTo: 'contacted' as const,
  });

  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Auto-select first contact if available
  useEffect(() => {
    if (contacts.length > 0 && !formData.contactId) {
      setFormData((prev) => ({ ...prev, contactId: contacts[0].id }));
    }
  }, [contacts, formData.contactId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    if (!formData.contactId) {
      setError('Debes seleccionar un contacto');
      setIsSubmitting(false);
      return;
    }

    if (!formData.nextFollowupDate) {
      setError('La fecha de seguimiento es requerida');
      setIsSubmitting(false);
      return;
    }

    try {
      console.log('📋 Enviando datos del formulario:', formData);
      await onSubmit(formData);
      console.log('✅ Seguimiento creado exitosamente');
      setIsSubmitting(false);
      onClose();
    } catch (err) {
      console.error('❌ Error en formulario:', err);
      setIsSubmitting(false);
      setError(err instanceof Error ? err.message : 'Error al crear seguimiento');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999] p-4" onClick={onClose}>
      <div
        className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
          <h2 className="text-xl font-bold text-foreground">Nuevo Seguimiento</h2>
          <button onClick={onClose} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Cliente */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Cliente *</label>
            {contactsLoading ? (
              <div className="flex items-center justify-center py-2">
                <Loader className="w-4 h-4 animate-spin text-blue-500" />
              </div>
            ) : contacts.length === 0 ? (
              <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-sm text-yellow-600 dark:text-yellow-400">
                No hay contactos creados. Crea uno primero.
              </div>
            ) : (
              <select
                value={formData.contactId}
                onChange={(e) => setFormData({ ...formData, contactId: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Selecciona un contacto</option>
                {contacts.map((contact) => (
                  <option key={contact.id} value={contact.id}>
                    {contact.name} {contact.company ? `(${contact.company})` : ''}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Tipo de Seguimiento */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Tipo de Seguimiento</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {TYPE_OPTIONS.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          {/* Próximo Seguimiento */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Próximo Seguimiento *</label>
            <input
              type="date"
              value={formData.nextFollowupDate}
              onChange={(e) => setFormData({ ...formData, nextFollowupDate: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Actualizar Estado del Cliente */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              📊 Actualizar estado del cliente a
            </label>
            <select
              value={formData.updateStatusTo}
              onChange={(e) => setFormData({ ...formData, updateStatusTo: e.target.value as any })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
            <p className="text-xs text-muted-foreground mt-1">
              El estado del cliente se actualizará automáticamente cuando completes este seguimiento
            </p>
          </div>

          {/* Notas */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Notas</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Detalles del seguimiento..."
              rows={4}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}

          <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-foreground hover:bg-slate-50 dark:hover:bg-slate-700 transition font-semibold"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting || contactsLoading}
              className="flex-1 px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition font-semibold flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  Guardando...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Guardar
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
