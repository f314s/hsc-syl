'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { readDone, writeDone } from '@/lib/storage';
import type { DoneMap } from '@/lib/types';

/**
 * Tracks which leaf topics are ticked and mirrors every change to localStorage
 * under the original `hsc-done` key.
 *
 * Hydration safety: the state starts as `{}` on the server and on the first
 * client render (no storage is touched during render), so the server HTML and
 * the hydrated markup match. The stored map is merged in from a mount effect,
 * and only when it is non-empty - an empty store is never written back, so a
 * visitor with nothing saved does not get an empty `hsc-done` entry created.
 *
 * Persistence matches the original exactly: the whole map is written
 * synchronously on every toggle, with `true` for a ticked id and the key
 * deleted for an unticked one.
 */
export function useDone(): { done: DoneMap; setDone: (id: string, checked: boolean) => void } {
  const [done, setDoneState] = useState<DoneMap>({});
  // Latest committed map, so `setDone` can derive the next map synchronously
  // without putting a side effect inside a state updater (StrictMode-safe).
  const doneRef = useRef<DoneMap>({});

  useEffect(() => {
    const stored = readDone();
    if (Object.keys(stored).length > 0) {
      doneRef.current = stored;
      setDoneState(stored);
    }
  }, []);

  const setDone = useCallback((id: string, checked: boolean) => {
    const next: DoneMap = { ...doneRef.current };
    if (checked) {
      next[id] = true;
    } else {
      delete next[id];
    }
    doneRef.current = next;
    setDoneState(next);
    writeDone(next);
  }, []);

  return { done, setDone };
}
