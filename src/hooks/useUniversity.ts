'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { coursesService, type Course } from '@/services/university/coursesService'
import { examsService, type Exam } from '@/services/university/examsService'
import { workshopsService, type Workshop } from '@/services/university/workshopsService'
import { forumsService, type Forum } from '@/services/university/forumsService'

/**
 * Hook principal para gestionar Universidad
 * Integra: Cursos, Exámenes, Talleres y Foros
 * Con caching automático via React Query
 */
export function useUniversity() {
  const queryClient = useQueryClient()

  // =====================
  // QUERIES - CURSOS
  // =====================

  const {
    data: courses = [],
    isLoading: coursesLoading,
    error: coursesError,
  } = useQuery({
    queryKey: ['university', 'courses'],
    queryFn: coursesService.getAllCourses,
    staleTime: 1000 * 60 * 5,
  })

  /**
   * Obtener cursos activos
   */
  const {
    data: activeCourses = [],
    isLoading: activeCoursesLoading,
  } = useQuery({
    queryKey: ['university', 'courses', 'active'],
    queryFn: coursesService.getActiveCourses,
    staleTime: 1000 * 60 * 5,
  })

  /**
   * Promedio GPA
   */
  const { data: averageGPA = 0 } = useQuery({
    queryKey: ['university', 'courses', 'averageGPA'],
    queryFn: coursesService.getAverageGPA,
    staleTime: 1000 * 60 * 5,
  })

  /**
   * Total de créditos
   */
  const { data: totalCredits = 0 } = useQuery({
    queryKey: ['university', 'courses', 'totalCredits'],
    queryFn: coursesService.getTotalCredits,
    staleTime: 1000 * 60 * 5,
  })

  // =====================
  // QUERIES - EXÁMENES
  // =====================

  const {
    data: exams = [],
    isLoading: examsLoading,
    error: examsError,
  } = useQuery({
    queryKey: ['university', 'exams'],
    queryFn: examsService.getAllExams,
    staleTime: 1000 * 60 * 5,
  })

  /**
   * Exámenes próximos
   */
  const {
    data: upcomingExams = [],
    isLoading: upcomingExamsLoading,
  } = useQuery({
    queryKey: ['university', 'exams', 'upcoming'],
    queryFn: () => examsService.getUpcomingExams(30),
    staleTime: 1000 * 60 * 2,
  })

  /**
   * Promedio de calificaciones
   */
  const { data: averageScore = 0 } = useQuery({
    queryKey: ['university', 'exams', 'averageScore'],
    queryFn: examsService.getAverageScore,
    staleTime: 1000 * 60 * 5,
  })

  /**
   * Obtener exámenes por curso
   */
  const useExamsByCourse = (courseId: string) => {
    return useQuery({
      queryKey: ['university', 'exams', 'course', courseId],
      queryFn: () => examsService.getExamsByCourseId(courseId),
      enabled: !!courseId,
      staleTime: 1000 * 60 * 5,
    })
  }

  // =====================
  // QUERIES - TALLERES
  // =====================

  const {
    data: workshops = [],
    isLoading: workshopsLoading,
    error: workshopsError,
  } = useQuery({
    queryKey: ['university', 'workshops'],
    queryFn: workshopsService.getAllWorkshops,
    staleTime: 1000 * 60 * 5,
  })

  /**
   * Talleres próximos
   */
  const {
    data: upcomingWorkshops = [],
    isLoading: upcomingWorkshopsLoading,
  } = useQuery({
    queryKey: ['university', 'workshops', 'upcoming'],
    queryFn: () => workshopsService.getUpcomingWorkshops(30),
    staleTime: 1000 * 60 * 5,
  })

  /**
   * Obtener talleres por curso
   */
  const useWorkshopsByCourse = (courseId: string) => {
    return useQuery({
      queryKey: ['university', 'workshops', 'course', courseId],
      queryFn: () => workshopsService.getWorkshopsByCourseId(courseId),
      enabled: !!courseId,
      staleTime: 1000 * 60 * 5,
    })
  }

  // =====================
  // QUERIES - FOROS
  // =====================

  const {
    data: forums = [],
    isLoading: forumsLoading,
    error: forumsError,
  } = useQuery({
    queryKey: ['university', 'forums'],
    queryFn: forumsService.getAllForums,
    staleTime: 1000 * 60 * 5,
  })

  /**
   * Foros pendientes
   */
  const {
    data: pendingForums = [],
    isLoading: pendingForumsLoading,
  } = useQuery({
    queryKey: ['university', 'forums', 'pending'],
    queryFn: forumsService.getPendingForums,
    staleTime: 1000 * 60 * 2,
  })

  /**
   * Foros más activos
   */
  const { data: mostActiveForums = [] } = useQuery({
    queryKey: ['university', 'forums', 'mostActive'],
    queryFn: () => forumsService.getMostActiveForums(5),
    staleTime: 1000 * 60 * 5,
  })

  /**
   * Obtener foros por curso
   */
  const useForumsByCourse = (courseId: string) => {
    return useQuery({
      queryKey: ['university', 'forums', 'course', courseId],
      queryFn: () => forumsService.getForumsByCourseId(courseId),
      enabled: !!courseId,
      staleTime: 1000 * 60 * 5,
    })
  }

  // =====================
  // MUTATIONS - CURSOS
  // =====================

  const createCourseMutation = useMutation({
    mutationFn: coursesService.createCourse,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['university', 'courses'] })
      queryClient.invalidateQueries({ queryKey: ['university', 'courses', 'active'] })
      queryClient.invalidateQueries({ queryKey: ['university', 'courses', 'averageGPA'] })
      queryClient.invalidateQueries({ queryKey: ['university', 'courses', 'totalCredits'] })
    },
  })

  const updateCourseMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Course> }) =>
      coursesService.updateCourse(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['university', 'courses'] })
      queryClient.invalidateQueries({ queryKey: ['university', 'courses', 'averageGPA'] })
    },
  })

  const deleteCourseMutation = useMutation({
    mutationFn: coursesService.deleteCourse,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['university', 'courses'] })
      queryClient.invalidateQueries({ queryKey: ['university', 'courses', 'totalCredits'] })
    },
  })

  // =====================
  // MUTATIONS - EXÁMENES
  // =====================

  const createExamMutation = useMutation({
    mutationFn: examsService.createExam,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['university', 'exams'] })
      queryClient.invalidateQueries({ queryKey: ['university', 'exams', 'upcoming'] })
      queryClient.invalidateQueries({ queryKey: ['university', 'exams', 'averageScore'] })
    },
  })

  const updateExamMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Exam> }) =>
      examsService.updateExam(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['university', 'exams'] })
      queryClient.invalidateQueries({ queryKey: ['university', 'exams', 'averageScore'] })
    },
  })

  const deleteExamMutation = useMutation({
    mutationFn: examsService.deleteExam,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['university', 'exams'] })
    },
  })

  // =====================
  // MUTATIONS - TALLERES
  // =====================

  const createWorkshopMutation = useMutation({
    mutationFn: workshopsService.createWorkshop,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['university', 'workshops'] })
      queryClient.invalidateQueries({ queryKey: ['university', 'workshops', 'upcoming'] })
    },
  })

  const updateWorkshopMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Workshop> }) =>
      workshopsService.updateWorkshop(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['university', 'workshops'] })
    },
  })

  const deleteWorkshopMutation = useMutation({
    mutationFn: workshopsService.deleteWorkshop,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['university', 'workshops'] })
    },
  })

  // =====================
  // MUTATIONS - FOROS
  // =====================

  const createForumMutation = useMutation({
    mutationFn: forumsService.createForum,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['university', 'forums'] })
      queryClient.invalidateQueries({ queryKey: ['university', 'forums', 'pending'] })
      queryClient.invalidateQueries({ queryKey: ['university', 'forums', 'mostActive'] })
    },
  })

  const updateForumMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Forum> }) =>
      forumsService.updateForum(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['university', 'forums'] })
      queryClient.invalidateQueries({ queryKey: ['university', 'forums', 'mostActive'] })
    },
  })

  const markForumCompletedMutation = useMutation({
    mutationFn: forumsService.markForumAsCompleted,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['university', 'forums'] })
      queryClient.invalidateQueries({ queryKey: ['university', 'forums', 'pending'] })
    },
  })

  const deleteForumMutation = useMutation({
    mutationFn: forumsService.deleteForum,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['university', 'forums'] })
    },
  })

  // =====================
  // CÁLCULOS Y RESÚMENES
  // =====================

  /**
   * Resumen académico completo
   */
  const getSummary = () => {
    return {
      activeCourses: activeCourses.length,
      totalCourses: courses.length,
      averageGPA,
      totalCredits,
      upcomingExamsCount: upcomingExams.length,
      totalExams: exams.length,
      averageScore,
      upcomingWorkshopsCount: upcomingWorkshops.length,
      totalWorkshops: workshops.length,
      pendingForumsCount: pendingForums.length,
      totalForums: forums.length,
    }
  }

  // =====================
  // RETORNO
  // =====================

  return {
    // Datos - Cursos
    courses,
    activeCourses,
    coursesLoading,
    coursesError,
    averageGPA,
    totalCredits,

    // Datos - Exámenes
    exams,
    upcomingExams,
    examsLoading,
    examsError,
    upcomingExamsLoading,
    averageScore,

    // Datos - Talleres
    workshops,
    upcomingWorkshops,
    workshopsLoading,
    workshopsError,
    upcomingWorkshopsLoading,

    // Datos - Foros
    forums,
    pendingForums,
    mostActiveForums,
    forumsLoading,
    forumsError,
    pendingForumsLoading,

    // Métodos auxiliares (hooks que retornan queries)
    useExamsByCourse,
    useWorkshopsByCourse,
    useForumsByCourse,

    // Mutaciones - Cursos
    createCourse: createCourseMutation.mutateAsync,
    createCourseLoading: createCourseMutation.isPending,
    updateCourse: updateCourseMutation.mutateAsync,
    updateCourseLoading: updateCourseMutation.isPending,
    deleteCourse: deleteCourseMutation.mutateAsync,
    deleteCourseLoading: deleteCourseMutation.isPending,

    // Mutaciones - Exámenes
    createExam: createExamMutation.mutateAsync,
    createExamLoading: createExamMutation.isPending,
    updateExam: updateExamMutation.mutateAsync,
    updateExamLoading: updateExamMutation.isPending,
    deleteExam: deleteExamMutation.mutateAsync,
    deleteExamLoading: deleteExamMutation.isPending,

    // Mutaciones - Talleres
    createWorkshop: createWorkshopMutation.mutateAsync,
    createWorkshopLoading: createWorkshopMutation.isPending,
    updateWorkshop: updateWorkshopMutation.mutateAsync,
    updateWorkshopLoading: updateWorkshopMutation.isPending,
    deleteWorkshop: deleteWorkshopMutation.mutateAsync,
    deleteWorkshopLoading: deleteWorkshopMutation.isPending,

    // Mutaciones - Foros
    createForum: createForumMutation.mutateAsync,
    createForumLoading: createForumMutation.isPending,
    updateForum: updateForumMutation.mutateAsync,
    updateForumLoading: updateForumMutation.isPending,
    markForumCompleted: markForumCompletedMutation.mutateAsync,
    markForumCompletedLoading: markForumCompletedMutation.isPending,
    deleteForum: deleteForumMutation.mutateAsync,
    deleteForumLoading: deleteForumMutation.isPending,

    // Cálculos
    getSummary,
  }
}
