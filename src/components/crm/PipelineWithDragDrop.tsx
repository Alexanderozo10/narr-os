/**
 * @file PipelineWithDragDrop.tsx
 * @description Pipeline Kanban con Drag & Drop
 */

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import type { Contact } from '@/services/crm/contactsService';

interface PipelineWithDragDropProps {
  contacts: Contact[];
  onStatusChange: (contactId: string, newStatus: Contact['status']) => Promise<void>;
}

const STATUS_OPTIONS: Array<{ value: Contact['status']; label: string; emoji: string }> = [
  { value: 'prospect', label: 'Prospecto', emoji: '🔵' },
  { value: 'contacted', label: 'Contactado', emoji: '🟡' },
  { value: 'meeting', label: 'Reunión', emoji: '🟠' },
  { value: 'proposal', label: 'Propuesta', emoji: '🟣' },
  { value: 'negotiation', label: 'Negociación', emoji: '🔴' },
  { value: 'won', label: 'Ganado', emoji: '🟢' },
  { value: 'lost', label: 'Perdido', emoji: '⚫' },
];

export function PipelineWithDragDrop({ contacts, onStatusChange }: PipelineWithDragDropProps) {
  const [draggedContact, setDraggedContact] = useState<Contact | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, contact: Contact) => {
    setDraggedContact(contact);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>, newStatus: Contact['status']) => {
    e.preventDefault();

    if (!draggedContact) return;
    if (draggedContact.status === newStatus) {
      setDraggedContact(null);
      return;
    }

    setIsUpdating(true);
    try {
      await onStatusChange(draggedContact.id, newStatus);
      console.log(`✅ Contacto movido a ${newStatus}`);
    } catch (error) {
      console.error('❌ Error al actualizar estado:', error);
    } finally {
      setIsUpdating(false);
      setDraggedContact(null);
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-foreground">🔄 Pipeline de Ventas (Drag & Drop)</h3>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 overflow-x-auto pb-4">
        {STATUS_OPTIONS.map((status) => {
          const contactsInStatus = contacts.filter((c) => c.status === status.value);

          return (
            <motion.div
              key={status.value}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-background border-2 border-border/30 rounded-lg p-4 min-h-[400px]"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, status.value)}
            >
              {/* Encabezado */}
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/20">
                <h4 className="font-semibold text-foreground flex items-center gap-2">
                  <span>{status.emoji}</span>
                  <span>{status.label}</span>
                </h4>
                <span className="text-xs bg-secondary-500/20 text-secondary-400 px-2 py-1 rounded-full font-bold">
                  {contactsInStatus.length}
                </span>
              </div>

              {/* Zona drop vacía */}
              {contactsInStatus.length === 0 && (
                <div className="flex items-center justify-center h-32 text-muted-foreground text-sm">
                  Drop aquí
                </div>
              )}

              {/* Contactos draggables */}
              <div className="space-y-2">
                {contactsInStatus.map((contact) => (
                  <motion.div
                    key={contact.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, contact)}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`p-3 rounded-lg border border-secondary-500/30 bg-secondary-500/10 cursor-move hover:border-secondary-500/50 transition-all ${
                      draggedContact?.id === contact.id ? 'opacity-50' : ''
                    } ${isUpdating ? 'pointer-events-none' : ''}`}
                  >
                    <p className="text-sm font-semibold text-foreground truncate">
                      👤 {contact.name}
                    </p>
                    {contact.company && (
                      <p className="text-xs text-muted-foreground truncate">
                        {contact.company}
                      </p>
                    )}
                    <div className="text-xs text-secondary-400 mt-1.5 flex items-center gap-1">
                      <span>↕️ Arrastra para mover</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      <p className="text-xs text-muted-foreground text-center">
        💡 Arrastra contactos entre columnas para cambiar su estado
      </p>
    </div>
  );
}
