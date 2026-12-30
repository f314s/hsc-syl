import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import './globals.css';
import { webAppJsonLd } from '@/lib/structured-data';

const SITE_NAME = 'HSC Syllabus Navigator';
const TITLE = 'HSC Syllabus Navigator (Year 1 and Year 2)';
const DESCRIPTION =
  'Track the HSC (Class XI & XII) syllabus: browse topics by subject, exam or year, tick topics as you finish them, see class-test coverage, and open study links. Bangla, English, Higher Mathematics, Biology, Chemistry, Physics and ICT.';

export const metadata: Metadata = {
  // The exact <title> of the original single-file page. A single page needs
  // no title.template. `src/app/icon.svg` is auto-linked as the favicon by
  // the App Router `icon` file convention, so `icons` is left unset here.
  title: TITLE,
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    'HSC syllabus',
    'HSC syllabus 2028',
    'Class XI',
    'Class XII',
    'Bangladesh',
    'study tracker',
    'syllabus tracker',
    'class test',
    'Half-Yearly',
    'Year Final',
    'Pre-Test',
    'Test exam',
    'Bangla',
    'English',
    'Higher Mathematics',
    'Biology',
    'Chemistry',
    'Physics',
    'ICT',
  ],
  creator: SITE_NAME,
  robots: { index: true, follow: true },
  // No `url` and no `images`: the app has no canonical domain and no OG
  // image exists, so neither is invented here.
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    siteName: SITE_NAME,
  },
  // `summary` (no large image), matching the absence of an OG image.
  twitter: {
    card: 'summary',
    title: TITLE,
    description: DESCRIPTION,
  },
};

// --bg of globals.css for both themes: #0d0f1a (dark root) and #f4f1ea
// (html.light), so the browser chrome matches whichever theme is showing.
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0d0f1a' },
    { media: '(prefers-color-scheme: light)', color: '#f4f1ea' },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // No className on <html>: the theme hook toggles `html.light` on the
    // client after mount (localStorage `hsc-theme`), exactly as the original
    // page did in its inline script.
    <html lang="en">
      <body>
        {children}
        {/* Static, server-generated JSON-LD from a constant — no user input. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
        />
      </body>
    </html>
  );
}
