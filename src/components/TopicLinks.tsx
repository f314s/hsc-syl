import type { StudyLink } from '@/lib/types';

export interface TopicLinksProps {
  links: StudyLink[];
}

/**
 * The study-link anchors for one topic (original `linksFor` returned HTML).
 * The exact YouTube search keeps `class="yt"` and its `title`; every other
 * anchor has no class, exactly like the original.
 *
 * The anchors are a fragment: the single `.links` box they sit in is owned by
 * TopicNode (it carries the `hidden` toggle), exactly like the original's
 * `<div class="links" hidden>` filled once on first open.
 */
export function TopicLinks({ links }: TopicLinksProps) {
  return (
    <>
      {links.map((l) => (
        <a
          key={l.url}
          href={l.url}
          target="_blank"
          rel="noopener noreferrer"
          className={l.yt ? 'yt' : undefined}
          title={l.title}
        >
          {l.name}
        </a>
      ))}
    </>
  );
}

export default TopicLinks;
