// Account creation endpoint (used by the /signup page before signing in).
//
// Validation rules:
//  - username: 3–20 chars, [a-z0-9_], case-insensitive (stored lowercase)
//  - password: at least 8 characters (argon2id-hashed before storage)
// Errors are deliberately plain; nothing here reveals whether an account
// exists beyond the "already taken" message needed for signup UX.
import { NextResponse } from 'next/server';

import { hashPassword } from '@/lib/password';
import { clientIp, rateLimit } from '@/lib/rate-limit';
import { createUser, isUniqueViolation, normalizeUsername, USERNAME_RE } from '@/lib/users';

export const runtime = 'nodejs';

const MAX_PASSWORD_LENGTH = 100; // cap input; argon2 handles long inputs slowly

export async function POST(req: Request) {
  // Best-effort abuse protection (see src/lib/rate-limit.ts for caveats).
  if (!rateLimit(`signup:${clientIp(req)}`, 5, 10 * 60_000)) {
    return NextResponse.json(
      { error: 'Too many signup attempts. Please try again later.' },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const username = normalizeUsername(String((body as { username?: unknown })?.username ?? ''));
  const password = String((body as { password?: unknown })?.password ?? '');

  if (!USERNAME_RE.test(username)) {
    return NextResponse.json(
      { error: 'Username must be 3–20 characters: letters, numbers or underscore.' },
      { status: 400 },
    );
  }
  if (password.length < 8) {
    return NextResponse.json({ error: 'Password must be at least 8 characters.' }, { status: 400 });
  }
  if (password.length > MAX_PASSWORD_LENGTH) {
    return NextResponse.json({ error: 'Password is too long.' }, { status: 400 });
  }

  try {
    const passwordHash = await hashPassword(password);
    await createUser(username, passwordHash);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    if (isUniqueViolation(err)) {
      return NextResponse.json({ error: 'That username is already taken.' }, { status: 409 });
    }
    // Never leak internals (DB errors, stack traces) to the client.
    console.error('signup failed:', err);
    return NextResponse.json({ error: 'Could not create the account. Please try again.' }, { status: 500 });
  }
}