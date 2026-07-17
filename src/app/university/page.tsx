'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { universitySubjectsApi } from '@/lib/api';
import type { UniversitySubject } from '@/types';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { Badge } from '@/components/ui/Badge';
import { ANIMATION } from '@/constants/theme';
import { CourseForm } from '@/components/university/CourseForm';
import { ExamForm } from '@/components/university/ExamForm';
import { WorkshopForm } from '@/components/university/WorkshopForm';
import { ForumForm } from '@/components/university/ForumForm';

export default function UniversityPage() {
  const [subjects, setSubjects] = useState<UniversitySubject[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCourseForm, setShowCourseForm] = useState(false);
  const [showExamForm, setShowExamForm] = useState(false);
  const [showWorkshopForm, setShowWorkshopForm] = useState(false);
  const [showForumForm, setShowForumForm] = useState(false);

  useEffect(() => {
    const loadSubjects = async () => {
      const { data } = await universitySubjectsApi.list();
      if (data) setSubjects(data);
      setIsLoading(false);
    };
    loadSubjects();
  }, []);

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
          className="bg-gradient-to-r from-error-600 to-error-500 rounded-2xl p-8 md:p-12 text-white shadow-xl"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">🎓 Universidad</h1>
              <p className="text-lg text-white/90">
                {subjects.length} materia{subjects.length !== 1 ? 's' : ''}
              </p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setShowCourseForm(true)}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition font-semibold"
              >
                <Plus className="w-4 h-4" />
                Curso
              </button>
              <button
                onClick={() => setShowExamForm(true)}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition font-semibold"
              >
                <Plus className="w-4 h-4" />
                Examen
              </button>
              <button
                onClick={() => setShowWorkshopForm(true)}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition font-semibold"
              >
                <Plus className="w-4 h-4" />
                Taller
              </button>
              <button
                onClick={() => setShowForumForm(true)}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition font-semibold"
              >
                <Plus className="w-4 h-4" />
                Foro
              </button>
            </div>
          </div>
        </motion.div>

        {/* Subjects Grid */}
        {isLoading ? (
          <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} variant="rectangular" className="w-full h-48" />
            ))}
          </motion.div>
        ) : subjects.length === 0 ? (
          <EmptyState
            icon="📚"
            title="Sin materias"
            description="Agrega tus materias del semestre para organizarte"
          />
        ) : (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            animate="visible"
            variants={ANIMATION.staggerContainer}
          >
            {subjects.map((subject, idx) => (
              <motion.div key={subject.id} variants={ANIMATION.staggerItem}>
                <Card
                  className="p-6 hover:shadow-lg h-full border-l-4"
                  style={{ borderLeftColor: subject.color || '#ec4899' }}
                  hover
                  animated
                  delay={idx * 0.1}
                >
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                        {subject.name}
                      </h3>
                      <Badge variant="primary" size="sm">
                        📅 Semestre {subject.semester}
                      </Badge>
                    </div>

                    {subject.credits && (
                      <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                        <p className="text-sm text-slate-600 dark:text-slate-400">Créditos</p>
                        <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                          {subject.credits}
                        </p>
                      </div>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Forms */}
        {showCourseForm && (
          <CourseForm
            onSubmit={async (data) => {
              // Handle course creation
              const { data: updated } = await universitySubjectsApi.list();
              if (updated) setSubjects(updated);
            }}
            onClose={() => setShowCourseForm(false)}
          />
        )}

        {showExamForm && (
          <ExamForm
            onSubmit={async (data) => {
              // Handle exam creation
            }}
            onClose={() => setShowExamForm(false)}
          />
        )}

        {showWorkshopForm && (
          <WorkshopForm
            onSubmit={async (data) => {
              // Handle workshop creation
            }}
            onClose={() => setShowWorkshopForm(false)}
          />
        )}

        {showForumForm && (
          <ForumForm
            onSubmit={async (data) => {
              // Handle forum creation
            }}
            onClose={() => setShowForumForm(false)}
          />
        )}
      </motion.div>
    </DashboardLayout>
  );
}
