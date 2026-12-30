// Browser-storage helpers for the two persisted pieces of state.
//
// Ported from the original single-file app:
//   let DONE={}; try{DONE=JSON.parse(localStorage.getItem('hsc-done')||'{}')}catch(e){}
//   const saveDone=()=>{try{localStorage.setItem('hsc-done',JSON.stringify(DONE))}catch(e){}};
//   let LIGHT=false; try{LIGHT=localStorage.getItem('hsc-theme')==='light'}catch(e){}
//   ... try{localStorage.setItem('hsc-theme',LIGHT?'light':'dark')}catch(e){}
//
// Every read/write is guarded so a missing `window` (server render, prerender),
// a parse error, a quota error or a disabled-storage privacy mode never throws.

import type { DoneMap } from './types';

/** localStorage key holding the JSON map of done topic ids. */
export const DONE_KEY = 'hsc-done';

/** localStorage key holding the theme name: 'light' or 'dark'. */
export const THEME_KEY = 'hsc-theme';

/** The two persisted theme names. */
export type StoredTheme = 'light' | 'dark';

/** True when a real browser `window` (and therefore localStorage) is reachable. */
function hasWindow(): boolean {
  return typeof window !== 'undefined';
}

/**
 * Reads the done map from localStorage.
 *
 * On the server this returns `{}` (there is no storage). Any parse error,
 * a missing key, or a value that is not a plain object also yields `{}`.
 * Only entries whose key is a non-empty string and whose value is exactly
 * `true` are kept - the original stored `{[id]: true}` and deleted entries
 * when a checkbox was unchecked (it never wrote `false`).
 */
export function readDone(): DoneMap {
  if (!hasWindow()) return {};
  try {
    const text = window.localStorage.getItem(DONE_KEY);
    if (!text) return {};
    const raw: unknown = JSON.parse(text);
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
    const out: DoneMap = {};
    for (const key of Object.keys(raw as Record<string, unknown>)) {
      if (key.length > 0 && (raw as Record<string, unknown>)[key] === true) {
        out[key] = true;
      }
    }
    return out;
  } catch {
    return {};
  }
}

/**
 * Persists the whole done map as JSON. Errors (quota exceeded, storage
 * disabled) are swallowed, and on the server this is a no-op.
 */
export function writeDone(done: DoneMap): void {
  if (!hasWindow()) return;
  try {
    window.localStorage.setItem(DONE_KEY, JSON.stringify(done));
  } catch {
    // Storage full or unavailable: keep working in memory only, like the original.
  }
}

/**
 * Reads the stored theme name. `'light'` or `'dark'` when explicitly stored,
 * otherwise `null` (nothing stored / unreadable / on the server). The original
 * treated anything other than `'light'` as dark, so callers only switch to
 * light when this returns `'light'`.
 */
export function readTheme(): StoredTheme | null {
  if (!hasWindow()) return null;
  try {
    const value = window.localStorage.getItem(THEME_KEY);
    if (value === 'light') return 'light';
    if (value === 'dark') return 'dark';
    return null;
  } catch {
    return null;
  }
}

/** Persists the theme name. Errors are swallowed; no-op on the server. */
export function writeTheme(theme: StoredTheme): void {
  if (!hasWindow()) return;
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage full or unavailable: the theme still applies for this session.
  }
}
