#!/usr/bin/env node

import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Leer credenciales
const envPath = path.join(__dirname, '.env.local');
const envContent = fs.readFileSync(envPath, 'utf-8');
const supabaseUrl = envContent.match(/NEXT_PUBLIC_SUPABASE_URL=(.+)/)?.[1]?.trim();
const supabaseKey = envContent.match(/NEXT_PUBLIC_SUPABASE_ANON_KEY=(.+)/)?.[1]?.trim();

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ No se encontraron credenciales en .env.local');
  process.exit(1);
}

console.log('🔧 Conectando a Supabase...');
console.log('📍 URL:', supabaseUrl);

// Crear cliente
const supabase = createClient(supabaseUrl, supabaseKey);

// Leer SQL
const sqlPath = path.join(__dirname, 'CREAR_TABLAS_FALTANTES.sql');
const sqlContent = fs.readFileSync(sqlPath, 'utf-8');

// Dividir en statements
const statements = sqlContent
  .split(';')
  .map(s => s.trim())
  .filter(s => s && !s.startsWith('--'));

console.log(`\n📝 Total de statements: ${statements.length}`);
console.log('=' .repeat(60));

let successCount = 0;
let failCount = 0;
const errors = [];

async function executeSql() {
  // Agrupar statements por tipo
  const createTableStatements = [];
  const indexStatements = [];
  const policyStatements = [];
  const otherStatements = [];

  for (const stmt of statements) {
    if (stmt.includes('CREATE TABLE')) createTableStatements.push(stmt);
    else if (stmt.includes('CREATE INDEX')) indexStatements.push(stmt);
    else if (stmt.includes('CREATE POLICY')) policyStatements.push(stmt);
    else if (stmt.includes('ALTER TABLE')) otherStatements.push(stmt);
    else if (stmt.trim().length > 0) otherStatements.push(stmt);
  }

  // Ejecutar en orden
  const allStatements = [...createTableStatements, ...indexStatements, ...otherStatements, ...policyStatements];

  for (const statement of allStatements) {
    const match = statement.match(/(?:CREATE TABLE|CREATE INDEX|CREATE POLICY|ALTER TABLE)\s+(?:IF NOT EXISTS\s+)?(?:public\.)?(\w+)/i);
    const name = match ? match[1] : 'Statement';

    try {
      process.stdout.write(`⏳ ${name.padEnd(30)} ... `);

      // Usar rpc para ejecutar SQL raw (puede no funcionar con ANON_KEY)
      // Alternativa: usar fetch directamente contra PostgREST
      const response = await fetch(`${supabaseUrl}/rest/v1/rpc/exec_sql`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${supabaseKey}`,
          'Prefer': 'return=minimal',
        },
        body: JSON.stringify({ sql: statement }),
      });

      if (response.ok || response.status === 201) {
        console.log('✅');
        successCount++;
      } else {
        const error = await response.text();
        // Algunos CREATE IF NOT EXISTS pueden retornar 409
        if (response.status === 409 || error.includes('already exists')) {
          console.log('⏭️  (ya existe)');
          successCount++;
        } else {
          console.log(`❌ (${response.status})`);
          errors.push({ name, error });
          failCount++;
        }
      }
    } catch (error) {
      console.log(`❌`);
      errors.push({ name, error: error.message });
      failCount++;
    }
  }

  console.log('=' .repeat(60));
  console.log(`\n📊 Resumen:`);
  console.log(`  ✅ Exitosos: ${successCount}`);
  console.log(`  ❌ Fallidos: ${failCount}`);

  if (errors.length > 0) {
    console.log('\n⚠️  Errores:');
    errors.slice(0, 5).forEach(e => {
      console.log(`  - ${e.name}: ${e.error}`);
    });
  }

  // Verificar tablas creadas
  console.log('\n🔍 Verificando tablas creadas...');
  try {
    const { data, error } = await supabase
      .from('information_schema.tables')
      .select('table_name')
      .eq('table_schema', 'public');

    if (!error && data) {
      const tableNames = data.map(t => t.table_name).sort();
      console.log(`\n✅ Tablas en la base de datos (${tableNames.length} total):`);

      const expectedTables = [
        'calendar_events', 'financial_movements', 'saving_goals',
        'investments', 'debts', 'contacts', 'crm_followups',
        'courses', 'exams', 'workshops', 'forums', 'notes', 'documents'
      ];

      expectedTables.forEach(table => {
        if (tableNames.includes(table)) {
          console.log(`  ✅ ${table}`);
        } else {
          console.log(`  ❌ ${table} (faltante)`);
        }
      });
    } else {
      console.log(`⚠️  No se pudo verificar (error: ${error?.message})`);
    }
  } catch (error) {
    console.log(`⚠️  Error al verificar: ${error.message}`);
  }
}

executeSql().catch(error => {
  console.error('Error fatal:', error);
  process.exit(1);
});
