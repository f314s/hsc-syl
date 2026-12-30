import type { DoneMap } from '@/lib/types';
import { T } from '@/data/syllabus';

export interface ProgressBarProps {
  done: DoneMap;
}

/**
 * Level text + XP bar (original `refreshPct`, lines 82-84). Pure function of
 * `done`, so it renders the same "⭐ LV 1 · 0/172 topics · 0%" on the server
 * and on the first client render (the orchestrator starts with `done = {}` and
 * fills it from localStorage in an effect).
 */
export function ProgressBar({ done }: ProgressBarProps) {
  const all = Object.keys(T).filter((i) => !T[i].kids.length).length;
  const n = Object.keys(done).filter((i) => Boolean(T[i])).length;
  const pct = Math.round((100 * n) / all);
  const level = Math.floor(n / 5) + 1;
  return (
    <div className="xpw">
      <span id="total">{`⭐ LV ${level} · ${n}/${all} topics · ${pct}%`}</span>
      <div
        className="xp"
        role="progressbar"
        aria-label="Topics covered"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
      >
        <i id="xpbar" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export default ProgressBar;
