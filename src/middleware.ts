// The auth gate: every page except /login, /signup and the auth/signup APIs
// requires a valid session. Unauthenticated visitors are redirected to
// /login. This runs on the Edge runtime, so it only verifies the session
// cookie (JWT) — no database access here (see src/auth.config.ts).
import NextAuth from 'next-auth';
import { NextResponse } from 'next/server';
import type { NextAuthRequest } from 'next-auth';

import { authConfig } from './auth.config';

const { auth } = NextAuth(authConfig);

export default auth(function middleware(req: NextAuthRequest) {
  if (!req.auth) {
    const loginUrl = new URL('/login', req.url);
    return NextResponse.redirect(loginUrl);
  }
  // Already signed in? Keep /login and /signup from showing again.
  if (req.nextUrl.pathname === '/login' || req.nextUrl.pathname === '/signup') {
    return NextResponse.redirect(new URL('/', req.url));
  }
  return NextResponse.next();
});

export const config = {
  // Everything except: the Auth.js API, the signup API, Next.js internals,
  // the favicon/icon/manifest, and the two public auth pages.
  matcher: ['/((?!api/auth|api/signup|_next|favicon\\.ico|icon\\.svg|manifest\\.webmanifest|login|signup).*)'],
};