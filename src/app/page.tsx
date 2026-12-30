import Quest from '@/components/Quest';

// The root route. `Quest` is the 'use client' orchestrator that renders the
// header, <main id="main"> and the footer itself; metadata (title,
// description, Open Graph, Twitter) comes from app/layout.tsx.
export default function Page() {
  return <Quest />;
}
