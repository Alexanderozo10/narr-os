'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Users, Loader, Trash2 } from 'lucide-react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ModulePage } from '@/components/ModulePage';
import { Card } from '@/components/ui/Card';
import { ContactForm } from '@/components/crm/ContactForm';
import { FollowupForm } from '@/components/crm/FollowupForm';
import { ContactDetailModal } from '@/components/crm/ContactDetailModal';
import { SearchAndFilter } from '@/components/crm/SearchAndFilter';
import { FollowupSearch } from '@/components/crm/FollowupSearch';
import { PipelineWithDragDrop } from '@/components/crm/PipelineWithDragDrop';
import { ReportsDashboard } from '@/components/crm/ReportsDashboard';
import { NotificationCenter } from '@/components/crm/NotificationCenter';
import { useCRM } from '@/hooks/useCRM';
import { useAuth } from '@/hooks/useAuth';
import { useNotifications } from '@/hooks/useNotifications';
import type { Contact } from '@/services/crm/contactsService';

export default function CRMPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'contacts' | 'followups' | 'pipeline' | 'stats'>('overview');
  const [showContactForm, setShowContactForm] = useState(false);
  const [showFollowupForm, setShowFollowupForm] = useState(false);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [filteredContacts, setFilteredContacts] = useState<Contact[]>([]);
  const [filteredFollowups, setFilteredFollowups] = useState<any[]>([]);

  const { user } = useAuth();
  const {
    contacts,
    followups,
    pendingFollowups,
    contactsLoading,
    followupsLoading,
    createContact,
    updateContact,
    createFollowup,
    deleteContact,
    completeFollowup,
    deleteFollowup,
    getSummary,
  } = useCRM();

  // Notificaciones (después de obtener contacts y followups)
  const { notifications, markAsRead, dismissNotification, stats } = useNotifications(contacts, followups);

  const summary = getSummary();
  const isLoading = contactsLoading || followupsLoading;

  const handleContactSubmit = async (data: any) => {
    try {
      if (!user?.id) {
        console.error('Usuario no autenticado');
        return;
      }

      const contactData = {
        name: data.name,
        email: data.email || undefined,
        phone: data.phone || undefined,
        company: data.company || undefined,
        status: data.status || 'prospect',
        notes: data.notes || undefined,
        user_id: user.id,
      };

      await createContact(contactData as any);
      setShowContactForm(false);
    } catch (error) {
      console.error('Error creating contact:', error);
    }
  };

  const handleFollowupSubmit = async (data: any) => {
    try {
      if (!user?.id) {
        console.error('❌ Usuario no autenticado');
        return;
      }

      if (!data.contactId) {
        console.error('❌ Contacto no seleccionado');
        return;
      }

      // Preparar datos del seguimiento
      const followupData = {
        contact_id: data.contactId,
        type: data.type || 'call',
        user_id: user.id,
        scheduled_date: data.nextFollowupDate,
        notes: data.notes || '',
        update_status_to: data.updateStatusTo, // Agregar estado a actualizar
      };

      console.log('📝 Enviando seguimiento:', followupData);
      const result = await createFollowup(followupData as any);
      console.log('✅ Seguimiento guardado:', result);

      // Actualizar estado del contacto si se especificó
      if (data.updateStatusTo) {
        console.log('🔄 Actualizando estado del contacto a:', data.updateStatusTo);
        await updateContact(data.contactId, { status: data.updateStatusTo });
        console.log('✅ Estado del contacto actualizado');
      }

      setShowFollowupForm(false);
    } catch (error) {
      console.error('❌ Error creating followup:', error);
      alert('Error al guardar seguimiento: ' + (error instanceof Error ? error.message : 'Error desconocido'));
    }
  };

  if (isLoading) {
    return (
      <ProtectedRoute>
        <ModulePage
          title="CRM"
          description="Gestiona clientes, oportunidades y relaciones comerciales"
          icon={<Users size={40} className="text-secondary-600 dark:text-secondary-400" />}
        >
          <div className="flex items-center justify-center h-96">
            <Loader className="w-8 h-8 animate-spin text-secondary-500" />
          </div>
        </ModulePage>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <ModulePage
        title="CRM"
        description="Gestiona clientes, oportunidades y relaciones comerciales"
        icon={<Users size={40} className="text-secondary-600 dark:text-secondary-400" />}
        actions={
          <div className="flex gap-2 flex-wrap items-center">
            <NotificationCenter
              notifications={notifications}
              onMarkAsRead={markAsRead}
              onDismiss={dismissNotification}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowContactForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-secondary-500/30 hover:bg-secondary-500/40 border border-secondary-500/40 text-secondary-300 rounded-lg transition-colors text-sm"
            >
              <Plus className="w-4 h-4" />
              Contacto
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowFollowupForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-secondary-500/30 hover:bg-secondary-500/40 border border-secondary-500/40 text-secondary-300 rounded-lg transition-colors text-sm"
            >
              <Plus className="w-4 h-4" />
              Seguimiento
            </motion.button>
          </div>
        }
      >
        {showContactForm && (
          <ContactForm
            onSubmit={handleContactSubmit}
            onClose={() => setShowContactForm(false)}
          />
        )}

        {showFollowupForm && (
          <FollowupForm
            onSubmit={handleFollowupSubmit}
            onClose={() => setShowFollowupForm(false)}
          />
        )}

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Card className="p-6 border-secondary-500/20 hover:border-secondary-500/40 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Clientes Activos</p>
                <p className="text-2xl font-bold text-secondary-600 dark:text-secondary-400 mt-1">
                  {summary.activeContacts}
                </p>
              </div>
              <div className="text-3xl">👥</div>
            </div>
            <p className="text-xs text-muted-foreground mt-3">Total: {summary.totalContacts}</p>
          </Card>

          <Card className="p-6 border-blue-500/20 hover:border-blue-500/40 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Prospectos</p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">
                  {summary.prospects}
                </p>
              </div>
              <div className="text-3xl">⚡</div>
            </div>
            <p className="text-xs text-muted-foreground mt-3">Leads: {summary.leads}</p>
          </Card>

          <Card className="p-6 border-green-500/20 hover:border-green-500/40 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Seguimientos</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">
                  {summary.pendingFollowups}
                </p>
              </div>
              <div className="text-3xl">📋</div>
            </div>
            <p className="text-xs text-muted-foreground mt-3">Próximos: {summary.upcomingFollowupsCount}</p>
          </Card>

          <Card className="p-6 border-purple-500/20 hover:border-purple-500/40 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Seguimientos</p>
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400 mt-1">
                  {summary.totalFollowups}
                </p>
              </div>
              <div className="text-3xl">📈</div>
            </div>
            <p className="text-xs text-muted-foreground mt-3">Activos: {summary.pendingFollowups}</p>
          </Card>
        </motion.div>

        <Card className="p-6 border-border/50">
          <div className="border-b border-border/30 mb-6">
            <div className="flex gap-6 overflow-x-auto">
              <button
                onClick={() => setActiveTab('overview')}
                className={`pb-3 px-2 font-semibold transition whitespace-nowrap ${
                  activeTab === 'overview'
                    ? 'border-b-2 border-secondary-500 text-secondary-600 dark:text-secondary-400'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                📊 Overview
              </button>
              <button
                onClick={() => setActiveTab('contacts')}
                className={`pb-3 px-2 font-semibold transition whitespace-nowrap ${
                  activeTab === 'contacts'
                    ? 'border-b-2 border-secondary-500 text-secondary-600 dark:text-secondary-400'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                👥 Contactos ({contacts.length})
              </button>
              <button
                onClick={() => setActiveTab('followups')}
                className={`pb-3 px-2 font-semibold transition whitespace-nowrap ${
                  activeTab === 'followups'
                    ? 'border-b-2 border-secondary-500 text-secondary-600 dark:text-secondary-400'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                📋 Seguimientos ({followups.length})
              </button>
              <button
                onClick={() => setActiveTab('pipeline')}
                className={`pb-3 px-2 font-semibold transition whitespace-nowrap ${
                  activeTab === 'pipeline'
                    ? 'border-b-2 border-secondary-500 text-secondary-600 dark:text-secondary-400'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                🔄 Pipeline
              </button>
              <button
                onClick={() => setActiveTab('stats')}
                className={`pb-3 px-2 font-semibold transition whitespace-nowrap ${
                  activeTab === 'stats'
                    ? 'border-b-2 border-secondary-500 text-secondary-600 dark:text-secondary-400'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                📊 Estadísticas
              </button>
            </div>
          </div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-96">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2">📊 Overview del CRM</h3>
                  <p className="text-muted-foreground text-sm">Resumen en vivo de tu pipeline de ventas</p>
                </div>

                {/* KPIs Principales */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-lg bg-background border border-blue-500/20">
                    <div className="text-xs text-muted-foreground mb-1">Total Contactos</div>
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{summary.totalContacts}</div>
                  </motion.div>

                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="p-4 rounded-lg bg-background border border-green-500/20">
                    <div className="text-xs text-muted-foreground mb-1">🟢 Ganados</div>
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                      {contacts.filter((c) => c.status === 'won').length}
                    </div>
                  </motion.div>

                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="p-4 rounded-lg bg-background border border-orange-500/20">
                    <div className="text-xs text-muted-foreground mb-1">⏳ Pendientes</div>
                    <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">{summary.pendingFollowups}</div>
                  </motion.div>

                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="p-4 rounded-lg bg-background border border-purple-500/20">
                    <div className="text-xs text-muted-foreground mb-1">📋 Seguimientos</div>
                    <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">{summary.totalFollowups}</div>
                  </motion.div>
                </div>

                {/* Pipeline por Estado */}
                <div className="p-6 rounded-lg bg-background border border-border/30">
                  <h4 className="font-bold text-foreground mb-4">🔄 Distribución por Estado</h4>
                  <div className="space-y-3">
                    {['prospect', 'contacted', 'meeting', 'proposal', 'negotiation', 'won', 'lost'].map((status) => {
                      const count = contacts.filter((c) => c.status === status).length;
                      const percentage = summary.totalContacts > 0 ? (count / summary.totalContacts) * 100 : 0;
                      const statusEmojis: Record<string, string> = {
                        prospect: '🔵',
                        contacted: '🟡',
                        meeting: '🟠',
                        proposal: '🟣',
                        negotiation: '🔴',
                        won: '🟢',
                        lost: '⚫',
                      };

                      return (
                        <div key={status} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span>{statusEmojis[status]}</span>
                            <span className="text-sm font-medium text-foreground capitalize">{status}</span>
                          </div>
                          <div className="flex-1 mx-4">
                            <div className="h-2 bg-border/30 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${percentage}%` }}
                                transition={{ duration: 0.5 }}
                                className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                              />
                            </div>
                          </div>
                          <div className="text-sm font-semibold text-muted-foreground min-w-[50px] text-right">
                            {count} ({percentage.toFixed(0)}%)
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Estadísticas de Seguimientos */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-background border border-border/30">
                    <div className="text-sm font-semibold text-foreground mb-2">✅ Completados</div>
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {followups.filter((f) => f.completed).length}
                    </div>
                  </div>
                  <div className="p-4 rounded-lg bg-background border border-border/30">
                    <div className="text-sm font-semibold text-foreground mb-2">⏳ Por Completar</div>
                    <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                      {followups.filter((f) => !f.completed).length}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'contacts' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-foreground">👥 Contactos ({contacts.length})</h3>
                </div>

                {contacts.length === 0 ? (
                  <div className="p-6 border-2 border-dashed border-border/50 rounded-lg text-center">
                    <p className="text-sm text-muted-foreground mb-3">No hay contactos aún. ¡Crea uno para comenzar!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Buscador y Filtros */}
                    <SearchAndFilter contacts={contacts} onFiltered={setFilteredContacts} />

                    {/* Lista de Contactos */}
                    {filteredContacts.length === 0 ? (
                      <div className="p-6 border-2 border-dashed border-border/50 rounded-lg text-center">
                        <p className="text-sm text-muted-foreground">No se encontraron contactos con los filtros seleccionados</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {filteredContacts.map((contact) => {
                          const statusLabels: Record<string, { emoji: string; color: string }> = {
                            prospect: { emoji: '🔵', color: 'bg-blue-500/20 text-blue-600 dark:text-blue-400' },
                            contacted: { emoji: '🟡', color: 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400' },
                            meeting: { emoji: '🟠', color: 'bg-orange-500/20 text-orange-600 dark:text-orange-400' },
                            proposal: { emoji: '🟣', color: 'bg-purple-500/20 text-purple-600 dark:text-purple-400' },
                            negotiation: { emoji: '🔴', color: 'bg-red-500/20 text-red-600 dark:text-red-400' },
                            won: { emoji: '🟢', color: 'bg-green-500/20 text-green-600 dark:text-green-400' },
                            lost: { emoji: '⚫', color: 'bg-gray-500/20 text-gray-600 dark:text-gray-400' },
                          };

                          const statusInfo = statusLabels[contact.status] || statusLabels.prospect;

                          return (
                            <div
                              key={contact.id}
                              className="p-4 rounded-lg bg-background border border-border/30 hover:border-border/50 transition-colors flex items-center justify-between"
                            >
                              <div className="flex-1 cursor-pointer" onClick={() => setSelectedContact(contact)}>
                                <button className="font-semibold text-foreground hover:text-blue-600 dark:hover:text-blue-400 transition text-left">
                                  👤 {contact.name}
                                </button>
                                {contact.email && <p className="text-sm text-muted-foreground">{contact.email}</p>}
                                {contact.company && (
                                  <p className="text-xs text-muted-foreground mt-1">📍 {contact.company}</p>
                                )}
                              </div>
                              <div className="flex items-center gap-3">
                                <span className={`text-xs px-3 py-1 rounded-full font-semibold ${statusInfo.color}`}>
                                  {statusInfo.emoji} {contact.status}
                                </span>
                                <button
                                  onClick={() => deleteContact(contact.id)}
                                  className="p-2 hover:bg-red-500/10 rounded transition"
                                  title="Eliminar contacto"
                                >
                                  <Trash2 className="w-4 h-4 text-red-500" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'followups' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-foreground">📋 Seguimientos ({followups.length})</h3>
                {followups.length === 0 ? (
                  <div className="p-6 border-2 border-dashed border-border/50 rounded-lg text-center">
                    <p className="text-sm text-muted-foreground mb-3">No hay seguimientos aún. ¡Crea uno para comenzar!</p>
                  </div>
                ) : (
                  <>
                    <FollowupSearch
                      followups={followups}
                      contacts={contacts}
                      onFiltered={setFilteredFollowups}
                    />
                    <div className="space-y-3">
                      {filteredFollowups.map((followup) => {
                      const contact = contacts.find((c) => c.id === (followup.contact_id || (followup as any).client_id));
                      return (
                        <motion.div
                          key={followup.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-4 rounded-lg bg-background border border-border/30 hover:border-border/50 transition-colors"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              {/* Nombre del contacto y empresa */}
                              <div className="mb-2">
                                <button
                                  onClick={() => contact && setSelectedContact(contact)}
                                  className="font-semibold text-foreground hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer text-left"
                                >
                                  👤 {contact?.name || 'Contacto no encontrado'}
                                </button>
                                {contact?.company && (
                                  <p className="text-xs text-muted-foreground">
                                    🏢 {contact.company}
                                  </p>
                                )}
                              </div>

                              {/* Tipo y estado */}
                              <div className="flex items-center gap-2 mb-2">
                                <span className={`text-xs px-2 py-1 rounded font-semibold ${
                                  followup.completed
                                    ? 'bg-green-500/20 text-green-600 dark:text-green-400'
                                    : 'bg-blue-500/20 text-blue-600 dark:text-blue-400'
                                }`}>
                                  {followup.type}
                                </span>
                                <span className={`text-xs px-2 py-1 rounded font-semibold ${
                                  followup.completed
                                    ? 'bg-green-500/20 text-green-600 dark:text-green-400'
                                    : 'bg-orange-500/20 text-orange-600 dark:text-orange-400'
                                }`}>
                                  {followup.completed ? '✅ Completado' : '⏳ Pendiente'}
                                </span>
                              </div>

                              {/* Fecha */}
                              <p className="text-sm text-muted-foreground mb-1">
                                📅 {new Date(followup.scheduled_date).toLocaleDateString('es-ES', {
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric'
                                })}
                              </p>

                              {/* Notas */}
                              {followup.notes && (
                                <p className="text-sm text-foreground italic">"{followup.notes}"</p>
                              )}
                            </div>
                          <div className="flex items-center gap-2 ml-4">
                            {!followup.completed && (
                              <button
                                onClick={() => completeFollowup(followup.id)}
                                className="p-2 hover:bg-green-500/10 rounded transition"
                                title="Marcar como completado"
                              >
                                <span className="text-lg">✅</span>
                              </button>
                            )}
                            <button
                              onClick={() => deleteFollowup(followup.id)}
                              className="p-2 hover:bg-red-500/10 rounded transition"
                              title="Eliminar seguimiento"
                            >
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                      );
                    })}
                    </div>
                  </>
                )}
              </div>
            )}

            {activeTab === 'pipeline' && (
              <PipelineWithDragDrop
                contacts={contacts}
                onStatusChange={async (contactId, newStatus) => {
                  await updateContact(contactId, { status: newStatus });
                }}
              />
            )}

            {activeTab === 'stats' && (
              <ReportsDashboard
                contacts={contacts}
                followups={followups}
              />
            )}
          </motion.div>
        </Card>

        {/* Modal de detalles del contacto */}
        {selectedContact && (
          <ContactDetailModal
            contact={selectedContact}
            onClose={() => setSelectedContact(null)}
            onUpdate={async (id, updates) => {
              await updateContact(id, updates);
            }}
            isLoading={false}
          />
        )}
      </ModulePage>
    </ProtectedRoute>
  );
}
