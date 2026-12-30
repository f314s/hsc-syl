import type { CSSProperties } from 'react';
import type { ThemeStyle } from './types';

/** Equivalent of the original `st(o)` helper: inline CSS custom properties --c and --on. */
export function styleVars(o: ThemeStyle): CSSProperties {
  return { '--c': o.c, '--on': o.on } as CSSProperties;
}
