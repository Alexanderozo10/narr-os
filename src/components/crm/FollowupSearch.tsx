/**
 * @file FollowupSearch.tsx
 * @description Búsqueda y filtrado de seguimientos por contacto
 */

'use client';

import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import type { CRMFollowup } from '@/types/crm';
import type { Contact } from '@/services/crm/contactsService';

interface FollowupSearchProps {
  followups: CRMFollowup[];
  contacts: Contact[];
  onFiltered: (filtered: CRMFollowup[]) => void;
}

export function FollowupSearch({ followups, contacts, onFiltered }: FollowupSearchProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'completed'>('all');

  // Crear mapa de contactos para búsqueda rápida
  const contactMap = new Map(contacts.map(c => [c.id, c]));

  useEffect(() => {
    onFiltered(followups);
  }, []);

  const filtered = followups.filter(followup => {
    const contact = contactMap.get(followup.contact_id);
    const contactName = contact?.name.toLowerCase() || '';
    
    // Filtro de búsqueda
    const matchesSearch =
      searchQuery === '' ||
      contactName.includes(searchQuery.toLowerCase()) ||
      followup.type.toLowerCase().includes(searchQuery.toLowerCase());

    // Filtro de estado
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'pending' && !followup.completed) ||
      (statusFilter === 'completed' && followup.completed);

    return matchesSearch && matchesStatus;
  });

  const handleSearch = (value: string) => {
    setSearchQuery(value);
  };

  // Actualizar filtros
  useEffect(() => {
    onFiltered(filtered);
  }, [searchQuery, statusFilter, followups.length]);

  const pendingCount = followups.filter(f => !f.completed).length;
  const completedCount = followups.filter(f => f.completed).length;

  return (
    <div className="space-y-4">
      {/* Buscador */}
      <div className="relative">
        <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Buscar por nombre del contacto o tipo..."
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full pl-10 pr-10 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {searchQuery && (
          <button
            onClick={() => handleSearch('')}
            className="absolute right-3 top-3 p-0.5 hover:bg-slate-200 dark:hover:bg-slate-600 rounded"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        )}
      </div>

      {/* Filtros por Estado */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setStatusFilter('all')}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
            statusFilter === 'all'
              ? 'bg-blue-500 text-white'
              : 'bg-slate-200 dark:bg-slate-700 text-foreground hover:bg-slate-300 dark:hover:bg-slate-600'
          }`}
        >
          📋 Todos ({followups.length})
        </button>
        <button
          onClick={() => setStatusFilter('pending')}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
            statusFilter === 'pending'
              ? 'bg-blue-500 text-white'
              : 'bg-slate-200 dark:bg-slate-700 text-foreground hover:bg-slate-300 dark:hover:bg-slate-600'
          }`}
        >
          ⏳ Pendientes ({pendingCount})
        </button>
        <button
          onClick={() => setStatusFilter('completed')}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
            statusFilter === 'completed'
              ? 'bg-blue-500 text-white'
              : 'bg-slate-200 dark:bg-slate-700 text-foreground hover:bg-slate-300 dark:hover:bg-slate-600'
          }`}
        >
          ✅ Completados ({completedCount})
        </button>
      </div>

      {/* Resultados */}
      <div className="text-sm text-muted-foreground">
        Mostrando {filtered.length} de {followups.length} seguimientos
        {searchQuery && ` - Búsqueda: "${searchQuery}"`}
      </div>
    </div>
  );
}
