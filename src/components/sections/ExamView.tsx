import type { TermKey } from '@/lib/types';
import type { TreeHandlers, DetailsHandlers } from '@/lib/types';
import { subs, TERMS, TN, TS } from '@/data/syllabus';
import Pills from '@/components/Pills';
import ExamCard from '@/components/ExamCard';

export interface ExamViewProps extends TreeHandlers, DetailsHandlers {
  term: TermKey;
  onSelectTerm: (term: TermKey) => void;
  onGo: (id: string) => void;
}

/**
 * "By exam" tab (original render() exam branch, line 115):
 * term pills, then a grid of exam cards (one per subject that has the term;
 * ExamCard itself returns null for subjects without it, as the original
 * examCard returned '').
 */
export function ExamView(props: ExamViewProps) {
  const { term, onSelectTerm, onGo, ...handlers } = props;

  return (
    <>
      <Pills
        label="Exams"
        items={TERMS.map(k => ({
          value: k,
          label: TN[k],
          style: TS[k],
          active: k === term,
        }))}
        onSelect={v => onSelectTerm(v as TermKey)}
      />
      {/* Screen-reader h2 so the cards' h3 headings never skip a level from the
          page h1 (subject view has a visible h2 per year; this view does not). */}
      <h2 className="sr-only">{TN[term]}</h2>
      <div className="grid">
        {subs.map(s => (
          <ExamCard key={s.id} {...handlers} sid={s.id} term={term} onGo={onGo} />
        ))}
      </div>
    </>
  );
}
