// Database access for the account system.
//
// We use libSQL (Turso) because its client speaks HTTP to a remote database
// (works on Vercel's serverless runtime) and can also fall back to a local
// file for development. There is a single `users` table; study progress is
// intentionally NOT stored here (it stays in the browser's localStorage).
import { createClient, type Client } from '@libsql/client';

let client: Client | null = null;
let schemaReady: Promise<void> | null = null;

/** Lazily create (and reuse) the libSQL client. */
export function getDb(): Client {
  if (!client) {
    client = createClient({
      // Remote Turso database in production; a local file when the env vars
      // are absent (development). `file:` is not writable on Vercel, so the
      // TURSO_DATABASE_URL / TURSO_AUTH_TOKEN env vars must be set there.
      url: process.env.TURSO_DATABASE_URL ?? 'file:hsc-quest-dev.db',
      authToken: process.env.TURSO_AUTH_TOKEN,
    });
  }
  return client;
}

/**
 * Create the `users` table if it does not exist yet. Safe to call repeatedly;
 * the work is done at most once per cold start.
 */
export function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = getDb()
      .execute(`
        CREATE TABLE IF NOT EXISTS users (
          id            TEXT PRIMARY KEY,
          username      TEXT NOT NULL UNIQUE,
          password_hash TEXT NOT NULL,
          created_at    TEXT NOT NULL DEFAULT (datetime('now'))
        )
      `)
      .then(() => undefined);
  }
  return schemaReady;
}