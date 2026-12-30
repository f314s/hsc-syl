import type { YearKey } from '@/lib/types';
import type { TreeHandlers, DetailsHandlers } from '@/lib/types';
import { styleVars } from '@/lib/style';
import { subs, SS, YEARS, YS, termsOfYear, subjName } from '@/data/syllabus';
import Pills from '@/components/Pills';
import TermBlock from '@/components/TermBlock';

export interface YearViewProps extends TreeHandlers, DetailsHandlers {
  year: YearKey;
  onSelectYear: (year: YearKey) => void;
}

const YEAR_LIST: readonly YearKey[] = [1, 2];

/**
 * "By year" tab (original render() year branch, line 116):
 * year pills, then a grid of subject cards (only subjects with terms in the
 * selected year), each with an h3 ribbon and its term blocks.
 */
export function YearView(props: YearViewProps) {
  const { year, onSelectYear, ...handlers } = props;

  return (
    <>
      <Pills
        label="Years"
        items={YEAR_LIST.map(y => ({
          value: String(y),
          label: YEARS[y],
          style: YS[y],
          active: y === year,
        }))}
        onSelect={v => onSelectYear(Number(v) as YearKey)}
      />
      {/* Screen-reader h2 so the cards' h3 headings never skip a level from the
          page h1 (subject view has a visible h2 per year; this view does not). */}
      <h2 className="sr-only">{YEARS[year]}</h2>
      <div className="grid">
        {subs.map(s => {
          const ks = termsOfYear(s.id, year);
          if (!ks.length) return null;
          return (
            <div key={s.id} className="card" style={styleVars(SS[s.id])}>
              <h3>
                {SS[s.id].i} {subjName(s.id)}
              </h3>
              {ks.map(k => (
                <TermBlock key={k} {...handlers} sid={s.id} term={k} />
              ))}
            </div>
          );
        })}
      </div>
    </>
  );
}
