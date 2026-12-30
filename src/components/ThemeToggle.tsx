'use client';

export interface ThemeToggleProps {
  light: boolean;
  onToggle: () => void;
}

/**
 * The header dark/light button (original lines 133-136): shows ☀️ while the
 * light theme is active, 🌙 otherwise. The `html.light` class itself is the
 * orchestrator's job; this is only the button.
 */
export function ThemeToggle({ light, onToggle }: ThemeToggleProps) {
  return (
    <button
      type="button"
      className="tab"
      id="theme"
      title="Dark / light"
      aria-label="Light theme"
      aria-pressed={light}
      onClick={onToggle}
    >
      {light ? '☀️' : '🌙'}
    </button>
  );
}

export default ThemeToggle;
