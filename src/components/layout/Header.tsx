import type { ReactNode } from 'react';

export interface HeaderProps {
  /** The search input (client component). */
  search: ReactNode;
  /** The level/xp progress widget (client component). */
  progress: ReactNode;
  /** The dark/light toggle button (client component). */
  themeToggle: ReactNode;
  /** The signed-in user chip with the log-out button (client component). */
  account: ReactNode;
  /** The tab buttons row (client component). */
  tabs: ReactNode;
}

export function Header({ search, progress, themeToggle, account, tabs }: HeaderProps) {
  return (
    <header>
      <div className="bar">
        <h1>⚔️ HSC Syllabus Quest</h1>
        {search}
        {progress}
        {themeToggle}
        {account}
      </div>
      <div className="tabs" id="tabs" role="tablist" aria-label="Views">
        {tabs}
      </div>
    </header>
  );
}
