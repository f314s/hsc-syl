// Scroll helpers for the "go to topic" flow.
// Pure module: no side effects at load time, safe to import from server code
// (the DOM is only touched when a function is called in the browser).

/** True when the user prefers reduced motion (false on the server). */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Scrolls an anchor (a leaf `.leaf[data-id]` or a `<details data-id>` topic node)
 * into the centre of the viewport, exactly like the original
 * `el.scrollIntoView({ block: 'center' })` (instant, no smooth scroll).
 *
 * The original relied on the default behaviour ('auto' = instant); passing only
 * `block: 'center'` keeps that behaviour, so the scroll is instant for everyone,
 * including users who prefer reduced motion.
 */
export function scrollElementIntoView(el: HTMLElement): void {
  el.scrollIntoView({ block: 'center' });
}
