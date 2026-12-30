// Study links: search links per subject, so they keep working when a site moves
// pages. Ported 1:1 from hsc-syllabus_colored.html (lines 86-95), returning
// typed StudyLink objects instead of HTML.
import { T } from '@/data/syllabus';
import type { StudyLink } from './types';

const E = encodeURIComponent;
const YT: [string, string] = ['YouTube', 'https://www.youtube.com/results?search_query='];
const WK: [string, string] = ['Wikipedia', 'https://en.wikipedia.org/w/index.php?search='];
const KH: [string, string] = ['Khan Academy', 'https://www.khanacademy.org/search?page_search_query='];
const PH: [string, string] = ['PhET', 'https://phet.colorado.edu/en/search?q='];
const OX: [string, string] = ['OpenStax', 'https://openstax.org/search?q='];
const GG: [string, string] = ['GeoGebra', 'https://www.geogebra.org/search/'];
const OC: [string, string] = ['MIT OCW', 'https://ocw.mit.edu/search/?q='];
const BC: [string, string] = ['British Council', 'https://learnenglish.britishcouncil.org/search?query='];

/**
 * Per-subject study-link templates: `[hint, list]` where `hint` is appended to
 * the topic title and `list` is `[name, urlPrefix]` per site, in original order.
 */
export const RES: Record<string, [string, [string, string][]]> = {
  physics: ['physics', [YT, KH, PH, OX, WK]],
  chemistry: ['chemistry', [YT, KH, PH, OX, WK]],
  biology: ['biology', [YT, KH, OX, WK]],
  hmath: ['mathematics', [YT, KH, GG, OC, WK]],
  english: ['english', [YT, BC, WK]],
  ict: ['ICT', [YT, WK, OX, KH]],
  bangla: [
    '',
    [
      ['YouTube (বাংলা)', 'https://www.youtube.com/results?search_query='],
      ['বাংলা উইকিপিডিয়া', 'https://bn.wikipedia.org/w/index.php?search='],
    ],
  ],
};

const PFX = 'HSC 2028 ';

/**
 * Study links for one topic id (original `linksFor`, lines 92-95).
 * The first entry is the exact YouTube search (the original's `class="yt"` link,
 * flagged `yt: true` and carrying the `title` attribute); the rest follow `RES`
 * order. Only the exact link carries `yt`/`title`.
 */
export function linksFor(id: string): StudyLink[] {
  const t = T[id];
  const [hint, list] = RES[t.sid];
  const core = t.title
    .replace(/^(\d(st|nd) Paper\s*)?(Chapter|Ch|Unit)\s*\d+\s*:?\s*/i, '')
    .replace(/^(First|Second) Paper( Ch \d+)?:?\s*/i, '');
  const exact: StudyLink = {
    name: `▶ YouTube: ${core.length > 34 ? core.slice(0, 32) + '…' : core}`,
    url: `https://www.youtube.com/results?search_query=${E(PFX + core)}`,
    yt: true,
    title: `YouTube search for: ${PFX + core}`,
  };
  const rest: StudyLink[] = list.map(([n, u]) => ({
    name: n,
    url:
      u +
      E(
        (u.includes('youtube.com') ? PFX : '') +
          (t.sid === 'bangla' ? core + ' বাংলা' : (core + ' ' + hint).trim()),
      ),
  }));
  return [exact, ...rest];
}
