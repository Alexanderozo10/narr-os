/**
 * @file habitTranslations.ts
 * @description Traducciones para los enums de hábitos
 */

export const habitCategoryTranslations: Record<string, string> = {
  health: 'Salud',
  fitness: 'Fitness',
  learning: 'Aprendizaje',
  productivity: 'Productividad',
  mindfulness: 'Mindfulness',
  social: 'Social',
  entertainment: 'Entretenimiento',
  finance: 'Finanzas',
  work: 'Trabajo',
  university: 'Universidad',
  personal: 'Personal',
  other: 'Otro',
};

export const habitFrequencyTranslations: Record<string, string> = {
  daily: 'Diario',
  weekly: 'Semanal',
  monthly: 'Mensual',
  custom: 'Personalizado',
};

export const habitDifficultyTranslations: Record<string, string> = {
  very_easy: 'Muy Fácil',
  easy: 'Fácil',
  medium: 'Medio',
  hard: 'Difícil',
  very_hard: 'Muy Difícil',
};

export const habitStatusTranslations: Record<string, string> = {
  active: 'Activo',
  paused: 'Pausado',
  completed: 'Completado',
  abandoned: 'Abandonado',
  archived: 'Archivado',
};

export const habitTypeTranslations: Record<string, string> = {
  boolean: 'Sí/No',
  counter: 'Contador',
  time: 'Tiempo',
  distance: 'Distancia',
  quantity: 'Cantidad',
  custom: 'Personalizado',
};

export const energyLevelTranslations: Record<string, string> = {
  low: 'Bajo',
  medium: 'Medio',
  high: 'Alto',
};

/**
 * Función auxiliar para traducir valores
 */
export function translateHabitValue(key: string, translations: Record<string, string>): string {
  return translations[key] || key;
}

/**
 * Traducir categoría
 */
export function translateCategory(category: string): string {
  return translateHabitValue(category, habitCategoryTranslations);
}

/**
 * Traducir frecuencia
 */
export function translateFrequency(frequency: string): string {
  return translateHabitValue(frequency, habitFrequencyTranslations);
}

/**
 * Traducir dificultad
 */
export function translateDifficulty(difficulty: string): string {
  return translateHabitValue(difficulty, habitDifficultyTranslations);
}

/**
 * Traducir estado
 */
export function translateStatus(status: string): string {
  return translateHabitValue(status, habitStatusTranslations);
}

/**
 * Traducir tipo
 */
export function translateType(type: string): string {
  return translateHabitValue(type, habitTypeTranslations);
}

/**
 * Traducir nivel de energía
 */
export function translateEnergyLevel(energy: string): string {
  return translateHabitValue(energy, energyLevelTranslations);
}
