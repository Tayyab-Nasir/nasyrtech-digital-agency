import type { CSSProperties } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';

const cells = Array.from({ length: 96 }, (_, index) => ({ row: Math.floor(index / 12), col: index % 12 }));

/** The same 12 × 8 diagonal reveal used by the homepage case studies. */
export function PixelReveal({ label = 'Explore the concept.', compact = false }: { label?: string; compact?: boolean }) {
  return <span className={`pixel-effect ${compact ? 'is-compact' : ''}`} aria-hidden="true">
    <span className="pixel-reveal">{cells.map(({ row, col }) => <i key={`${row}-${col}`} style={{
      left: `${col * 100 / 12}%`, top: `${row * 100 / 8}%`,
      '--pixel-in': `${(row + col) * .018}s`, '--pixel-out': `${((8 - row) + (12 - col)) * .012}s`,
    } as CSSProperties} />)}</span>
    <span className="pixel-effect-copy">{label}<ArrowUpRight size={34} /></span>
  </span>;
}
