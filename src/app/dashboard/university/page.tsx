'use client';

import { motion } from 'framer-motion';
import { useState, useMemo } from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ModulePage } from '@/components/ModulePage';
import { Card } from '@/components/ui/Card';
import { ANIMATION } from '@/constants/theme';
import { Plus, BookOpen, Loader, Search, Calendar, Users, Target } from 'lucide-react';
import { useUniversity } from '@/hooks/useUniversity';

export default function UniversityPage() {
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'courses' | 'exams' | 'workshops' | 'forums'>('courses');

  // Usar hook University
  const {
    courses,
    activeCourses,
    averageGPA,
    totalCredits,
    exams,
    upcomingExams,
    workshops,
    upcomingWorkshops,
    forums,
    pendingForums,
    coursesLoading,
    examsLoading,
    workshopsLoading,
    forumsLoading,
    getSummary,
  } = useUniversity();

  const summary = getSummary();

  // Filtrar por búsqueda según tab
  const filteredData = useMemo(() => {
    const query = searchQuery.toLowerCase();
    switch (activeTab) {
      case 'courses':
        return courses.filter(c => c.name?.toLowerCase().includes(query));
      case 'exams':
        return exams.filter(e => e.subject?.toLowerCase().includes(query));
      case 'workshops':
        return workshops.filter(w => w.subject?.toLowerCase().includes(query));
      case 'forums':
        return forums.filter(f => f.title?.toLowerCase().includes(query));
      default:
        return [];
    }
  }, [courses, exams, workshops, forums, searchQuery, activeTab]);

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

  const isLoading = coursesLoading || examsLoading || workshopsLoading || forumsLoading;

  if (isLoading) {
    return (
      <ProtectedRoute>
        <ModulePage
          title="Universidad"
          description="Gestiona tu carrera académica y calificaciones"
          icon={<BookOpen size={40} className="text-indigo-600 dark:text-indigo-400" />}
        >
          <div className="flex items-center justify-center h-96">
            <Loader className="w-8 h-8 animate-spin text-indigo-500" />
          </div>
        </ModulePage>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <ModulePage
        title="Universidad"
        description="Gestiona tu carrera académica y calificaciones"
        icon={<BookOpen size={40} className="text-indigo-600 dark:text-indigo-400" />}
        actions={
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsCourseModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-500/30 hover:bg-indigo-500/40 border border-indigo-500/40 text-indigo-300 rounded-lg transition-colors text-sm"
          >
            <Plus className="w-4 h-4" />
            Nuevo Curso
          </motion.button>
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
              <Card className="p-6 bg-gradient-to-br from-indigo-500/10 to-indigo-500/5">
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Cursos Activos</p>
                <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">{summary.activeCourses}</p>
                <p className="text-xs text-gray-500 mt-2">de {summary.totalCourses} total</p>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="p-6 bg-gradient-to-br from-green-500/10 to-green-500/5">
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Promedio GPA</p>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">{averageGPA.toFixed(2)}</p>
                <p className="text-xs text-gray-500 mt-2">{totalCredits} créditos totales</p>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-blue-500/5">
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Exámenes</p>
                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{summary.upcomingExamsCount}</p>
                <p className="text-xs text-gray-500 mt-2">próximos en 30 días</p>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="p-6 bg-gradient-to-br from-orange-500/10 to-orange-500/5">
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Foros Pendientes</p>
                <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">{summary.pendingForumsCount}</p>
                <p className="text-xs text-gray-500 mt-2">por completar</p>
              </Card>
            </motion.div>
          </motion.div>

          {/* TABS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <div className="flex gap-2 border-b border-gray-200 dark:border-slate-700">
              {(['courses', 'exams', 'workshops', 'forums'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 font-semibold text-sm border-b-2 transition-colors ${
                    activeTab === tab
                      ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400'
                      : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                >
                  {tab === 'courses' && `📚 Cursos (${summary.totalCourses})`}
                  {tab === 'exams' && `✏️ Exámenes (${summary.totalExams})`}
                  {tab === 'workshops' && `🎓 Talleres (${summary.totalWorkshops})`}
                  {tab === 'forums' && `💬 Foros (${summary.totalForums})`}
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

            {/* TAB CONTENT */}
            {filteredData.length > 0 ? (
              <div className="space-y-3">
                {activeTab === 'courses' &&
                  filteredData.map((course: any, idx) => (
                    <motion.div
                      key={course.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Card className="p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="font-semibold text-gray-900 dark:text-white">{course.name}</p>
                            <div className="flex gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                              <span>📍 {course.code}</span>
                              <span>👨‍🏫 {course.professor}</span>
                              <span>📚 {course.credits} créditos</span>
                              <span className="font-semibold">GPA: {course.gpa}</span>
                            </div>
                          </div>
                          <span className="bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 px-3 py-1 rounded-full text-sm font-semibold">
                            {course.active ? 'Activo' : 'Completado'}
                          </span>
                        </div>
                      </Card>
                    </motion.div>
                  ))}

                {activeTab === 'exams' &&
                  filteredData.map((exam: any, idx) => (
                    <motion.div
                      key={exam.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Card className="p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="font-semibold text-gray-900 dark:text-white">{exam.subject}</p>
                            <div className="flex gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {new Date(exam.exam_date).toLocaleDateString('es-ES')}
                              </span>
                              <span>📍 {exam.location || 'Por confirmar'}</span>
                              <span className="font-semibold">Calificación: {exam.score}/{exam.total_score}</span>
                            </div>
                          </div>
                          <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-semibold">
                            {Math.round((exam.score / exam.total_score) * 100)}%
                          </span>
                        </div>
                      </Card>
                    </motion.div>
                  ))}

                {activeTab === 'workshops' &&
                  filteredData.map((workshop: any, idx) => (
                    <motion.div
                      key={workshop.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Card className="p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="font-semibold text-gray-900 dark:text-white">{workshop.subject}</p>
                            <div className="flex gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {new Date(workshop.workshop_date).toLocaleDateString('es-ES')}
                              </span>
                              {workshop.instructor && <span>👨‍🏫 {workshop.instructor}</span>}
                              {workshop.location && <span>📍 {workshop.location}</span>}
                            </div>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}

                {activeTab === 'forums' &&
                  filteredData.map((forum: any, idx) => (
                    <motion.div
                      key={forum.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Card className="p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="font-semibold text-gray-900 dark:text-white">{forum.title}</p>
                            <div className="flex gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                              <span className="flex items-center gap-1">
                                <Users className="w-4 h-4" />
                                {forum.replies || 0} respuestas
                              </span>
                              {forum.completed && <span>✅ Completado</span>}
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            forum.completed
                              ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                              : 'bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200'
                          }`}>
                            {forum.completed ? 'Completado' : 'Pendiente'}
                          </span>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
              </div>
            ) : (
              <Card className="p-8 text-center">
                <p className="text-gray-600 dark:text-gray-400">
                  {searchQuery ? '❌ No hay resultados' : '📭 Sin datos'}
                </p>
              </Card>
            )}
          </motion.div>

        </motion.div>
      </ModulePage>
    </ProtectedRoute>
  );
}
