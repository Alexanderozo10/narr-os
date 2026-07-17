/**
 * @file ContactDetailModal.tsx
 * @description Modal con detalles del contacto y opción para editar
 */

'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Edit2, Save, History } from 'lucide-react';
import type { Contact } from '@/services/crm/contactsService';
import { ActivityTimeline } from './ActivityTimeline';
import { activityService } from '@/services/crm/activityService';
import type { CRMActivity } from '@/types/crm';

interface ContactDetailModalProps {
  contact: Contact;
  onClose: () => void;
  onUpdate: (id: string, updates: Partial<Contact>) => Promise<void>;
  isLoading?: boolean;
}

const STATUS_OPTIONS = [
  { value: 'prospect', label: '🔵 Prospecto' },
  { value: 'contacted', label: '🟡 Contactado' },
  { value: 'meeting', label: '🟠 Reunión' },
  { value: 'proposal', label: '🟣 Propuesta' },
  { value: 'negotiation', label: '🔴 Negociación' },
  { value: 'won', label: '🟢 Ganado' },
  { value: 'lost', label: '⚫ Perdido' },
];

export function ContactDetailModal({ contact, onClose, onUpdate, isLoading = false }: ContactDetailModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'activity'>('details');
  const [formData, setFormData] = useState({
    name: contact.name,
    email: contact.email || '',
    phone: contact.phone || '',
    company: contact.company || '',
    status: contact.status,
    notes: contact.notes || '',
  });
  const [error, setError] = useState<string | null>(null);
  const [activities, setActivities] = useState<CRMActivity[]>([]);
  const [activitiesLoading, setActivitiesLoading] = useState(false);

  // Cargar actividades cuando se cambia a la tab
  useEffect(() => {
    if (activeTab === 'activity' && activities.length === 0) {
      loadActivities();
    }
  }, [activeTab]);

  const loadActivities = async () => {
    setActivitiesLoading(true);
    try {
      const data = await activityService.getActivitiesByClient(contact.id);
      setActivities(data || []);
    } catch (err) {
      console.error('Error loading activities:', err);
      setActivities([]);
    } finally {
      setActivitiesLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name.trim()) {
      setError('El nombre es requerido');
      return;
    }

    try {
      await onUpdate(contact.id, formData);
      setIsEditing(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al actualizar');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999] p-4" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 z-10">
          <h2 className="text-xl font-bold text-foreground">Detalles del Contacto</h2>
          <div className="flex items-center gap-2">
            {!isEditing && activeTab === 'details' && (
              <button
                onClick={() => setIsEditing(true)}
                className="p-1 hover:bg-blue-500/10 rounded transition"
                title="Editar"
              >
                <Edit2 className="w-5 h-5 text-blue-500" />
              </button>
            )}
            <button onClick={onClose} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="sticky top-[73px] flex gap-4 px-6 pt-4 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 z-9">
          <button
            onClick={() => setActiveTab('details')}
            className={`pb-3 px-2 font-semibold text-sm transition border-b-2 ${
              activeTab === 'details'
                ? 'border-blue-500 text-blue-500'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Detalles
          </button>
          <button
            onClick={() => setActiveTab('activity')}
            className={`pb-3 px-2 font-semibold text-sm transition border-b-2 flex items-center gap-2 ${
              activeTab === 'activity'
                ? 'border-blue-500 text-blue-500'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            <History className="w-4 h-4" />
            Historial
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'details' ? (
            <>
              {isEditing ? (
                <form onSubmit={handleSubmit} className="space-y-4">
              {/* Nombre */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Nombre *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Teléfono */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Teléfono</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Empresa */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Empresa</label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Estado */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Estado</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {STATUS_OPTIONS.map((status) => (
                    <option key={status.value} value={status.value}>
                      {status.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Notas */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Notas</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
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
                  onClick={() => setIsEditing(false)}
                  className="flex-1 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-foreground hover:bg-slate-50 dark:hover:bg-slate-700 transition font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50 transition font-semibold flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Guardar
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              {/* Nombre */}
              <div>
                <p className="text-xs text-muted-foreground mb-1">Nombre</p>
                <p className="text-lg font-semibold text-foreground">{contact.name}</p>
              </div>

              {/* Email */}
              {contact.email && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Email</p>
                  <p className="text-foreground">{contact.email}</p>
                </div>
              )}

              {/* Teléfono */}
              {contact.phone && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Teléfono</p>
                  <p className="text-foreground">{contact.phone}</p>
                </div>
              )}

              {/* Empresa */}
              {contact.company && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Empresa</p>
                  <p className="text-foreground">{contact.company}</p>
                </div>
              )}

              {/* Estado */}
              <div>
                <p className="text-xs text-muted-foreground mb-1">Estado</p>
                <div className="inline-block">
                  {STATUS_OPTIONS.find((s) => s.value === contact.status)?.label || contact.status}
                </div>
              </div>

              {/* Notas */}
              {contact.notes && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Notas</p>
                  <p className="text-foreground italic">{contact.notes}</p>
                </div>
              )}

              {/* Fechas */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-700 space-y-2 text-xs text-muted-foreground">
                <p>
                  📅 Creado: {new Date(contact.created_at).toLocaleDateString('es-ES')}
                </p>
                <p>
                  🔄 Actualizado: {new Date(contact.updated_at).toLocaleDateString('es-ES')}
                </p>
              </div>
            </div>
          )}
            </>
          ) : (
            <ActivityTimeline
              contactId={contact.id}
              activities={activities}
              isLoading={activitiesLoading}
            />
          )}
        </div>
      </motion.div>
    </div>
  );
}
