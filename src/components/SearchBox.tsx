'use client';

import type { RefObject } from 'react';

export interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
  inputRef: RefObject<HTMLInputElement>;
}

/**
 * The header search input (original line 48). The placeholder keeps the two
 * spaces before `( / )` exactly as the original. The orchestrator owns focus
 * (the `/` shortcut) through `inputRef`.
 */
export function SearchBox({ value, onChange, inputRef }: SearchBoxProps) {
  return (
    <input
      ref={inputRef}
      id="q"
      type="search"
      placeholder={'Search topics…  ( / )'}
      autoComplete="off"
      aria-label="Search topics"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export default SearchBox;
