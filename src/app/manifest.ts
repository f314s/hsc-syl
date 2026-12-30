import type { MetadataRoute } from 'next';

// Served at /manifest.webmanifest by the App Router metadata route
// convention. Colours match --bg of globals.css for the default (dark)
// theme; the only icon that exists is the App Router icon at /icon.svg, so
// no 192/512 PNG entries are listed.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'HSC Syllabus Navigator',
    short_name: 'HSC Quest',
    description:
      'Track the HSC (Class XI & XII) syllabus: browse topics by subject, exam or year, tick topics as you finish them, see class-test coverage, and open study links.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0d0f1a',
    theme_color: '#0d0f1a',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
