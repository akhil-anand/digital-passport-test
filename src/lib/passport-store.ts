import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import type { Passport, PassportInput } from "./passport";
import { samples } from "./samples";

// The starter uses Node 20 types. Describe just the SQLite calls this app uses.
type SqlValue = string | number;
type Statement = {
  all(...params: SqlValue[]): Record<string, unknown>[];
  get(...params: SqlValue[]): Record<string, unknown> | undefined;
  run(...params: SqlValue[]): { changes: number | bigint };
};
type DatabaseSync = {
  exec(sql: string): void;
  prepare(sql: string): Statement;
  close(): void;
};

let database: DatabaseSync | undefined;

function db() {
  if (database) return database;
  const path = resolve(/* turbopackIgnore: true */ process.env.PASSPORT_DB_PATH || ".data/passports.sqlite");
  mkdirSync(dirname(path), { recursive: true });
  const sqlite = process.getBuiltinModule("node:sqlite") as {
    DatabaseSync: new (filename: string) => DatabaseSync;
  } | undefined;
  if (!sqlite) throw new Error("The passport registry requires Node.js 24 or newer with SQLite support.");
  const { DatabaseSync } = sqlite;
  const connection = new DatabaseSync(path);
  try {
    connection.exec(`
      PRAGMA busy_timeout = 5000;
      PRAGMA journal_mode = WAL;
      BEGIN IMMEDIATE;
      CREATE TABLE IF NOT EXISTS passports (
        id TEXT PRIMARY KEY, sku TEXT NOT NULL COLLATE NOCASE UNIQUE, body TEXT NOT NULL,
        status TEXT NOT NULL CHECK (status IN ('Draft', 'Published')),
        updated_at TEXT NOT NULL, version INTEGER NOT NULL
      );
      CREATE TABLE IF NOT EXISTS migrations (name TEXT PRIMARY KEY);
    `);
    const seed = connection.prepare("INSERT OR IGNORE INTO migrations VALUES ('sample-passports-v1')").run();
    if (seed.changes) {
      for (const sample of samples) insert(connection, sample);
    }
    connection.exec("COMMIT");
    database = connection;
    return connection;
  } catch (error) {
    connection.close();
    throw error;
  }
}

function insert(connection: DatabaseSync, passport: Passport) {
  connection.prepare("INSERT INTO passports VALUES (?, ?, ?, ?, ?, ?)")
    .run(passport.id, passport.sku, JSON.stringify(passport), passport.status, passport.updatedAt, passport.version);
}

export function listPassports(): Passport[] {
  return db().prepare("SELECT body FROM passports ORDER BY updated_at DESC, id DESC")
    .all().map((row) => JSON.parse(row.body as string));
}

export function findPublishedPassport(id: string): Passport | undefined {
  const row = db().prepare("SELECT body FROM passports WHERE id = ? AND status = 'Published'").get(id);
  return row ? JSON.parse(row.body as string) : undefined;
}

export function createPassport(input: PassportInput): Passport {
  const passport = { ...input, id: `dpp-${randomUUID()}`, updatedAt: new Date().toISOString(), version: 1 };
  insert(db(), passport);
  return passport;
}

export function updatePassport(id: string, version: number, input: PassportInput): Passport | undefined {
  const passport = { ...input, id, updatedAt: new Date().toISOString(), version: version + 1 };
  const result = db().prepare(`
    UPDATE passports SET sku = ?, body = ?, status = ?, updated_at = ?, version = ?
    WHERE id = ? AND version = ?
  `).run(passport.sku, JSON.stringify(passport), passport.status, passport.updatedAt, passport.version, id, version);
  return result.changes ? passport : undefined;
}
