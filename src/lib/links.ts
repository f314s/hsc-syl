// Study link: one direct YouTube search per topic, with the fixed prefix.
// Simplified from the original multi-site `linksFor` (ported from
// hsc-syllabus_colored.html lines 86-95): the 🔗 control now opens the YouTube
// search results directly instead of expanding a box of per-site links.
import { T } from '@/data/syllabus';

const E = encodeURIComponent;
const PFX = 'HSC 2028 ';

/**
 * Direct YouTube search for one topic id: the fixed `HSC 2028 ` prefix plus the
 * topic title with its chapter/paper numbering stripped (same `core`
 * extraction as the original `linksFor`).
 */
export function ytSearchFor(id: string): { url: string; query: string } {
  const t = T[id];
  const core = t.title
    .replace(/^(\d(st|nd) Paper\s*)?(Chapter|Ch|Unit)\s*\d+\s*:?\s*/i, '')
    .replace(/^(First|Second) Paper( Ch \d+)?:?\s*/i, '');
  const query = PFX + core;
  return { url: `https://www.youtube.com/results?search_query=${E(query)}`, query };
}