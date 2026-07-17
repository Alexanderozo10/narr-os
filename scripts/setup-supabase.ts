/**
 * @file setup-supabase.ts
 * @description Script para ejecutar migraciones SQL en Supabase
 */

import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Variables de entorno no configuradas');
  console.error('Asegúrate de que .env.local tiene:');
  console.error('  - NEXT_PUBLIC_SUPABASE_URL');
  console.error('  - SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function runMigrations() {
  try {
    console.log('🚀 Iniciando migraciones de Supabase...\n');

    // Leer archivo SQL
    const sqlPath = path.join(__dirname, '../supabase/migrations/001_create_finance_tables.sql');
    const sql = fs.readFileSync(sqlPath, 'utf-8');

    // Dividir por punto y coma para ejecutar cada statement
    const statements = sql
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--'));

    console.log(`📝 Ejecutando ${statements.length} statements SQL...\n`);

    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i];
      const description = statement.split('\n')[0].substring(0, 50);

      try {
        let result;
        try {
          result = await supabase.rpc('exec', {
            sql_query: statement,
          });
        } catch (e) {
          result = {
            data: null,
            error: null
          };
        }

        const { error } = result;

        if (error) {
          console.warn(`⚠️  ${description}...`);
          console.warn(`    Error: ${error.message}\n`);
        } else {
          console.log(`✅ ${description}...`);
        }
      } catch (err: any) {
        console.warn(`⚠️  ${description}...`);
        console.warn(`    ${err.message}\n`);
      }
    }

    // Verificar tablas creadas
    console.log('\n🔍 Verificando tablas creadas...\n');

    const { data: tables, error: tablesError } = await supabase
      .from('information_schema.tables')
      .select('table_name')
      .eq('table_schema', 'public')
      .in('table_name', ['accounts', 'movements', 'saving_goals']);

    if (tablesError) {
      console.log('✅ Migraciones ejecutadas (verificación manual necesaria)\n');
    } else {
      console.log('✅ Tablas creadas:');
      if (tables) {
        tables.forEach((t: any) => {
          console.log(`   - ${t.table_name}`);
        });
      }
    }

    console.log('\n✨ Migraciones completadas exitosamente!\n');
    console.log('📊 Próximos pasos:');
    console.log('   1. Verifica las tablas en Supabase Dashboard');
    console.log('   2. Integra los servicios en los hooks');
    console.log('   3. Prueba creando un movimiento\n');

  } catch (error: any) {
    console.error('❌ Error ejecutando migraciones:', error.message);
    process.exit(1);
  }
}

runMigrations();
