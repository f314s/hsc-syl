import { Fragment } from 'react';
import type { YearKey } from '@/lib/types';
import type { TreeHandlers, DetailsHandlers } from '@/lib/types';
import { styleVars } from '@/lib/style';
import { subs, SS, YEARS, termsOfYear } from '@/data/syllabus';
import Pills from '@/components/Pills';
import TermBlock from '@/components/TermBlock';

export interface SubjectViewProps extends TreeHandlers, DetailsHandlers {
  sid: string;
  onSelectSubject: (sid: string) => void;
}

const YEAR_LIST: readonly YearKey[] = [1, 2];

/**
 * "By subject" tab (original render() subject branch, line 113-114):
 * subject pills, then for each year with terms an h2 heading and a card of
 * term blocks. Guarded: unknown subject id renders nothing.
 */
export function SubjectView(props: SubjectViewProps) {
  const { sid, onSelectSubject, ...handlers } = props;

  if (!SS[sid] || !subs.some(s => s.id === sid)) return null;

  const style = styleVars(SS[sid]);

  return (
    <>
      <Pills
        label="Subjects"
        items={subs.map(s => ({
          value: s.id,
          label: `${SS[s.id].i} ${s.name.split(' (')[0]}`,
          style: SS[s.id],
          active: s.id === sid,
        }))}
        onSelect={onSelectSubject}
      />
      {YEAR_LIST.map(y => {
        const ks = termsOfYear(sid, y);
        if (!ks.length) return null;
        return (
          <Fragment key={y}>
            <h2 style={style}>{YEARS[y]}</h2>
            <div className="card" style={style}>
              {ks.map(k => (
                <TermBlock key={k} {...handlers} sid={sid} term={k} />
              ))}
            </div>
          </Fragment>
        );
      })}
    </>
  );
}
