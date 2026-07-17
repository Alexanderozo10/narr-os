'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { NoteForm } from '@/components/knowledge-hub/NoteForm';
import { DocumentForm } from '@/components/knowledge-hub/DocumentForm';

export default function KnowledgeHubPage() {
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [showDocumentForm, setShowDocumentForm] = useState(false);

  return (
    <DashboardLayout>
      <motion.div
        className="space-y-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >

        {/* Header */}
        <motion.div
          className="bg-gradient-to-r from-cyan-600 to-cyan-500 rounded-2xl p-8 md:p-12 text-white shadow-xl"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">🧠 Knowledge Hub</h1>
              <p className="text-lg text-white/90">Tu base de conocimiento personal</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowNoteForm(true)}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition font-semibold"
              >
                <Plus className="w-4 h-4" />
                Nota
              </button>
              <button
                onClick={() => setShowDocumentForm(true)}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition font-semibold"
              >
                <Plus className="w-4 h-4" />
                Documento
              </button>
            </div>
          </div>
        </motion.div>

        {/* Under Construction */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Card className="p-12 text-center">
            <div className="text-8xl mb-6" role="img" aria-label="book">📖</div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">En construcción</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-6">
              Tu hub de conocimiento personal estará disponible muy pronto
            </p>
            <Badge variant="neutral" size="md">
              ⚙️ Próximamente
            </Badge>
          </Card>
        </motion.div>

        {/* Forms */}
        {showNoteForm && (
          <NoteForm
            onSubmit={async (data) => {
              // Handle note creation
            }}
            onClose={() => setShowNoteForm(false)}
          />
        )}

        {showDocumentForm && (
          <DocumentForm
            onSubmit={async (data) => {
              // Handle document creation
            }}
            onClose={() => setShowDocumentForm(false)}
          />
        )}
      </motion.div>
    </DashboardLayout>
  );
}
