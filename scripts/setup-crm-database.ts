/**
 * @file setup-crm-database.ts
 * @description Supabase CRM Database Setup Script
 * Executes SQL to create tables, enable RLS, and create indexes
 */

import * as fs from 'fs';
import * as path from 'path';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error('❌ NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY not set');
  process.exit(1);
}

async function executeSQL(sql: string): Promise<void> {
  try {
    console.log('📡 Sending SQL to Supabase...');

    // Use Supabase REST API to execute SQL
    const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/exec_sql`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({ sql }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('❌ SQL execution failed:', error);
      throw new Error(`SQL execution failed: ${JSON.stringify(error)}`);
    }

    console.log('✅ SQL executed successfully');
  } catch (error) {
    console.error('❌ Error executing SQL:', error);
    throw error;
  }
}

async function verifySchemastadium(): Promise<void> {
  try {
    console.log('\n🔍 Verifying database schema...');

    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/information_schema.tables?table_schema=eq.public`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
      }
    );

    if (!response.ok) {
      console.error('❌ Failed to fetch tables');
      return;
    }

    const tables = await response.json();
    console.log(`\n✅ Found ${tables.length} tables:`);
    tables.forEach((table: any) => {
      console.log(`   - ${table.table_name}`);
    });
  } catch (error) {
    console.error('❌ Error verifying schema:', error);
  }
}

async function verifyRowCount(tableName: string): Promise<number> {
  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/${tableName}?select=count()`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          Prefer: 'count=exact',
        },
      }
    );

    if (!response.ok) {
      console.error(`❌ Failed to count rows in ${tableName}`);
      return 0;
    }

    const count = response.headers.get('content-range')?.split('/')[1] || '0';
    return parseInt(count);
  } catch (error) {
    console.error(`❌ Error counting rows in ${tableName}:`, error);
    return 0;
  }
}

async function main(): Promise<void> {
  console.log('========================================');
  console.log('NARR OS CRM Database Setup');
  console.log('========================================\n');

  try {
    // Read SQL file
    const sqlPath = path.join(__dirname, '..', 'supabase-setup.sql');
    console.log(`📖 Reading SQL from: ${sqlPath}`);

    if (!fs.existsSync(sqlPath)) {
      console.error(`❌ SQL file not found: ${sqlPath}`);
      process.exit(1);
    }

    const sql = fs.readFileSync(sqlPath, 'utf-8');
    console.log(`✅ SQL file loaded (${sql.length} bytes)\n`);

    // Execute SQL
    console.log('▶️  Executing SQL...');
    await executeSQL(sql);

    // Wait a bit for tables to be created
    console.log('⏳ Waiting for tables to be created...');
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Verify schema
    await verifySchemastadium();

    // Verify row counts
    console.log('\n📊 Row counts:');
    const tables = [
      'crm_clients',
      'crm_companies',
      'crm_opportunities',
      'crm_followups',
      'crm_documents',
      'crm_comments',
    ];

    for (const table of tables) {
      const count = await verifyRowCount(table);
      console.log(`   ${table}: ${count} rows`);
    }

    console.log(
      '\n✅ Database setup completed successfully! Review SQL manually for RLS policies.'
    );
    console.log('\n📝 Next steps:');
    console.log('   1. Open Supabase dashboard');
    console.log('   2. Go to SQL Editor');
    console.log('   3. Copy and run supabase-setup.sql manually');
    console.log('   4. Verify RLS policies are enabled');
    console.log('   5. Check indexes are created');
  } catch (error) {
    console.error('\n❌ Setup failed:', error);
    process.exit(1);
  }
}

main();
