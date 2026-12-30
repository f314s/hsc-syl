import type { SearchResult } from '@/lib/types';
import { styleVars } from '@/lib/style';
import { SS, chipList } from '@/data/syllabus';
import { crumbOf } from '@/lib/search';
import Chip from '@/components/Chip';

export interface SearchResultsProps {
  results: SearchResult[];
  onGo: (id: string) => void;
}

/**
 * Search results card (original search(), line 128): a header with the result
 * count, then one button.res per hit (icon + title + CT chips, then the crumb
 * line), or the "No matches." message when empty. The original used
 * <div class="res" data-go>; here each row is a type="button" button and its
 * two rows are block spans so the content stays valid inside a button.
 */
export function SearchResults({ results, onGo }: SearchResultsProps) {
  const count = results.length;

  return (
    <div className="card">
      <div className="mut srch-head">
        {count} result{count === 1 ? '' : 's'}
      </div>
      {count === 0 ? (
        <div className="mut srch-empty">No matches.</div>
      ) : (
        results.map(({ topic }) => (
          <button
            key={topic.id}
            type="button"
            className="res"
            style={styleVars(SS[topic.sid])}
            onClick={() => onGo(topic.id)}
          >
            <span style={{ display: 'block' }}>
              {SS[topic.sid].i} {topic.title}
              {chipList(topic.id).map(c => (
                <Chip key={c}>{c}</Chip>
              ))}
            </span>
            <span className="crumb" style={{ display: 'block' }}>
              {crumbOf(topic.id)}
            </span>
          </button>
        ))
      )}
    </div>
  );
}
