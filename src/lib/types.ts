// Shared types for the HSC Syllabus Quest data layer and components.
// Pure type declarations only: no runtime code, no React, no DOM assumptions.

/** The four terms, in syllabus order: Half-Yearly, Year Final, Pre-Test, Test. */
export type TermKey = 'HY' | 'YF' | 'PT' | 'TT';

/** The three top-level browse tabs. */
export type TabKey = 'subject' | 'exam' | 'year';

/** Academic year: 1 = Class XI, 2 = Class XII. */
export type YearKey = 1 | 2;

/** A topic node exactly as it appears in the raw syllabus JSON. */
export interface RawTopic {
  id: string;
  title: string;
  /** Paper this topic belongs to ('1st' | '2nd'); inherited from the parent when omitted. */
  paper?: string;
  /** Chapter number, when the source lists one. */
  chapter?: number;
  /** Child topics; absent for leaves. */
  children?: RawTopic[];
}

/** One class test (CT) entry of a term. */
export interface CtData {
  no: number;
  /** Topic ids covered, as written in the source (may name non-leaf topics). */
  topics: string[];
  cq?: number;
  short?: number;
  note?: string;
  format?: string;
  marks?: number;
}

/** One term of one subject in the raw syllabus JSON. */
export interface TermData {
  year: YearKey;
  exam_marks?: Record<string, number>;
  topics: RawTopic[];
  cts?: CtData[];
  /** Earlier terms whose topics the term-final exam also covers. */
  includes_all_of?: TermKey[];
  note?: string;
}

/** One subject in the raw syllabus JSON. */
export interface SubjectData {
  id: string;
  name: string;
  papers: string[];
  terms: Partial<Record<TermKey, TermData>>;
}

/** The whole syllabus JSON document. */
export interface SyllabusData {
  terms: Record<TermKey, string>;
  subjects: SubjectData[];
}

/** Flattened topic node, derived from RawTopic by the walk. */
export interface TopicNode {
  id: string;
  title: string;
  sid: string;
  term: TermKey;
  year: YearKey;
  paper?: string;
  parent: string | null;
  kids: string[];
}

/** One exam (CT or term-final); its ids are leaf topic ids, de-duplicated in order. */
export interface Exam {
  sid: string;
  term: TermKey;
  kind: 'CT' | 'EX';
  label: string;
  ids: string[];
  note: string;
}

export interface ThemeStyle {
  c: string;
  on: string;
}
export interface SubjectStyle extends ThemeStyle {
  i: string;
}

/** Map of leaf-topic id to done-flag. */
export interface DoneMap {
  [id: string]: boolean;
}

/** Handlers/data every tree-rendering component receives. */
export interface TreeHandlers {
  done: DoneMap;
  pctOf: (ids: string[]) => number;
  chipsOf: (id: string) => string[];
  onToggleDone: (id: string, checked: boolean) => void;
}
/** Open/flash/anchor state for collapsible + scroll-to behaviour. */
export interface DetailsHandlers {
  openMap: Record<string, boolean>;
  onToggleOpen: (id: string, open: boolean) => void;
  registerAnchor: (id: string, el: HTMLElement | null) => void;
  flashId: string | null;
}

export interface SearchResult {
  topic: TopicNode;
  score: number;
}

export interface StudyLink {
  name: string;
  url: string;
  yt?: boolean;
  title?: string;
}
