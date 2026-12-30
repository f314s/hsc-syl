'use client';

import type { TabKey, ThemeStyle } from '@/lib/types';
import { styleVars } from '@/lib/style';

export const TABS: { key: TabKey; label: string; style: ThemeStyle }[] = [
  { key: 'subject', label: '🧭 By subject', style: { c: '#ec4899', on: '#fff' } },
  { key: 'exam', label: '📝 By exam', style: { c: '#06b6d4', on: '#001a1f' } },
  { key: 'year', label: '📅 By year', style: { c: '#fbbf24', on: '#1a1400' } },
];

export interface TabBarProps {
  tab: TabKey;
  onSelect: (tab: TabKey) => void;
}

/**
 * Renders the three top-level tab buttons (original line 111). The Header
 * wrapper already supplies `<div className="tabs" id="tabs" role="tablist">`.
 */
export function TabBar({ tab, onSelect }: TabBarProps) {
  return (
    <>
      {TABS.map((t) => (
        <button
          key={t.key}
          type="button"
          role="tab"
          aria-selected={tab === t.key}
          className={'tab' + (tab === t.key ? ' on' : '')}
          style={styleVars(t.style)}
          onClick={() => onSelect(t.key)}
        >
          {t.label}
        </button>
      ))}
    </>
  );
}

export default TabBar;
