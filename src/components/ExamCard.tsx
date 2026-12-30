'use client';

import { SS, T, exams, roots, subjName } from '@/data/syllabus';
import { styleVars } from '@/lib/style';
import type { DetailsHandlers, TermKey, TreeHandlers } from '@/lib/types';

export interface ExamCardProps extends TreeHandlers, DetailsHandlers {
  sid: string;
  term: TermKey;
  onGo: (id: string) => void;
}

/**
 * One subject's exam card for a term (original `examCard(sid, k)`, lines
 * 103-105): a `.card` with the skew-ribbon heading `<h3>icon name</h3>` and a
 * closed `<details>` per exam (CTs then the term-final), each listing the leaf
 * topic titles; clicking a title goes to that topic in the By-subject tree.
 *
 * openMap key: `ex:${sid}:${term}:${e.kind}:${e.label}`, default open `false`.
 */
export function ExamCard(props: ExamCardProps) {
  const { sid, term, openMap, onToggleOpen, onGo } = props;
  if (!roots[sid + term]) return null;

  const ss = SS[sid];
  const list = exams.filter((e) => e.sid === sid && e.term === term);

  return (
    <div className="card" style={styleVars(ss)}>
      <h3>
        {ss.i} {subjName(sid)}
      </h3>
      {list.map((e) => {
        const key = `ex:${sid}:${term}:${e.kind}:${e.label}`;
        const open = openMap[key] ?? false;
        return (
          <details
            key={key}
            open={open}
            onToggle={(ev) => {
              if (ev.currentTarget.open !== open) onToggleOpen(key, ev.currentTarget.open);
            }}
          >
            <summary>
              <b>{e.label}</b>
              {' '}
              <span className="mut">
                {e.ids.length} topics{e.note ? ` · ${e.note}` : ''}
              </span>
            </summary>
            <ul>
              {e.ids.map((i) => (
                <li key={i}>
                  {/* Was the original clickable <li data-go>; a real button so it
                      is Tab/Enter/Space operable. data-go is kept on the button. */}
                  <button type="button" className="lnk" data-go={i} onClick={() => onGo(i)}>
                    {T[i]?.title}
                  </button>
                </li>
              ))}
            </ul>
          </details>
        );
      })}
    </div>
  );
}

export default ExamCard;
