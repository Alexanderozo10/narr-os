/**
 * @file universityDataService.ts
 * @description Obtiene datos de Universidad para el Dashboard
 */

import { supabase } from '@/lib/supabase-client';
import { UniversitySummary } from '@/types/dashboard/dashboard.types';

export async function getUniversitySummary(userId: string): Promise<UniversitySummary> {
  try {
    // Obtener cursos activos
    const { data: courses } = await supabase
      .from('courses')
      .select('id, name, gpa')
      .eq('user_id', userId)
      .eq('active', true)
      .is('deleted_at', null);

    const activeCourses = courses?.length || 0;
    const overallGPA = courses
      ? courses.reduce((sum, c) => sum + (c.gpa || 0), 0) / Math.max(activeCourses, 1)
      : 0;

    // Próxima clase
    const { data: nextClass } = await supabase
      .from('calendar_events')
      .select('id, title, start_time')
      .eq('user_id', userId)
      .eq('module', 'university')
      .gte('start_time', new Date().toISOString())
      .order('start_time', { ascending: true })
      .limit(1)
      .is('deleted_at', null);

    // Próximo examen (si existe tabla de exams)
    const { data: nextExam } = await supabase
      .from('exams')
      .select('id, subject, exam_date')
      .eq('user_id', userId)
      .gte('exam_date', new Date().toISOString())
      .order('exam_date', { ascending: true })
      .limit(1)
      .is('deleted_at', null);

    // Próximo taller (si existe)
    const { data: nextWorkshop } = await supabase
      .from('workshops')
      .select('id, subject, workshop_date')
      .eq('user_id', userId)
      .gte('workshop_date', new Date().toISOString())
      .order('workshop_date', { ascending: true })
      .limit(1)
      .is('deleted_at', null);

    // Foros pendientes (si existe tabla de forums)
    const { data: forums } = await supabase
      .from('forums')
      .select('id')
      .eq('user_id', userId)
      .eq('completed', false)
      .is('deleted_at', null);

    return {
      activeCourses,
      nextClass: nextClass && nextClass.length > 0
        ? {
            subject: nextClass[0].title,
            date: new Date(nextClass[0].start_time),
            time: new Date(nextClass[0].start_time).toLocaleTimeString('es-ES'),
          }
        : null,
      nextExam: nextExam && nextExam.length > 0
        ? {
            subject: nextExam[0].subject,
            date: new Date(nextExam[0].exam_date),
          }
        : null,
      nextWorkshop: nextWorkshop && nextWorkshop.length > 0
        ? {
            subject: nextWorkshop[0].subject,
            date: new Date(nextWorkshop[0].workshop_date),
          }
        : null,
      pendingForums: forums?.length || 0,
      overallGPA: Math.round(overallGPA * 100) / 100,
    };
  } catch (error) {
    return getDefaultUniversitySummary();
  }
}

function getDefaultUniversitySummary(): UniversitySummary {
  return {
    activeCourses: 0,
    nextClass: null,
    nextExam: null,
    nextWorkshop: null,
    pendingForums: 0,
    overallGPA: 0,
  };
}
