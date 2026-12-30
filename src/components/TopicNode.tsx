'use client';

import { useState } from 'react';
import { T } from '@/data/syllabus';
import type { DetailsHandlers, TreeHandlers } from '@/lib/types';
import { linksFor } from '@/lib/links';
import { Chip } from './Chip';
import { TopicLinks } from './TopicLinks';

export interface TopicNodeProps extends TreeHandlers, DetailsHandlers {
  id: string;
  depth: number;
}

/**
 * One syllabus topic, recursive (original `node(id, d)`, lines 97-99).
 *
 * Leaf: a `.leaf` row with the done checkbox, CT chips, a 🔗 toggle and the
 * study-link box (links are built lazily on first open, like the original
 * filled `box.innerHTML` on first click).
 *
 * Branch: a `<details data-id>` with a `<summary>` carrying the title, the
 * percentage badge and the chips, and one TopicNode per child. Top-level
 * topics (parent === null) default to open, nested ones to closed; the
 * orchestrator's `openMap` overrides that so scroll-to and flash can force
 * ancestors open.
 */
export function TopicNode(props: TopicNodeProps) {
  const { id, depth, done, pctOf, chipsOf, onToggleDone, openMap, onToggleOpen, registerAnchor, flashId } = props;
  // Hooks first: the links box is the only local state, closed on first render (SSR-safe).
  const [linksOpen, setLinksOpen] = useState(false);

  const t = T[id];
  if (!t) return null;

  const leaf = t.kids.length === 0;
  const isFlash = flashId === id;
  const chips = chipsOf(id);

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
        <button
          type="button"
          className="lk"
          title="Study links"
          aria-label={`Study links for ${t.title}`}
          aria-expanded={linksOpen}
          aria-controls={`links-${id}`}
          onClick={() => setLinksOpen((v) => !v)}
        >
          🔗
        </button>
        <div className="links" id={`links-${id}`} hidden={!linksOpen}>
          {linksOpen ? <TopicLinks links={linksFor(id)} /> : null}
        </div>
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
