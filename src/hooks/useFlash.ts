'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/** The CSS animation runs 2.5s (`animation: f 2.5s forwards`); clear the state a touch after it ends. */
export const FLASH_MS = 2600;

/** A pending "re-apply next frame" step: requestAnimationFrame when available, else a 0ms timeout. */
type Frame =
  | { kind: 'raf'; id: number }
  | { kind: 'timeout'; id: ReturnType<typeof setTimeout> };

/**
 * Drives the `.flash` highlight for the "go to topic" flow (search result,
 * exam-list item, "go" action).
 *
 * - `trigger(id)` sets `flashId` to `id` (TopicNode then puts the `flash` class
 *   on that anchor) and clears it again after `FLASH_MS`; every trigger resets
 *   the clear timer.
 * - Triggering the same id that is still highlighted drops `flashId` to `null`
 *   for one frame and then sets it back, so the CSS animation restarts.
 * - Unmounting cancels the clear timer and any pending frame callback.
 *
 * The hook only manages state; it never touches the DOM. Reduced motion is
 * handled in CSS (`.flash { animation: none }` in globals.css) — the state
 * still clears after FLASH_MS either way.
 */
export function useFlash(): { flashId: string | null; trigger: (id: string) => void } {
  const [flashId, setFlashId] = useState<string | null>(null);
  // Mirror of flashId readable synchronously (and outside state updaters).
  const flashRef = useRef<string | null>(null);
  // The pending clear after FLASH_MS.
  const clearRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // The pending one-frame re-apply for a same-id re-trigger.
  const frameRef = useRef<Frame | null>(null);
  const mounted = useRef(false);

  const clearTimer = useCallback(() => {
    if (clearRef.current !== null) {
      clearTimeout(clearRef.current);
      clearRef.current = null;
    }
  }, []);

  const cancelFrame = useCallback(() => {
    const frame = frameRef.current;
    if (frame === null) return;
    frameRef.current = null;
    if (frame.kind === 'raf') {
      if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(frame.id);
    } else {
      clearTimeout(frame.id);
    }
  }, []);

  // Mount / unmount bookkeeping: no setState after unmount.

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      clearTimer();
      cancelFrame();
    };
  }, [clearTimer, cancelFrame]);

  const scheduleClear = useCallback(() => {
    clearTimer();
    clearRef.current = setTimeout(() => {
      clearRef.current = null;
      if (!mounted.current) return;
      flashRef.current = null;
      setFlashId(null);
    }, FLASH_MS);
  }, [clearTimer]);

  const trigger = useCallback(
    (id: string) => {
      // Whatever was pending from an earlier trigger is superseded by this one.
      clearTimer();
      cancelFrame();

      if (flashRef.current === id) {
        // Already highlighted: the class is on the element, so the CSS animation
        // would not restart. Drop it for one paint, then put it back.
        flashRef.current = null;
        setFlashId(null);

        const reapply = () => {
          frameRef.current = null;
          if (!mounted.current) return;
          flashRef.current = id;
          setFlashId(id);
          scheduleClear();
        };

        if (typeof requestAnimationFrame === 'function') {
          frameRef.current = { kind: 'raf', id: requestAnimationFrame(reapply) };
        } else {
          frameRef.current = { kind: 'timeout', id: setTimeout(reapply, 0) };
        }
        // The clear timer is scheduled by `reapply`, once the highlight is back on.
        return;
      }

      flashRef.current = id;
      setFlashId(id);
      scheduleClear();
    },
    [clearTimer, cancelFrame, scheduleClear],
  );

  return { flashId, trigger };
}
