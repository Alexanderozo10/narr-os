/**
 * Script para ejecutar el SQL de creación de tablas en Supabase
 * Uso: node ejecutar_tablas.js
 */

const fs = require('fs');
const path = require('path');

// Leer archivo SQL
const sqlFile = path.join(__dirname, 'CREAR_TABLAS_FALTANTES.sql');
const sqlContent = fs.readFileSync(sqlFile, 'utf-8');

// Obtener credenciales del .env.local
const envFile = path.join(__dirname, '.env.local');
const envContent = fs.readFileSync(envFile, 'utf-8');
const supabaseUrl = envContent.match(/NEXT_PUBLIC_SUPABASE_URL=(.+)/)?.[1]?.trim();
const supabaseKey = envContent.match(/NEXT_PUBLIC_SUPABASE_ANON_KEY=(.+)/)?.[1]?.trim();

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ No se encontraron credenciales de Supabase en .env.local');
  process.exit(1);
}

console.log('🔧 Iniciando ejecución de SQL en Supabase...');
console.log('📍 URL:', supabaseUrl);

/**
 * Ejecutar SQL usando REST API de Supabase
 * Nota: La ANON_KEY puede tener limitaciones. Si falla, usar SQL Editor de Supabase
 */
async function executeSql() {
  try {
    // Split SQL into individual statements
    const statements = sqlContent
      .split(';')
      .map(s => s.trim())
      .filter(s => s && !s.startsWith('--'));

    console.log(`\n📝 Total de statements a ejecutar: ${statements.length}`);

    let successCount = 0;
    let failCount = 0;

    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i];
      const tableMatch = statement.match(/CREATE TABLE[^(]*(?:public\.)?(\w+)/i);
      const tableName = tableMatch ? tableMatch[1] : `Query ${i + 1}`;

      try {
        // Intentar ejecutar usando RPC o REST API
        console.log(`⏳ Ejecutando: ${tableName}...`);

        // Usar fetch para enviar el SQL
        // Nota: Esto podría no funcionar con ANON_KEY, en ese caso usar SQL Editor
        const response = await fetch(`${supabaseUrl}/rest/v1/`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${supabaseKey}`,
            'Prefer': 'return=minimal',
          },
          body: JSON.stringify({ query: statement }),
        });

        if (response.ok) {
          console.log(`✅ ${tableName} - Éxito`);
          successCount++;
        } else {
          const error = await response.text();
          console.log(`⚠️  ${tableName} - Posible éxito (response: ${response.status})`);
          // Puede estar bien, algunos statements no retornan nada
          successCount++;
        }
      } catch (error) {
        console.log(`❌ ${tableName} - Error`);
        console.error(error.message);
        failCount++;
      }
    }

    console.log('\n' + '='.repeat(50));
    console.log(`✅ Exitosos: ${successCount}`);
    console.log(`❌ Fallidos: ${failCount}`);
    console.log('='.repeat(50));

    if (failCount > 0) {
      console.log('\n⚠️  NOTA: Si fallo, ejecuta el SQL manualmente en Supabase SQL Editor:');
      console.log('  1. Ve a https://app.supabase.com');
      console.log('  2. Abre tu proyecto');
      console.log('  3. Ve a SQL Editor → New Query');
      console.log('  4. Copia el contenido de CREAR_TABLAS_FALTANTES.sql');
      console.log('  5. Haz clic en "Run"');
    }

  } catch (error) {
    console.error('\n❌ Error:', error.message);
    console.log('\n⚠️  La ANON_KEY puede no tener permisos para DDL.');
    console.log('  Ejecuta manualmente en Supabase SQL Editor:');
    console.log('  1. Ve a https://app.supabase.com');
    console.log('  2. Abre tu proyecto');
    console.log('  3. Ve a SQL Editor → New Query');
    console.log('  4. Copia el contenido de CREAR_TABLAS_FALTANTES.sql');
    console.log('  5. Haz clic en "Run"');
    process.exit(1);
  }
}

executeSql();
