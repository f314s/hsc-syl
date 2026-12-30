import type { ReactNode } from 'react';

export interface ChipProps {
  children: ReactNode;
}

/** One CT chip, e.g. `HY CT-1`. Styled by `.chip` (inherits --c from its card/topic ancestor). */
export function Chip({ children }: ChipProps) {
  return <span className="chip">{children}</span>;
}

export default Chip;
