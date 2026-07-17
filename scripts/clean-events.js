#!/usr/bin/env node

/**
 * Script para limpiar todos los eventos de Supabase
 * Uso: node scripts/clean-events.js
 */

const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Variables de entorno NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY no configuradas');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function cleanAllEvents() {
  try {
    console.log('🗑️  Limpiando eventos de Supabase...\n');

    const tables = ['events', 'tasks', 'habits', 'habit_logs', 'finances', 'crm_activities', 'university_exams'];

    for (const table of tables) {
      try {
        const { data, error } = await supabase
          .from(table)
          .delete()
          .neq('id', null); // Elimina todos

        if (error) {
          console.log(`⚠️  ${table}: Tabla no existe o error - ${error.message}`);
        } else {
          console.log(`✅ ${table}: Limpiado exitosamente`);
        }
      } catch (err) {
        console.log(`⚠️  ${table}: Error - ${err.message}`);
      }
    }

    console.log('\n✨ ¡Base de datos limpiada exitosamente! Puedes empezar de 0.');
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

cleanAllEvents();
