/**
 * @file cn.ts
 * @description Utilidad para combinar clases de manera segura.
 */

import { clsx, type ClassValue } from 'clsx';

/**
 * Combina clases dinámicas
 * @param inputs - Clases de entrada (strings, objetos, arrays)
 * @returns Clases combinadas
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
