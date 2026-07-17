/**
 * @file SearchAndFilter.tsx
 * @description Componente para buscar y filtrar contactos
 */

'use client';

import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import type { Contact } from '@/services/crm/contactsService';

interface SearchAndFilterProps {
  contacts: Contact[];
  onFiltered: (filtered: Contact[]) => void;
}

const STATUS_OPTIONS = [
  { value: 'all', label: 'Todos', emoji: '📋' },
  { value: 'prospect', label: 'Prospecto', emoji: '🔵' },
  { value: 'contacted', label: 'Contactado', emoji: '🟡' },
  { value: 'meeting', label: 'Reunión', emoji: '🟠' },
  { value: 'proposal', label: 'Propuesta', emoji: '🟣' },
  { value: 'negotiation', label: 'Negociación', emoji: '🔴' },
  { value: 'won', label: 'Ganado', emoji: '🟢' },
  { value: 'lost', label: 'Perdido', emoji: '⚫' },
];

export function SearchAndFilter({ contacts, onFiltered }: SearchAndFilterProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Inicializar con todos los contactos cuando el componente se monta
  useEffect(() => {
    onFiltered(contacts);
  }, []);

  // Filtrar contactos
  const filtered = contacts.filter((contact) => {
    const matchesSearch =
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (contact.email?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false) ||
      (contact.company?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);

    const matchesStatus = selectedStatus === 'all' || contact.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  // Ejecutar callback cuando los filtros cambian
  const handleSearch = (value: string) => {
    setSearchQuery(value);
  };

  const handleStatusChange = (status: string) => {
    setSelectedStatus(status);
  };

  // Efecto para actualizar padre cuando filtros cambian
  useEffect(() => {
    onFiltered(filtered);
  }, [searchQuery, selectedStatus, contacts.length]);

  return (
    <div className="space-y-4">
      {/* Buscador */}
      <div className="relative">
        <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Buscar por nombre, email, empresa..."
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
        {STATUS_OPTIONS.map((status) => (
          <button
            key={status.value}
            onClick={() => handleStatusChange(status.value)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
              selectedStatus === status.value
                ? 'bg-blue-500 text-white'
                : 'bg-slate-200 dark:bg-slate-700 text-foreground hover:bg-slate-300 dark:hover:bg-slate-600'
            }`}
          >
            {status.emoji} {status.label}
            {status.value !== 'all' && (
              <span className="ml-1">
                ({contacts.filter((c) => c.status === status.value).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Resultados */}
      <div className="text-sm text-muted-foreground">
        Mostrando {filtered.length} de {contacts.length} contactos
        {searchQuery && ` - Búsqueda: "${searchQuery}"`}
      </div>
    </div>
  );
}
