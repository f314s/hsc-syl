// Full Auth.js (NextAuth v5) configuration: the Credentials provider that
// checks username + Argon2id-hashed password against the `users` table.
//
// NOTE: this module touches the database, so it must only be imported from
// Node-runtime code (route handlers, server components/actions) — never from
// middleware.ts (Edge runtime). Middleware uses src/auth.config.ts instead.
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';

import { authConfig } from './auth.config';
import { clientIp, rateLimit } from '@/lib/rate-limit';
import { verifyPassword } from '@/lib/password';
import { getUserByUsername, normalizeUsername } from '@/lib/users';

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials, request) {
        const username = normalizeUsername(String(credentials?.username ?? ''));
        const password = String(credentials?.password ?? '');
        if (!username || !password) return null;

        // Best-effort brute-force protection (per IP, 10 tries / 10 min).
        // Fails closed with the same generic "invalid" result as a wrong
        // password, so the limit is not revealed.
        if (!rateLimit(`login:${clientIp(request)}`, 10, 10 * 60_000)) return null;

        const user = await getUserByUsername(username);
        if (!user) return null;

        const ok = await verifyPassword(user.password_hash, password);
        if (!ok) return null;

        return { id: user.id, username: user.username };
      },
    }),
  ],
});