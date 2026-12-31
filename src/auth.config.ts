// Edge-safe slice of the Auth.js configuration.
//
// middleware.ts runs on the Edge runtime and must NOT import the database or
// the Argon2 native module, so the shared parts (pages, session strategy,
// callbacks) live here and src/auth.ts adds the Credentials provider on top.
import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  pages: {
    // Unauthenticated visitors are sent here by src/middleware.ts; this also
    // makes Auth.js' own redirects (e.g. expired session) land on our page.
    signIn: '/login',
  },
  // The Credentials provider only works with JWT sessions (no DB adapter).
  session: { strategy: 'jwt' },
  // Vercel/localhost host headers are trusted; required when AUTH_URL is unset.
  trustHost: true,
  providers: [], // filled in by src/auth.ts (needs the database)
  callbacks: {
    jwt({ token, user }) {
      // `user` is only present on the initial sign-in; persist the username
      // (and id) on the token so every later request can read them.
      if (user) {
        token.uid = user.id;
        const username = (user as { username?: string }).username;
        if (username) token.username = username;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        // JWT extends Record<string, unknown>, so custom claims read as
        // `unknown` — narrow before assigning to the typed session.
        session.user.id = typeof token.uid === 'string' ? token.uid : (token.sub ?? '');
        session.user.username = typeof token.username === 'string' ? token.username : '';
      }
      return session;
    },
  },
} satisfies NextAuthConfig;