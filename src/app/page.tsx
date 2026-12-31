import { redirect } from 'next/navigation';

import { auth } from '@/auth';
import Quest from '@/components/Quest';

// The root route. `Quest` is the 'use client' orchestrator that renders the
// header, <main id="main"> and the footer itself; metadata (title,
// description, Open Graph, Twitter) comes from app/layout.tsx.
//
// Access control: src/middleware.ts already redirects signed-out visitors to
// /login before this renders. The `auth()` check below is defence in depth —
// it also supplies the username shown in the header.
export default async function Page() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  return <Quest username={session.user.username} />;
}