import Database from '@tauri-apps/plugin-sql';

let _db = null;

export async function getDb() {
  if (_db) return _db;
  _db = await Database.load('sqlite:founders-workshop.db');
  await migrate(_db);
  return _db;
}

async function migrate(db) {
  await db.execute(`
    CREATE TABLE IF NOT EXISTS ventures (
      id          TEXT PRIMARY KEY,
      name        TEXT NOT NULL,
      thesis      TEXT NOT NULL DEFAULT '',
      stage       TEXT NOT NULL DEFAULT 'Discovery',
      parent_id   TEXT REFERENCES ventures(id),
      created_at  TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS canvas_blocks (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      venture_id  TEXT NOT NULL REFERENCES ventures(id) ON DELETE CASCADE,
      block_key   TEXT NOT NULL,
      content     TEXT NOT NULL DEFAULT '',
      UNIQUE(venture_id, block_key)
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS metrics (
      venture_id              TEXT PRIMARY KEY REFERENCES ventures(id) ON DELETE CASCADE,
      monthly_revenue         REAL NOT NULL DEFAULT 0,
      gross_margin            REAL NOT NULL DEFAULT 0.65,
      cash_on_hand            REAL NOT NULL DEFAULT 8000,
      monthly_burn            REAL NOT NULL DEFAULT 1200,
      active_customers        INTEGER NOT NULL DEFAULT 0,
      avg_revenue_per_customer REAL NOT NULL DEFAULT 0,
      cac                     REAL NOT NULL DEFAULT 0,
      churn_rate_monthly      REAL NOT NULL DEFAULT 0.08,
      ltv                     REAL NOT NULL DEFAULT 0
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS tax_profiles (
      venture_id              TEXT PRIMARY KEY REFERENCES ventures(id) ON DELETE CASCADE,
      entity_type             TEXT NOT NULL DEFAULT 'SoleProp',
      operating_states        TEXT NOT NULL DEFAULT '["MN"]',
      sales_tax_permit        INTEGER NOT NULL DEFAULT 0,
      home_office_sq_ft       INTEGER NOT NULL DEFAULT 0,
      contractor_1099_count   INTEGER NOT NULL DEFAULT 0,
      major_deductions        TEXT NOT NULL DEFAULT '[]',
      estimated_quarterly_tax REAL NOT NULL DEFAULT 0
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS infrastructure_items (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      venture_id  TEXT NOT NULL REFERENCES ventures(id) ON DELETE CASCADE,
      name        TEXT NOT NULL,
      category    TEXT NOT NULL DEFAULT 'Other',
      monthly_cost  REAL NOT NULL DEFAULT 0,
      one_time_cost REAL NOT NULL DEFAULT 0,
      notes       TEXT NOT NULL DEFAULT ''
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS forge_runs (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      venture_id  TEXT NOT NULL REFERENCES ventures(id) ON DELETE CASCADE,
      decisions   TEXT NOT NULL DEFAULT '{}',
      narrative   TEXT NOT NULL DEFAULT '',
      xp_gains    TEXT NOT NULL DEFAULT '{}',
      tax_impact  TEXT NOT NULL DEFAULT '{}',
      was_repeat  INTEGER NOT NULL DEFAULT 0,
      created_at  TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS journal_entries (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      venture_id  TEXT REFERENCES ventures(id) ON DELETE SET NULL,
      type        TEXT NOT NULL DEFAULT 'note',
      note        TEXT NOT NULL DEFAULT '',
      xp_gains    TEXT NOT NULL DEFAULT '{}',
      created_at  TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS founder_profile (
      id                        INTEGER PRIMARY KEY DEFAULT 1,
      level                     INTEGER NOT NULL DEFAULT 1,
      xp                        INTEGER NOT NULL DEFAULT 0,
      financial_fluency         INTEGER NOT NULL DEFAULT 20,
      customer_insight          INTEGER NOT NULL DEFAULT 20,
      systems_leverage          INTEGER NOT NULL DEFAULT 25,
      strategic_clarity         INTEGER NOT NULL DEFAULT 20,
      execution_discipline      INTEGER NOT NULL DEFAULT 20,
      positioning_narrative     INTEGER NOT NULL DEFAULT 20,
      tax_compliance_fluency    INTEGER NOT NULL DEFAULT 15,
      gamification_enabled      INTEGER NOT NULL DEFAULT 1
    )
  `);

  // Seed founder profile if empty
  await db.execute(`
    INSERT OR IGNORE INTO founder_profile (id) VALUES (1)
  `);
}

// ── Ventures ──────────────────────────────────────────────────────────────────

export async function getAllVentures() {
  const db = await getDb();
  return await db.select('SELECT * FROM ventures ORDER BY created_at ASC');
}

export async function createVenture(v) {
  const db = await getDb();
  await db.execute(
    `INSERT INTO ventures (id, name, thesis, stage, parent_id) VALUES (?, ?, ?, ?, ?)`,
    [v.id, v.name, v.thesis ?? '', v.stage ?? 'Discovery', v.parent_id ?? null]
  );
  const canvasKeys = ['customerSegments','valuePropositions','channels','customerRelationships',
    'revenueStreams','keyResources','keyActivities','keyPartnerships','costStructure'];
  for (const key of canvasKeys) {
    await db.execute(
      `INSERT OR IGNORE INTO canvas_blocks (venture_id, block_key, content) VALUES (?, ?, ?)`,
      [v.id, key, '']
    );
  }
  await db.execute(
    `INSERT OR IGNORE INTO metrics (venture_id) VALUES (?)`, [v.id]
  );
  await db.execute(
    `INSERT OR IGNORE INTO tax_profiles (venture_id) VALUES (?)`, [v.id]
  );
}

export async function updateVenture(id, fields) {
  const db = await getDb();
  const sets = Object.keys(fields).map(k => `${k} = ?`).join(', ');
  await db.execute(
    `UPDATE ventures SET ${sets}, updated_at = datetime('now') WHERE id = ?`,
    [...Object.values(fields), id]
  );
}

export async function deleteVenture(id) {
  const db = await getDb();
  // Reparent children
  await db.execute(`UPDATE ventures SET parent_id = NULL WHERE parent_id = ?`, [id]);
  await db.execute(`DELETE FROM ventures WHERE id = ?`, [id]);
}

// ── Canvas ────────────────────────────────────────────────────────────────────

export async function getCanvas(ventureId) {
  const db = await getDb();
  const rows = await db.select(
    `SELECT block_key, content FROM canvas_blocks WHERE venture_id = ?`, [ventureId]
  );
  return Object.fromEntries(rows.map(r => [r.block_key, r.content]));
}

export async function updateCanvasBlock(ventureId, key, content) {
  const db = await getDb();
  await db.execute(
    `INSERT INTO canvas_blocks (venture_id, block_key, content) VALUES (?, ?, ?)
     ON CONFLICT(venture_id, block_key) DO UPDATE SET content = excluded.content`,
    [ventureId, key, content]
  );
}

// ── Metrics ───────────────────────────────────────────────────────────────────

export async function getMetrics(ventureId) {
  const db = await getDb();
  const rows = await db.select(`SELECT * FROM metrics WHERE venture_id = ?`, [ventureId]);
  return rows[0] ?? null;
}

export async function updateMetrics(ventureId, fields) {
  const db = await getDb();
  const sets = Object.keys(fields).map(k => `${k} = ?`).join(', ');
  await db.execute(
    `UPDATE metrics SET ${sets} WHERE venture_id = ?`,
    [...Object.values(fields), ventureId]
  );
}

// ── Tax ───────────────────────────────────────────────────────────────────────

export async function getTaxProfile(ventureId) {
  const db = await getDb();
  const rows = await db.select(`SELECT * FROM tax_profiles WHERE venture_id = ?`, [ventureId]);
  if (!rows[0]) return null;
  const t = rows[0];
  return {
    ...t,
    operating_states: JSON.parse(t.operating_states),
    major_deductions: JSON.parse(t.major_deductions),
  };
}

export async function updateTaxProfile(ventureId, fields) {
  const db = await getDb();
  const serialized = { ...fields };
  if (Array.isArray(serialized.operating_states)) serialized.operating_states = JSON.stringify(serialized.operating_states);
  if (Array.isArray(serialized.major_deductions))  serialized.major_deductions  = JSON.stringify(serialized.major_deductions);
  const sets = Object.keys(serialized).map(k => `${k} = ?`).join(', ');
  await db.execute(
    `UPDATE tax_profiles SET ${sets} WHERE venture_id = ?`,
    [...Object.values(serialized), ventureId]
  );
}

// ── Infrastructure ────────────────────────────────────────────────────────────

export async function getInfrastructure(ventureId) {
  const db = await getDb();
  return await db.select(
    `SELECT * FROM infrastructure_items WHERE venture_id = ? ORDER BY id ASC`, [ventureId]
  );
}

export async function addInfrastructureItem(ventureId, item) {
  const db = await getDb();
  await db.execute(
    `INSERT INTO infrastructure_items (venture_id, name, category, monthly_cost, one_time_cost, notes)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [ventureId, item.name, item.category, item.monthly_cost, item.one_time_cost, item.notes]
  );
}

export async function deleteInfrastructureItem(id) {
  const db = await getDb();
  await db.execute(`DELETE FROM infrastructure_items WHERE id = ?`, [id]);
}

// ── Founder Profile ───────────────────────────────────────────────────────────

export async function getFounderProfile() {
  const db = await getDb();
  const rows = await db.select(`SELECT * FROM founder_profile WHERE id = 1`);
  return rows[0];
}

export async function updateFounderProfile(fields) {
  const db = await getDb();
  const sets = Object.keys(fields).map(k => `${k} = ?`).join(', ');
  await db.execute(
    `UPDATE founder_profile SET ${sets} WHERE id = 1`,
    Object.values(fields)
  );
}

// ── Journal ───────────────────────────────────────────────────────────────────

export async function addJournalEntry(ventureId, type, note, xpGains = {}) {
  const db = await getDb();
  await db.execute(
    `INSERT INTO journal_entries (venture_id, type, note, xp_gains) VALUES (?, ?, ?, ?)`,
    [ventureId, type, note, JSON.stringify(xpGains)]
  );
}

export async function getJournalEntries(limit = 50, offset = 0) {
  const db = await getDb();
  const rows = await db.select(
    `SELECT j.*, v.name as venture_name FROM journal_entries j
     LEFT JOIN ventures v ON j.venture_id = v.id
     ORDER BY j.created_at DESC LIMIT ? OFFSET ?`,
    [limit, offset]
  );
  return rows.map(r => ({ ...r, xp_gains: JSON.parse(r.xp_gains) }));
}

// ── Forge ─────────────────────────────────────────────────────────────────────

export async function saveForgeRun(ventureId, run) {
  const db = await getDb();
  await db.execute(
    `INSERT INTO forge_runs (venture_id, decisions, narrative, xp_gains, tax_impact, was_repeat)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [ventureId, JSON.stringify(run.decisions), run.narrative,
     JSON.stringify(run.xpGains), JSON.stringify(run.taxImpact), run.wasRepeat ? 1 : 0]
  );
}

export async function getForgeRuns(ventureId) {
  const db = await getDb();
  const rows = await db.select(
    `SELECT * FROM forge_runs WHERE venture_id = ? ORDER BY created_at DESC`, [ventureId]
  );
  return rows.map(r => ({
    ...r,
    decisions: JSON.parse(r.decisions),
    xp_gains:  JSON.parse(r.xp_gains),
    tax_impact: JSON.parse(r.tax_impact),
  }));
}
