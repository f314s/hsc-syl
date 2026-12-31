// Session type augmentation: the Credentials provider returns `{ id, username }`
// and the session callback copies them onto `session.user` (see src/auth.config.ts).
import type { DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      username: string;
    } & DefaultSession['user'];
  }
}