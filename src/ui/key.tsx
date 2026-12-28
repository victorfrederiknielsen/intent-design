import type { ReactNode } from 'react';
import type { Tone } from '../lib/tone';

/** What a mark stands for. Without a tone it is the ink: the first amount of a chart. `idle` is the grey: the second amount, or what is neither good nor bad. */
export type KeyProps = { tone?: Tone; /** The word, and a number if you have one. */ children: ReactNode };

/** A mark and its word, so that a colour never speaks alone. */
export function Key({ tone, children }: KeyProps) {
  return <span className="in-key"><i aria-hidden className={`in-key-mark is-${tone || 'first'}`} /><span className="in-key-word">{children}</span></span>;
}
