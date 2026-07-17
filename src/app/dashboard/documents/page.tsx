'use client';

import { motion } from 'framer-motion';
import { useState, useMemo } from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ModulePage } from '@/components/ModulePage';
import { Card } from '@/components/ui/Card';
import { ANIMATION } from '@/constants/theme';
import { Plus, FileText, Loader, Search, Tag, Bookmark, File, HardDrive } from 'lucide-react';
import { useKnowledgeHub } from '@/hooks/useKnowledgeHub';

export default function DocumentsPage() {
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [isDocumentModalOpen, setIsDocumentModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'notes' | 'documents'>('notes');
  const [filterTag, setFilterTag] = useState<string>('all');

  // Usar hook Knowledge Hub
  const {
    notes,
    pinnedNotes,
    noteTags,
    documents,
    documentCategories,
    documentTags,
    totalStorageUsed,
    notesLoading,
    documentsLoading,
    getSummary,
  } = useKnowledgeHub();

  const summary = getSummary();

  // Filtrar notas
  const filteredNotes = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return notes.filter(note => {
      const matchesSearch =
        note.title?.toLowerCase().includes(query) ||
        note.content?.toLowerCase().includes(query);

      const matchesTag = filterTag === 'all' || note.tags?.includes(filterTag);

      return matchesSearch && matchesTag;
    });
  }, [notes, searchQuery, filterTag]);

  // Filtrar documentos
  const filteredDocuments = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return documents.filter(doc => {
      const matchesSearch =
        doc.title?.toLowerCase().includes(query) ||
        doc.file_type?.toLowerCase().includes(query);

      const matchesTag = filterTag === 'all' || doc.tags?.includes(filterTag);

      return matchesSearch && matchesTag;
    });
  }, [documents, searchQuery, filterTag]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } },
  };

  const isLoading = notesLoading || documentsLoading;

  const getColorClass = (color?: string) => {
    const colorMap: { [key: string]: string } = {
      yellow: 'bg-yellow-100 dark:bg-yellow-900',
      red: 'bg-red-100 dark:bg-red-900',
      blue: 'bg-blue-100 dark:bg-blue-900',
      green: 'bg-green-100 dark:bg-green-900',
      purple: 'bg-purple-100 dark:bg-purple-900',
      pink: 'bg-pink-100 dark:bg-pink-900',
    };
    return colorMap[color || 'yellow'] || 'bg-gray-100 dark:bg-gray-800';
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  if (isLoading) {
    return (
      <ProtectedRoute>
        <ModulePage
          title="Knowledge Hub"
          description="Organiza y gestiona tu base de conocimiento"
          icon={<FileText size={40} className="text-orange-600 dark:text-orange-400" />}
        >
          <div className="flex items-center justify-center h-96">
            <Loader className="w-8 h-8 animate-spin text-orange-500" />
          </div>
        </ModulePage>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <ModulePage
        title="Knowledge Hub"
        description="Organiza y gestiona tu base de conocimiento"
        icon={<FileText size={40} className="text-orange-600 dark:text-orange-400" />}
        actions={
          <div className="flex gap-2 flex-wrap">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsNoteModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-yellow-500/30 hover:bg-yellow-500/40 border border-yellow-500/40 text-yellow-300 rounded-lg transition-colors text-sm"
            >
              <Plus className="w-4 h-4" />
              Nota
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsDocumentModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-orange-500/30 hover:bg-orange-500/40 border border-orange-500/40 text-orange-300 rounded-lg transition-colors text-sm"
            >
              <Plus className="w-4 h-4" />
              Documento
            </motion.button>
          </div>
        }
      >
        <motion.div className="space-y-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>

          {/* METRICS */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div variants={itemVariants}>
              <Card className="p-6 bg-gradient-to-br from-yellow-500/10 to-yellow-500/5">
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Total Notas</p>
                <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">{summary.totalNotes}</p>
                <p className="text-xs text-gray-500 mt-2">{summary.pinnedNotesCount} fijadas</p>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="p-6 bg-gradient-to-br from-orange-500/10 to-orange-500/5">
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Documentos</p>
                <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">{summary.totalDocuments}</p>
                <p className="text-xs text-gray-500 mt-2">archivos guardados</p>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-blue-500/5">
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Almacenamiento</p>
                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{formatBytes(totalStorageUsed)}</p>
                <p className="text-xs text-gray-500 mt-2">espacio usado</p>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-purple-500/5">
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Etiquetas</p>
                <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                  {summary.uniqueNoteTags + summary.uniqueDocumentTags}
                </p>
                <p className="text-xs text-gray-500 mt-2">categorías</p>
              </Card>
            </motion.div>
          </motion.div>

          {/* NOTAS FIJADAS */}
          {pinnedNotes.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="space-y-4"
            >
              <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Bookmark className="w-5 h-5 text-yellow-500" />
                Notas Fijadas ({pinnedNotes.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {pinnedNotes.map((note, idx) => (
                  <motion.div
                    key={note.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + idx * 0.05 }}
                  >
                    <Card className={`p-4 ${getColorClass(note.color)} min-h-28 flex flex-col cursor-pointer hover:shadow-md transition-shadow`}>
                      <p className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">{note.title}</p>
                      <p className="text-sm text-gray-700 dark:text-gray-300 flex-1 line-clamp-3">{note.content}</p>
                      {note.tags && note.tags.length > 0 && (
                        <div className="flex gap-1 mt-3 flex-wrap">
                          {note.tags.slice(0, 3).map((tag) => (
                            <span key={tag} className="text-xs bg-black/20 text-gray-900 dark:text-white px-2 py-1 rounded">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TABS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <div className="flex gap-2 border-b border-gray-200 dark:border-slate-700">
              {(['notes', 'documents'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 font-semibold text-sm border-b-2 transition-colors ${
                    activeTab === tab
                      ? 'border-orange-500 text-orange-600 dark:text-orange-400'
                      : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                >
                  {tab === 'notes' && `📝 Notas (${summary.totalNotes})`}
                  {tab === 'documents' && `📄 Documentos (${summary.totalDocuments})`}
                </button>
              ))}
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder-gray-400"
              />
            </div>

            {/* Filter Tags */}
            {(activeTab === 'notes' ? noteTags : documentTags).length > 0 && (
              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => setFilterTag('all')}
                  className={`px-3 py-1 text-sm rounded-full font-semibold transition-colors ${
                    filterTag === 'all'
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-200 dark:bg-slate-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-slate-600'
                  }`}
                >
                  Todas
                </button>
                {(activeTab === 'notes' ? noteTags : documentTags).map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setFilterTag(tag)}
                    className={`px-3 py-1 text-sm rounded-full font-semibold transition-colors flex items-center gap-1 ${
                      filterTag === tag
                        ? 'bg-orange-500 text-white'
                        : 'bg-gray-200 dark:bg-slate-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-slate-600'
                    }`}
                  >
                    <Tag className="w-3 h-3" />
                    {tag}
                  </button>
                ))}
              </div>
            )}

            {/* TAB CONTENT - NOTAS */}
            {activeTab === 'notes' && (
              filteredNotes.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredNotes.map((note, idx) => (
                    <motion.div
                      key={note.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Card className={`p-4 ${getColorClass(note.color)} min-h-36 flex flex-col cursor-pointer hover:shadow-md transition-shadow`}>
                        <div className="flex items-start justify-between mb-2">
                          <p className="font-semibold text-gray-900 dark:text-white flex-1 line-clamp-2">{note.title}</p>
                          {note.pinned && <Bookmark className="w-4 h-4 text-orange-600" />}
                        </div>
                        <p className="text-sm text-gray-700 dark:text-gray-300 flex-1 line-clamp-4">{note.content}</p>
                        {note.tags && note.tags.length > 0 && (
                          <div className="flex gap-1 mt-3 flex-wrap">
                            {note.tags.map((tag) => (
                              <span key={tag} className="text-xs bg-black/20 text-gray-900 dark:text-white px-2 py-1 rounded">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </Card>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <Card className="p-8 text-center">
                  <p className="text-gray-600 dark:text-gray-400">
                    {searchQuery ? '❌ No hay notas que coincidan' : '📭 Sin notas aún'}
                  </p>
                </Card>
              )
            )}

            {/* TAB CONTENT - DOCUMENTOS */}
            {activeTab === 'documents' && (
              filteredDocuments.length > 0 ? (
                <div className="space-y-3">
                  {filteredDocuments.map((doc, idx) => (
                    <motion.div
                      key={doc.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Card className="p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3 flex-1">
                            <File className="w-8 h-8 text-orange-500 flex-shrink-0 mt-1" />
                            <div className="flex-1">
                              <p className="font-semibold text-gray-900 dark:text-white">{doc.title}</p>
                              <div className="flex gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                                <span className="flex items-center gap-1">
                                  <FileText className="w-4 h-4" />
                                  {doc.file_type?.toUpperCase()}
                                </span>
                                <span className="flex items-center gap-1">
                                  <HardDrive className="w-4 h-4" />
                                  {formatBytes(doc.file_size)}
                                </span>
                                {doc.category && <span>📁 {doc.category}</span>}
                              </div>
                              {doc.tags && doc.tags.length > 0 && (
                                <div className="flex gap-1 mt-2 flex-wrap">
                                  {doc.tags.map((tag) => (
                                    <span key={tag} className="text-xs bg-gray-200 dark:bg-slate-700 text-gray-900 dark:text-white px-2 py-1 rounded">
                                      #{tag}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                          <button className="text-orange-500 hover:text-orange-600 text-sm font-semibold whitespace-nowrap">
                            Abrir →
                          </button>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <Card className="p-8 text-center">
                  <p className="text-gray-600 dark:text-gray-400">
                    {searchQuery ? '❌ No hay documentos que coincidan' : '📭 Sin documentos aún'}
                  </p>
                </Card>
              )
            )}
          </motion.div>

        </motion.div>
      </ModulePage>
    </ProtectedRoute>
  );
}
