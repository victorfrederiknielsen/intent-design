import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { Tone } from '../lib/tone';

/** What a mark stands for. Without a tone it is the ink: the first amount of a chart. `idle` is the grey: the second amount, or what is neither good nor bad. */
export type KeyProps = { tone?: Tone; className?: string; /** The word, and a number if you have one. */ children: ReactNode };

/** The classes of a mark, for a part that draws one itself, such as Tally: these, and those of its tone. Each element needs its own data-slot too. */
export const KEY_MARK = 'in-key-mark block size-in-3 shrink-0 border-[color:CanvasText] forced-color-adjust-none [print-color-adjust:exact]';
// Flat and square, as it is for reading. Each colour stands off the page and off a bar: theme.js has the pairs. What waits for you takes the darker tone of its icon, as asks itself is too light for a mark this small.
// Where the browser chooses the colours a mark has the colour of text, and the shape tells apart what is neutral and what is wrong.
export const KEY_TONES = {
  first: 'bg-in-ink forced-colors:bg-[CanvasText]',
  running: 'bg-in-active forced-colors:bg-[CanvasText]',
  you: 'bg-in-asks-icon forced-colors:bg-[CanvasText]',
  done: 'bg-in-done forced-colors:bg-[CanvasText]',
  idle: 'bg-in-second forced-colors:border forced-colors:bg-[Canvas]',
  fail: 'bg-in-failed forced-colors:border-4 forced-colors:bg-[Canvas]',
};
// own measure mt-[calc((1lh-var(--space-3))/2)]: what is left of the first line above and below the mark, so that it stays in the middle of that line when the word wraps.
const BESIDE = 'mt-[calc((1lh-var(--space-3))/2)] self-start';

/** A mark and its word, so that a colour never speaks alone. */
export function Key({ tone, className, children }: KeyProps) {
  return <span data-slot="in-key" className={cx('in-key inline-flex max-w-full items-baseline gap-in-1 text-in-tiny text-in-ink-soft tabular-nums', className)}><i aria-hidden data-slot="in-key-mark" className={cx(KEY_MARK, BESIDE, KEY_TONES[tone || 'first'])} /><span data-slot="in-key-word" className="min-w-0 wrap-anywhere">{children}</span></span>;
}
