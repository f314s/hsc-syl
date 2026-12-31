'use client';

import { T } from '@/data/syllabus';
import type { DetailsHandlers, TreeHandlers } from '@/lib/types';
import { ytSearchFor } from '@/lib/links';
import { Chip } from './Chip';

export interface TopicNodeProps extends TreeHandlers, DetailsHandlers {
  id: string;
  depth: number;
}

/**
 * One syllabus topic, recursive (original `node(id, d)`, lines 97-99).
 *
 * Leaf: a `.leaf` row with the done checkbox, CT chips and a 🔗 link that
 * opens the topic's YouTube search directly in a new tab (no expansion box).
 *
 * Branch: a `<details data-id>` with a `<summary>` carrying the title, the
 * percentage badge and the chips, and one TopicNode per child. Top-level
 * topics (parent === null) default to open, nested ones to closed; the
 * orchestrator's `openMap` overrides that so scroll-to and flash can force
 * ancestors open.
 */
export function TopicNode(props: TopicNodeProps) {
  const { id, depth, done, pctOf, chipsOf, onToggleDone, openMap, onToggleOpen, registerAnchor, flashId } = props;

  const t = T[id];
  if (!t) return null;

  const leaf = t.kids.length === 0;
  const isFlash = flashId === id;
  const chips = chipsOf(id);
  const yt = leaf ? ytSearchFor(id) : null;

  if (leaf) {
    return (
      <div
        className={'leaf' + (done[id] ? ' done' : '') + (isFlash ? ' flash' : '')}
        data-id={id}
        ref={(el) => registerAnchor(id, el)}
      >
        <label>
          <input
            type="checkbox"
            checked={Boolean(done[id])}
            onChange={(e) => onToggleDone(id, e.target.checked)}
          />
          {' '}
          <span>{t.title}</span>
        </label>
        {chips.map((c) => (
          <Chip key={c}>{c}</Chip>
        ))}
        {yt && (
          <a
            href={yt.url}
            target="_blank"
            rel="noopener noreferrer"
            className="lk"
            title={`YouTube search for: ${yt.query}`}
            aria-label={`Search YouTube for ${t.title}`}
          >
            🔗
          </a>
        )}
      </div>
    );
  }

  const open = openMap[id] ?? (t.parent === null);
  return (
    <details
      data-id={id}
      ref={(el) => registerAnchor(id, el)}
      open={open}
      onToggle={(e) => {
        // Ignore the echo of a programmatic `open` change (and untouched mounts).
        if (e.currentTarget.open !== open) onToggleOpen(id, e.currentTarget.open);
      }}
      className={isFlash ? 'flash' : undefined}
    >
      <summary>
        {t.title}
        <span className="pct">{pctOf([id])}%</span>
        {chips.map((c) => (
          <Chip key={c}>{c}</Chip>
        ))}
      </summary>
      {t.kids.map((k) => (
        <TopicNode
          key={k}
          id={k}
          depth={depth + 1}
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

export default TopicNode;
