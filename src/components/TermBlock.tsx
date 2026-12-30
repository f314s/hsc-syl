'use client';

import { TN, roots } from '@/data/syllabus';
import type { DetailsHandlers, TermKey, TreeHandlers } from '@/lib/types';
import { TopicNode } from './TopicNode';

export interface TermBlockProps extends TreeHandlers, DetailsHandlers {
  sid: string;
  term: TermKey;
}

/**
 * One term's topic tree (original `termBlock(sid, k)`, line 100): an open
 * `<details>` whose summary is the bold term name plus the term percentage,
 * and whose children are the term's root topics.
 *
 * openMap key: `tb:${sid}:${term}`, default open `true`.
 */
export function TermBlock(props: TermBlockProps) {
  const { sid, term, done, pctOf, chipsOf, onToggleDone, openMap, onToggleOpen, registerAnchor, flashId } = props;
  const r = roots[sid + term];
  if (!r) return null;

  const key = `tb:${sid}:${term}`;
  const open = openMap[key] ?? true;

  return (
    <details
      open={open}
      onToggle={(e) => {
        if (e.currentTarget.open !== open) onToggleOpen(key, e.currentTarget.open);
      }}
    >
      <summary>
        <b>{TN[term]}</b>
        <span className="pct">{pctOf(r)}%</span>
      </summary>
      {r.map((x) => (
        <TopicNode
          key={x}
          id={x}
          depth={0}
          done={done}
          pctOf={pctOf}
          chipsOf={chipsOf}
          onToggleDone={onToggleDone}
          openMap={openMap}
          onToggleOpen={onToggleOpen}
          registerAnchor={registerAnchor}
          flashId={flashId}
        />
      ))}
    </details>
  );
}

export default TermBlock;
