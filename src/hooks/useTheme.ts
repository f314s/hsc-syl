'use client';

import { useCallback, useEffect, useState } from 'react';
import { readTheme, writeTheme } from '@/lib/storage';

/**
 * Dark/light theme state, persisted under the original `hsc-theme` key.
 *
 * Hydration safety: `light` starts `false` on the server and on the first
 * client render, which is the original default when nothing is stored. The
 * stored preference is applied in a mount effect afterwards, so server and
 * first client markup agree (both render the dark-mode glyph).
 *
 * The `light` class on `<html>` is also synced in an effect rather than during
 * render. On mount it runs with `light === false`, removing any stale class,
 * mirroring the original `applyTheme(LIGHT)` call at startup; afterwards it
 * follows every change. `toggle` computes the next value from the current
 * `light`, persists it, and updates state.
 */
export function useTheme(): { light: boolean; toggle: () => void } {
  const [light, setLight] = useState(false);

  useEffect(() => {
    if (readTheme() === 'light') {
      setLight(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('light', light);
  }, [light]);

  const toggle = useCallback(() => {
    const next = !light;
    setLight(next);
    writeTheme(next ? 'light' : 'dark');
  }, [light]);

  return { light, toggle };
}
