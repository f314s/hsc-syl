import type { ThemeStyle } from '@/lib/types';
import { styleVars } from '@/lib/style';

export interface PillItem {
  value: string;
  label: string;
  style?: ThemeStyle;
  active: boolean;
}

export interface PillsProps {
  items: PillItem[];
  onSelect: (value: string) => void;
  label?: string;
}

/**
 * The sub-tab pill row (original `pills(items, cur, attr)`): a `.tabs.sub`
 * strip of `.tab` buttons, the current one carrying `.on` and its theme
 * colours via --c/--on.
 */
export function Pills({ items, onSelect, label }: PillsProps) {
  return (
    <div className="tabs sub" role="group" aria-label={label}>
      {items.map((it) => (
        <button
          key={it.value}
          type="button"
          className={'tab' + (it.active ? ' on' : '')}
          style={it.style ? styleVars(it.style) : undefined}
          aria-pressed={it.active}
          onClick={() => onSelect(it.value)}
        >
          {it.label}
        </button>
      ))}
    </div>
  );
}

export default Pills;
