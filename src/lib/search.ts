// Fuzzy topic search, ported 1:1 from hsc-syllabus_colored.html (lines 119-128).
// Pure: no DOM, no React, no side effects.
//
// Ranking: substring > all words > typo-tolerant words (one swapped/missing
// letter). Results are capped at 50 and ordered by descending score; ties keep
// the original `Object.values(T)` (insertion) order, which Array.prototype.sort
// preserves.
import { T, subjName, TN, YEARS } from '@/data/syllabus';
import type { SearchResult, TopicNode } from './types';

/** Normalise text for matching: NFC + lowercase (original line 120). */
export function norm(s: string): string {
  return (s || '').normalize('NFC').toLowerCase();
}

/**
 * Damerau-Levenshtein (optimal string alignment) with an adjacent-transposition
 * branch, same 2D-array DP loop as the original `dist` (line 121).
 */
export function dist(a: string, b: string): number {
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [
    i,
    ...Array<number>(b.length).fill(0),
  ]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(
        d[i - 1][j] + 1,
        d[i][j - 1] + 1,
        d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}

/**
 * Score one topic text against `q` (original line 123-124).
 * `q` MUST already be normalised and trimmed (see `searchTopics`).
 */
export function score(q: string, text: string): number {
  const t = norm(text);
  if (t.includes(q)) return 100 + (q.length / t.length) * 10;
  const ws = q.split(/\s+/).filter(Boolean);
  const tw = t.split(/[^\p{L}\p{N}]+/u);
  let s = 0;
  for (const w of ws) {
    if (t.includes(w)) s += 40;
    else if (
      w.length >= 4 &&
      tw.some((x) => Math.abs(x.length - w.length) <= 2 && dist(w, x) <= (w.length >= 7 ? 2 : 1))
    )
      s += 30;
    else return 0;
  }
  return s / ws.length;
}

/**
 * Breadcrumb for a topic id (original line 125): subject › year · term › ancestor titles.
 * The original walks `T[t.parent]` which is `undefined` for roots (parent null/absent);
 * here `node.parent` is `string | null`, so the lookup is guarded by `?? ''`.
 */
export function crumbOf(id: string): string {
  const p: string[] = [];
  let t: TopicNode | undefined = T[id];
  while (t) {
    p.unshift(t.title);
    t = T[t.parent ?? ''];
  }
  return (
    subjName(T[id].sid) +
    ' › ' +
    YEARS[T[id].year] +
    ' · ' +
    TN[T[id].term] +
    (p.length > 1 ? ' › ' + p.slice(0, -1).join(' › ') : '')
  );
}

/**
 * Original `search(q)` (lines 126-128) without DOM writes: returns the ranked,
 * capped (50) results; `[]` for a blank query (blank queries fall back to the
 * active tab view in the original).
 */
export function searchTopics(query: string): SearchResult[] {
  const q = norm(query).trim();
  if (!q) return [];
  return Object.values(T)
    .map((t) => ({ topic: t, score: Math.max(score(q, t.title), score(q, crumbOf(t.id)) * 0.7) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 50);
}
