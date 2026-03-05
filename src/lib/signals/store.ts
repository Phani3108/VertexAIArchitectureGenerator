import Database from 'better-sqlite3';
import path from 'path';
import type { Signal, GitHubSignal } from './types';

const DB_PATH = path.join(process.cwd(), 'signals.db');

let _db: Database.Database | null = null;

function getDb(): Database.Database {
  if (!_db) {
    _db = new Database(DB_PATH);
    _db.pragma('journal_mode = WAL');
    _db.pragma('foreign_keys = ON');
    initSchema(_db);
  }
  return _db;
}

function initSchema(db: Database.Database): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS signals (
      id TEXT PRIMARY KEY,
      source_id TEXT NOT NULL,
      source_url TEXT NOT NULL,
      title TEXT NOT NULL,
      type TEXT NOT NULL CHECK(type IN ('docs', 'pricing', 'github')),
      provider TEXT NOT NULL,
      extracted_text TEXT NOT NULL,
      tags TEXT NOT NULL,
      retrieved_at TEXT NOT NULL,
      confidence TEXT NOT NULL DEFAULT 'medium',
      coverage TEXT NOT NULL DEFAULT 'partial',

      -- GitHub-specific columns (nullable for non-github signals)
      stars INTEGER,
      forks INTEGER,
      open_issues INTEGER,
      pushed_at TEXT,
      updated_at TEXT,
      description TEXT,
      language TEXT,
      releases_count INTEGER
    );

    CREATE INDEX IF NOT EXISTS idx_signals_type ON signals(type);
    CREATE INDEX IF NOT EXISTS idx_signals_source_id ON signals(source_id);
    CREATE INDEX IF NOT EXISTS idx_signals_retrieved_at ON signals(retrieved_at);

    CREATE TABLE IF NOT EXISTS refresh_log (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      refreshed_at TEXT NOT NULL,
      total_sources INTEGER NOT NULL,
      successful INTEGER NOT NULL,
      failed INTEGER NOT NULL,
      signals_stored INTEGER NOT NULL
    );
  `);
}

export function upsertSignal(signal: Signal | GitHubSignal): void {
  const db = getDb();
  const gh = signal as GitHubSignal;

  const stmt = db.prepare(`
    INSERT OR REPLACE INTO signals
      (id, source_id, source_url, title, type, provider, extracted_text,
       tags, retrieved_at, confidence, coverage,
       stars, forks, open_issues, pushed_at, updated_at, description, language, releases_count)
    VALUES
      (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  stmt.run(
    signal.id,
    signal.source_id,
    signal.source_url,
    signal.title,
    signal.type,
    signal.provider,
    signal.extracted_text,
    JSON.stringify(signal.tags),
    signal.retrieved_at,
    signal.confidence,
    signal.coverage,
    gh.stars ?? null,
    gh.forks ?? null,
    gh.open_issues ?? null,
    gh.pushed_at ?? null,
    gh.updated_at ?? null,
    gh.description ?? null,
    gh.language ?? null,
    gh.releases_count ?? null,
  );
}

export function upsertMany(signals: Signal[]): void {
  const db = getDb();
  const tx = db.transaction(() => {
    for (const s of signals) {
      upsertSignal(s);
    }
  });
  tx();
}

export function querySignals(
  tags: string[],
  types?: string[],
  limit = 5,
): Signal[] {
  const db = getDb();

  let sql = 'SELECT * FROM signals WHERE 1=1';
  const params: unknown[] = [];

  if (types && types.length > 0) {
    sql += ` AND type IN (${types.map(() => '?').join(',')})`;
    params.push(...types);
  }

  sql += ' ORDER BY retrieved_at DESC';

  const rows = db.prepare(sql).all(...params) as Array<Record<string, unknown>>;

  const scored = rows.map((row) => {
    const rowTags = JSON.parse(row.tags as string) as string[];
    const matchCount = tags.filter((t) => rowTags.includes(t)).length;
    return { row, matchCount };
  });

  scored.sort((a, b) => b.matchCount - a.matchCount);

  return scored
    .filter((s) => s.matchCount > 0)
    .slice(0, limit)
    .map((s) => rowToSignal(s.row));
}

export function queryByTag(
  tag: string,
  type?: string,
  limit = 3,
): Signal[] {
  const db = getDb();

  let sql = `SELECT * FROM signals WHERE tags LIKE ?`;
  const params: unknown[] = [`%"${tag}"%`];

  if (type) {
    sql += ' AND type = ?';
    params.push(type);
  }

  sql += ' ORDER BY retrieved_at DESC LIMIT ?';
  params.push(limit);

  const rows = db.prepare(sql).all(...params) as Array<Record<string, unknown>>;
  return rows.map(rowToSignal);
}

export function getLastRefreshTime(): string | null {
  const db = getDb();
  const row = db.prepare(
    'SELECT refreshed_at FROM refresh_log ORDER BY id DESC LIMIT 1',
  ).get() as { refreshed_at: string } | undefined;
  return row?.refreshed_at ?? null;
}

export function logRefresh(
  totalSources: number,
  successful: number,
  failed: number,
  signalsStored: number,
): void {
  const db = getDb();
  db.prepare(
    'INSERT INTO refresh_log (refreshed_at, total_sources, successful, failed, signals_stored) VALUES (?, ?, ?, ?, ?)',
  ).run(new Date().toISOString(), totalSources, successful, failed, signalsStored);
}

export function getSignalCount(): number {
  const db = getDb();
  const row = db.prepare('SELECT COUNT(*) as cnt FROM signals').get() as { cnt: number };
  return row.cnt;
}

export function getAllTags(): string[] {
  const db = getDb();
  const rows = db.prepare('SELECT DISTINCT tags FROM signals').all() as Array<{ tags: string }>;
  const tagSet = new Set<string>();
  for (const row of rows) {
    const parsed = JSON.parse(row.tags) as string[];
    parsed.forEach((t) => tagSet.add(t));
  }
  return Array.from(tagSet).sort();
}

function rowToSignal(row: Record<string, unknown>): Signal {
  const base: Signal = {
    id: row.id as string,
    source_id: row.source_id as string,
    source_url: row.source_url as string,
    title: row.title as string,
    type: row.type as Signal['type'],
    provider: row.provider as Signal['provider'],
    extracted_text: row.extracted_text as string,
    tags: JSON.parse(row.tags as string),
    retrieved_at: row.retrieved_at as string,
    confidence: row.confidence as Signal['confidence'],
    coverage: row.coverage as Signal['coverage'],
  };

  if (row.type === 'github' && row.stars != null) {
    return {
      ...base,
      stars: row.stars as number,
      forks: row.forks as number,
      open_issues: row.open_issues as number,
      pushed_at: row.pushed_at as string,
      updated_at: row.updated_at as string,
      description: row.description as string,
      language: row.language as string,
      releases_count: row.releases_count as number,
    } as GitHubSignal;
  }

  return base;
}
