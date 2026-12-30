'use client';

import { useEffect, useRef } from 'react';

/** Callbacks invoked by the global keyboard shortcuts. */
export interface HotkeyHandlers {
  /** `/` pressed outside a text field: focus the search box. */
  onFocusSearch: () => void;
  /** Escape pressed anywhere (also while typing): clear the search. */
  onEscape: () => void;
  /** `1`, `2` or `3` pressed outside a text field: switch to tab index 0, 1 or 2. */
  onTabKey: (index: number) => void;
}

/** Tabs in the order the number keys select them (original `['subject','exam','year']`). */
const DIGIT_KEYS = ['1', '2', '3'];

/**
 * Installs the original document-level keyboard shortcuts:
 *
 *   document.addEventListener('keydown',e=>{const typing=/INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
 *     if(e.key==='/'&&!typing){e.preventDefault();qEl.focus()}
 *     else if(e.key==='Escape'){qEl.value='';qEl.blur();render()}
 *     else if(!typing&&['1','2','3'].includes(e.key)){...}});
 *
 * Semantics preserved exactly:
 * - `typing` is true when the event target's tag is INPUT, TEXTAREA or SELECT.
 * - `/` is ignored while typing, otherwise it prevents the default (so the
 *   slash is not typed into the page) and focuses search.
 * - Escape fires regardless of the target and clears the search.
 * - `1`/`2`/`3` are ignored while typing and otherwise select the tab.
 * - No modifier-key filtering and no `repeat` filtering, as in the original.
 *
 * The listener is attached once on mount and removed on unmount. Handlers are
 * read through a ref, so a re-render with fresh closures never re-attaches or
 * leaves a stale callback behind.
 */
export function useHotkeys(handlers: HotkeyHandlers): void {
  const ref = useRef(handlers);
  ref.current = handlers;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target && typeof target.tagName === 'string' ? target.tagName : '';
      const typing = /INPUT|TEXTAREA|SELECT/.test(tag);
      if (e.key === '/' && !typing) {
        e.preventDefault();
        ref.current.onFocusSearch();
      } else if (e.key === 'Escape') {
        ref.current.onEscape();
      } else if (!typing && DIGIT_KEYS.includes(e.key)) {
        ref.current.onTabKey(Number(e.key) - 1);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);
}
