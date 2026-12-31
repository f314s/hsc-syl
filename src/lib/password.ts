// Password hashing with Argon2id (via @node-rs/argon2).
// Argon2id is the current best-practice password hash: memory-hard, so
// brute-forcing stolen hashes is expensive. The encoded string embeds the
// parameters + salt, so verify() needs no extra arguments.
import { hash, verify } from '@node-rs/argon2';

// Reasonable interactive-login parameters (OWASP-aligned).
const OPTIONS = {
  memoryCost: 19_456, // ~19 MiB
  timeCost: 2,
  parallelism: 1,
} as const;

/** Hash a plaintext password into an Argon2id encoded string. */
export function hashPassword(password: string): Promise<string> {
  return hash(password, OPTIONS);
}

/** Check a plaintext password against a stored hash. Never throws. */
export async function verifyPassword(encodedHash: string, password: string): Promise<boolean> {
  try {
    return await verify(encodedHash, password);
  } catch {
    // A malformed/stale hash should fail closed, not crash the request.
    return false;
  }
}