// Auth.js request handlers: /api/auth/signin, /api/auth/signout,
// /api/auth/session, /api/auth/csrf, /api/auth/callback/credentials, ...
import { handlers } from '@/auth';

export const { GET, POST } = handlers;