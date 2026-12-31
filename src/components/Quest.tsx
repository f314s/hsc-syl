'use client';

// Client orchestrator for HSC Syllabus Quest.
// Owns the view state the original single-file app kept in its `S` object
// (hsc-syllabus_colored.html line 107) plus the search query, the open/details
// map, the scroll-anchor registry and the flash state; composes the layout and
// section components. No direct DOM access beyond element refs.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { DetailsHandlers, TabKey, TermKey, TreeHandlers, YearKey } from '@/lib/types';
import { T, chipList, pctOf as calcPct, subs } from '@/data/syllabus';
import { norm, searchTopics } from '@/lib/search';
import { scrollElementIntoView } from '@/lib/scroll';
import { useDone } from '@/hooks/useDone';
import { useTheme } from '@/hooks/useTheme';
import { useHotkeys } from '@/hooks/useHotkeys';
import { useFlash } from '@/hooks/useFlash';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AccountMenu } from '@/components/AccountMenu';
import { SearchBox } from '@/components/SearchBox';
import { ProgressBar } from '@/components/ProgressBar';
import { ThemeToggle } from '@/components/ThemeToggle';
import { TabBar } from '@/components/TabBar';
import { SubjectView } from '@/components/sections/SubjectView';
import { ExamView } from '@/components/sections/ExamView';
import { YearView } from '@/components/sections/YearView';
import { SearchResults } from '@/components/sections/SearchResults';

const TAB_KEYS: TabKey[] = ['subject', 'exam', 'year'];

export interface QuestProps {
  /** Signed-in username (from the server-side session); shown in the header. */
  username: string;
}

export default function Quest({ username }: QuestProps) {
  // Original `S` (line 107) plus the search query.
  const [tab, setTab] = useState<TabKey>('subject');
  const [sid, setSid] = useState<string>(subs[0].id);
  const [term, setTerm] = useState<TermKey>('HY');
  const [year, setYear] = useState<YearKey>(1);
  const [query, setQuery] = useState('');

  // Every <details> the user (or `go`) has opened, by topic id, and every
  // anchor element registered by the section views, by topic id.
  const [openMap, setOpenMap] = useState<Record<string, boolean>>({});
  const searchRef = useRef<HTMLInputElement>(null);
  const anchors = useRef<Map<string, HTMLElement>>(new Map());

  const { done, setDone } = useDone();
  const { light, toggle } = useTheme();
  const { flashId, trigger } = useFlash();

  // Set by `go()`; consumed by the effect below after the DOM commit so the
  // target's anchor exists before we scroll to it and flash it.
  const [pendingGo, setPendingGo] = useState<{ id: string; nonce: number } | null>(null);

  const registerAnchor = useCallback((id: string, el: HTMLElement | null) => {
    if (el) anchors.current.set(id, el);
    else anchors.current.delete(id);
  }, []);

  const onToggleOpen = useCallback((id: string, open: boolean) => {
    setOpenMap((prev) => ({ ...prev, [id]: open }));
  }, []);

  const pctOf = useCallback((ids: string[]) => calcPct(ids, done), [done]);

  const treeHandlers: TreeHandlers = useMemo(
    () => ({ done, pctOf, chipsOf: chipList, onToggleDone: setDone }),
    [done, pctOf, setDone],
  );

  const detailsHandlers: DetailsHandlers = useMemo(
    () => ({ openMap, onToggleOpen, registerAnchor, flashId }),
    [openMap, onToggleOpen, registerAnchor, flashId],
  );

  // Original `go(id)` (lines 129-130): clear the query, switch to the subject
  // tab on the target's subject, open every ancestor <details>, then scroll the
  // target into view (block: center) and flash it.
  const go = useCallback((id: string) => {
    const target = T[id];
    if (!target) return;
    setQuery('');
    setTab('subject');
    setSid(target.sid);
    setOpenMap((prev) => {
      const next = { ...prev };
      let p = target.parent;
      while (p) {
        next[p] = true;
        p = T[p]?.parent ?? null;
      }
      return next;
    });
    setPendingGo({ id, nonce: Date.now() });
  }, []);

  // Scroll + flash once the state changes from `go()` have committed and the
  // section views have registered their anchors.
  useEffect(() => {
    if (!pendingGo) return;
    const el = anchors.current.get(pendingGo.id);
    if (!el) return; // anchor not registered yet; the next state render retries
    // Move keyboard focus to the revealed topic's own control (the leaf's
    // checkbox or the branch's <summary>) before scrolling. The row that was
    // activated (search result / exam-list button) has just unmounted, so
    // without this focus would drop to <body> for keyboard users.
    el.querySelector<HTMLElement>('summary, input')?.focus({ preventScroll: true });
    scrollElementIntoView(el);
    trigger(pendingGo.id);
    setPendingGo(null);
  }, [pendingGo, trigger]);

  const onSelectSubject = useCallback((next: string) => setSid(next), []);
  const onSelectTerm = useCallback((next: TermKey) => setTerm(next), []);
  const onSelectYear = useCallback((next: YearKey) => setYear(next), []);

  // Original tab click (line 139): `S.tab=d.tab; qEl.value=''; render()`.
  const onSelectTab = useCallback((k: TabKey) => {
    setTab(k);
    setQuery('');
  }, []);

  // Original keydown listener (lines 142-145): `/` focuses search unless
  // typing, Escape clears + blurs, 1/2/3 switch tabs unless typing.
  const onFocusSearch = useCallback(() => {
    searchRef.current?.focus();
  }, []);
  const onEscape = useCallback(() => {
    setQuery('');
    searchRef.current?.blur();
  }, []);
  const onTabKey = useCallback((index: number) => {
    const k = TAB_KEYS[index];
    if (!k) return;
    setTab(k);
    setQuery('');
  }, []);
  useHotkeys({ onFocusSearch, onEscape, onTabKey });

  // Original `search(q)`: `q=norm(q).trim(); if(!q){render(); return}` — a
  // blank/whitespace query falls back to the active tab view; a non-blank one
  // replaces the tab content with the ranked results regardless of `tab`.
  const searching = norm(query).trim().length > 0;
  const results = useMemo(() => searchTopics(query), [query]);

  return (
    <>
      <Header
        search={<SearchBox value={query} onChange={setQuery} inputRef={searchRef} />}
        progress={<ProgressBar done={done} />}
        themeToggle={<ThemeToggle light={light} onToggle={toggle} />}
        account={<AccountMenu username={username} />}
        tabs={<TabBar tab={tab} onSelect={onSelectTab} />}
      />
      <main id="main">
        {searching ? (
          <SearchResults results={results} onGo={go} />
        ) : tab === 'subject' ? (
          <SubjectView
            {...treeHandlers}
            {...detailsHandlers}
            sid={sid}
            onSelectSubject={onSelectSubject}
          />
        ) : tab === 'exam' ? (
          <ExamView
            {...treeHandlers}
            {...detailsHandlers}
            term={term}
            onSelectTerm={onSelectTerm}
            onGo={go}
          />
        ) : (
          <YearView
            {...treeHandlers}
            {...detailsHandlers}
            year={year}
            onSelectYear={onSelectYear}
          />
        )}
      </main>
      <Footer />
    </>
  );
}
