import fs from 'fs';
import path from 'path';
import { createClient } from '@libsql/client';

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let val = line.slice(eqIndex + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

async function main() {
  loadEnvLocal();

  const url = process.env.TURSO_DATABASE_URL?.trim();
  const authToken = process.env.TURSO_AUTH_TOKEN?.trim();

  if (!url) {
    console.error('❌ TURSO_DATABASE_URL belum diatur di .env.local atau environment.');
    process.exit(1);
  }
  if (!url.startsWith('file:') && !authToken) {
    console.error('❌ TURSO_AUTH_TOKEN wajib diatur untuk database Turso remote.');
    process.exit(1);
  }

  const schemaPath = path.resolve(process.cwd(), 'turso/schema.sql');
  const schemaSql = fs.readFileSync(schemaPath, 'utf8');

  const client = createClient({
    url,
    ...(authToken ? { authToken } : {}),
  });

  try {
    console.log(`Menjalankan migrasi skema Turso ke ${url.startsWith('file:') ? url : 'Turso Cloud'}...`);
    await client.executeMultiple(schemaSql);
    try {
      await client.execute('ALTER TABLE schools ADD COLUMN deleted_at TEXT');
    } catch {
      // Kolom deleted_at sudah ada
    }
    try {
      await client.execute(
        'ALTER TABLE schools ADD COLUMN ai_plan_credits INTEGER NOT NULL DEFAULT 1 CHECK (ai_plan_credits >= 0)'
      );
    } catch {
      // Kolom ai_plan_credits sudah ada
    }
    try {
      await client.execute(
        'ALTER TABLE schools ADD COLUMN ai_topup_credits INTEGER NOT NULL DEFAULT 0 CHECK (ai_topup_credits >= 0)'
      );
    } catch {
      // Kolom ai_topup_credits sudah ada
    }
    try {
      await client.execute(
        "ALTER TABLE license_keys ADD COLUMN voucher_type TEXT NOT NULL DEFAULT 'plan'"
      );
    } catch {
      // Kolom voucher_type sudah ada
    }
    try {
      await client.execute(
        'ALTER TABLE license_keys ADD COLUMN ai_tokens INTEGER NOT NULL DEFAULT 0'
      );
    } catch {
      // Kolom ai_tokens sudah ada
    }
    try {
      await client.execute('ALTER TABLE attendance ADD COLUMN synced_at TEXT');
    } catch {
      // Kolom synced_at sudah ada
    }
    // Upgrade CHECK constraint tabel lama agar mendukung paket 'plus' tanpa kehilangan data.
    // Drop trigger cleanup sementara agar SQLite tidak gagal memvalidasi trigger saat DROP/RENAME tabel,
    // lalu pasang ulang seluruh trigger & index lewat schemaSql setelah selesai.
    async function ensurePlusPlanConstraint(tableName, createNewSql, columnsList) {
      const meta = await client.execute({
        sql: "SELECT sql FROM sqlite_master WHERE type = 'table' AND name = ?",
        args: [tableName],
      });
      const existingSql = String(meta.rows[0]?.sql || '');
      if (!existingSql || existingSql.includes("'plus'")) return;

      console.log(`Memperbarui CHECK constraint tabel ${tableName} untuk mendukung paket 'plus'...`);
      const tempName = `${tableName}_new_plus_mig`;
      await client.executeMultiple(`
        PRAGMA foreign_keys = OFF;
        DROP TRIGGER IF EXISTS trg_schools_cleanup_del;
        DROP TRIGGER IF EXISTS trg_users_cleanup_del;
        BEGIN TRANSACTION;
        DROP TABLE IF EXISTS ${tempName};
        ${createNewSql.replace(`CREATE TABLE ${tableName}`, `CREATE TABLE ${tempName}`)};
        INSERT INTO ${tempName} (${columnsList}) SELECT ${columnsList} FROM ${tableName};
        DROP TABLE ${tableName};
        ALTER TABLE ${tempName} RENAME TO ${tableName};
        COMMIT;
        PRAGMA foreign_keys = ON;
      `);
    }

    await ensurePlusPlanConstraint(
      'schools',
      `CREATE TABLE schools (
        id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(4)) || '-' || hex(randomblob(2)) || '-4' || substr(hex(randomblob(2)), 2) || '-' || substr('89ab', 1 + (abs(random()) % 4), 1) || substr(hex(randomblob(2)), 2) || '-' || hex(randomblob(6)))),
        name TEXT NOT NULL,
        slug TEXT NOT NULL UNIQUE,
        npsn TEXT,
        city TEXT NOT NULL DEFAULT 'Indonesia',
        address TEXT,
        gugusdepan TEXT,
        contact_name TEXT,
        contact_phone TEXT,
        contact_email TEXT,
        subscription_plan TEXT NOT NULL DEFAULT 'trial' CHECK (subscription_plan IN ('trial', 'basic', 'plus', 'pro', 'enterprise')),
        subscription_status TEXT NOT NULL DEFAULT 'trial' CHECK (subscription_status IN ('pending', 'trial', 'active', 'expired', 'suspended')),
        subscription_started_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
        subscription_expires_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now', '+14 days')),
        max_students INTEGER NOT NULL DEFAULT 40 CHECK (max_students > 0),
        max_users INTEGER NOT NULL DEFAULT 5 CHECK (max_users > 0),
        ai_features_enabled INTEGER NOT NULL DEFAULT 1 CHECK (ai_features_enabled IN (0, 1)),
        ai_plan_credits INTEGER NOT NULL DEFAULT 1 CHECK (ai_plan_credits >= 0),
        ai_topup_credits INTEGER NOT NULL DEFAULT 0 CHECK (ai_topup_credits >= 0),
        telegram_chat_id INTEGER UNIQUE,
        deleted_at TEXT,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
        updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
      )`,
      'id, name, slug, npsn, city, address, gugusdepan, contact_name, contact_phone, contact_email, subscription_plan, subscription_status, subscription_started_at, subscription_expires_at, max_students, max_users, ai_features_enabled, ai_plan_credits, ai_topup_credits, telegram_chat_id, deleted_at, created_at, updated_at'
    );

    await ensurePlusPlanConstraint(
      'subscription_invoices',
      `CREATE TABLE subscription_invoices (
        id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(4)) || '-' || hex(randomblob(2)) || '-4' || substr(hex(randomblob(2)), 2) || '-' || substr('89ab', 1 + (abs(random()) % 4), 1) || substr(hex(randomblob(2)), 2) || '-' || hex(randomblob(6)))),
        invoice_number TEXT NOT NULL UNIQUE,
        school_id TEXT NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
        requested_by TEXT REFERENCES users(id) ON DELETE SET NULL,
        plan_code TEXT NOT NULL CHECK (plan_code IN ('basic', 'plus', 'pro', 'enterprise')),
        billing_cycle TEXT NOT NULL CHECK (billing_cycle IN ('monthly', 'yearly')),
        amount_idr INTEGER NOT NULL CHECK (amount_idr >= 0),
        status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'rejected', 'cancelled')),
        payment_method TEXT NOT NULL DEFAULT 'manual_transfer' CHECK (payment_method IN ('manual_transfer', 'license_key', 'superadmin_grant', 'gateway')),
        payment_reference TEXT,
        payer_note TEXT,
        admin_note TEXT,
        verified_by TEXT REFERENCES users(id) ON DELETE SET NULL,
        verified_at TEXT,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
      )`,
      'id, invoice_number, school_id, requested_by, plan_code, billing_cycle, amount_idr, status, payment_method, payment_reference, payer_note, admin_note, verified_by, verified_at, created_at'
    );

    await ensurePlusPlanConstraint(
      'license_keys',
      `CREATE TABLE license_keys (
        id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(4)) || '-' || hex(randomblob(2)) || '-4' || substr(hex(randomblob(2)), 2) || '-' || substr('89ab', 1 + (abs(random()) % 4), 1) || substr(hex(randomblob(2)), 2) || '-' || hex(randomblob(6)))),
        code_hash TEXT NOT NULL UNIQUE,
        code_preview TEXT NOT NULL,
        voucher_type TEXT NOT NULL DEFAULT 'plan' CHECK (voucher_type IN ('plan', 'ai_tokens', 'extend_days')),
        plan_code TEXT NOT NULL CHECK (plan_code IN ('basic', 'plus', 'pro', 'enterprise')),
        duration_days INTEGER NOT NULL CHECK (duration_days > 0),
        ai_tokens INTEGER NOT NULL DEFAULT 0 CHECK (ai_tokens >= 0),
        max_uses INTEGER NOT NULL DEFAULT 1 CHECK (max_uses > 0),
        used_count INTEGER NOT NULL DEFAULT 0 CHECK (used_count >= 0),
        is_active INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1)),
        expires_at TEXT,
        redeemed_by_school_id TEXT REFERENCES schools(id) ON DELETE SET NULL,
        redeemed_at TEXT,
        created_by TEXT REFERENCES users(id) ON DELETE SET NULL,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
      )`,
      'id, code_hash, code_preview, voucher_type, plan_code, duration_days, ai_tokens, max_uses, used_count, is_active, expires_at, redeemed_by_school_id, redeemed_at, created_by, created_at'
    );

    // Pastikan seluruh index & trigger terpasang ulang jika ada tabel yang direbuild
    await client.executeMultiple(schemaSql);

    try {
      await client.execute(`
        UPDATE schools
        SET
          subscription_plan = CASE LOWER(subscription_plan)
            WHEN 'enterprise' THEN 'pro'
            WHEN 'pro' THEN 'pro'
            WHEN 'plus' THEN 'plus'
            WHEN 'basic' THEN 'basic'
            ELSE 'trial'
          END,
          max_students = CASE LOWER(subscription_plan)
            WHEN 'pro' THEN 1000
            WHEN 'enterprise' THEN 1000
            WHEN 'plus' THEN 500
            WHEN 'basic' THEN 100
            ELSE 40
          END,
          max_users = CASE LOWER(subscription_plan)
            WHEN 'pro' THEN 15
            WHEN 'enterprise' THEN 15
            WHEN 'plus' THEN 10
            WHEN 'basic' THEN 7
            ELSE 5
          END
      `);
    } catch {
      // Abaikan jika gagal backfill
    }
    await client.execute('CREATE INDEX IF NOT EXISTS idx_schools_deleted_at ON schools (deleted_at)');
    try {
      await client.execute(
        'CREATE UNIQUE INDEX IF NOT EXISTS idx_schools_name_lower_active ON schools (LOWER(TRIM(name))) WHERE deleted_at IS NULL'
      );
    } catch {
      // Abaikan jika di DB lama masih ada nama duplikat sebelum dibersihkan
    }
    const tables = await client.execute(
      "SELECT name, type FROM sqlite_master WHERE type IN ('table', 'trigger') ORDER BY type, name"
    );
    const tableCount = tables.rows.filter((r) => r.type === 'table').length;
    const triggerCount = tables.rows.filter((r) => r.type === 'trigger').length;
    console.log(`✅ Migrasi selesai! (${tableCount} tabel, ${triggerCount} trigger terpasang)`);
  } finally {
    client.close();
  }
}

main().catch((err) => {
  console.error('❌ Gagal menjalankan migrasi Turso:', err);
  process.exit(1);
});
