// User account CRUD against the `users` table.
import { randomUUID } from 'node:crypto';

import { ensureSchema, getDb } from './db';

export interface User {
  id: string;
  /** Normalized (lowercase) username — unique site-wide. */
  username: string;
  password_hash: string;
  created_at: string;
}

/** Username rules: 3–20 chars, lowercase letters/digits/underscore only. */
export const USERNAME_RE = /^[a-z0-9_]{3,20}$/;

export function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase();
}

/** Insert a new user. Throws on unique-constraint violation (race backstop). */
export async function createUser(username: string, passwordHash: string): Promise<User> {
  await ensureSchema();
  const id = randomUUID();
  await getDb().execute({
    sql: 'INSERT INTO users (id, username, password_hash) VALUES (?, ?, ?)',
    args: [id, username, passwordHash],
  });
  return { id, username, password_hash: passwordHash, created_at: new Date().toISOString() };
}

/** Look up a user by normalized username, or null when not found. */
export async function getUserByUsername(username: string): Promise<User | null> {
  await ensureSchema();
  const rs = await getDb().execute({
    sql: 'SELECT id, username, password_hash, created_at FROM users WHERE username = ?',
    args: [username],
  });
  const row = rs.rows[0];
  if (!row) return null;
  return {
    id: String(row.id),
    username: String(row.username),
    password_hash: String(row.password_hash),
    created_at: String(row.created_at),
  };
}

/** True when the error is a unique-constraint violation (duplicate username). */
export function isUniqueViolation(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return /unique|constraint/i.test(msg);
}