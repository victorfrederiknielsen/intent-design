import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { follow, type Follow } from '../lib/follow';
import { momentOf, type Moment } from '../lib/time';
import type { Tone } from '../lib/tone';
import { Working } from './working';

export type StatusProps = {
  tone?: Tone;
  /** For `running`: when it began. Then it needs no word, as the time says it. It is read out as “Works for 9 minutes”. */
  since?: Moment | null;
  /** With this or `onClick` it is a link to what it says. */
  href?: string;
  onClick?: Follow;
  /** Read out instead of the word: what it is about. */
  label?: string;
  /** Left on the link as `data-card`, for an app that finds its links by it. */
  card?: string | number;
  className?: string;
  children?: ReactNode;
};

// The word stands on its colour, but what works has its time on it instead.
// A state at rest has the ground of where you are. What takes that ground itself, or one near it, sets --resting, so that the word still stands on something.
const WORD: Record<Tone, string> = {
  idle: 'px-in-1 bg-[var(--resting,var(--fill))] text-in-ink-soft',
  running: 'text-in-active-ink',
  done: 'px-in-1 bg-in-done-ground text-in-done-ink',
  // What it is in can have the colour of asks already.
  you: 'px-in-1 bg-in-asks-ground text-in-asks-ink [&:where(.is-asking_*)]:px-0 [&:where(.is-asking_*)]:bg-transparent',
  fail: 'px-in-1 bg-in-failed-ground text-in-failed-ink',
};
// A state you can go to: its word is underlined like any link in a sentence.
const LINK = 'underline underline-offset-3 group-part-hover/status:decoration-2';
const LINK_YOU = 'group-part-hover/status:bg-in-asks-over [&:where(.is-asking_*)]:group-part-hover/status:bg-transparent';

/** Every state is a word on a ground of its own colour. What works has its time there, and a word beside it if it needs one. */
export function Status({ tone, since, href, onClick, label, card, className, children }: StatusProps) {
  const at = tone || 'idle', goes = !!(href || onClick);
  // Without a time the word beside the sign says it already.
  const inside = <>{tone === 'running' && <Working since={since} label={children && momentOf(since) === null ? undefined : 'Works'} spoken />}{children && <span data-slot="in-status-word" className={cx('in-status-word font-medium', WORD[at], goes && LINK, goes && at === 'you' && LINK_YOU)}>{children}</span>}</>;
  const all = { className: cx('in-status group/status inline-flex items-center gap-in-2 whitespace-nowrap text-in-small', goes && 'min-h-in-6 self-start', className), 'data-tone': at, 'aria-label': label || undefined, 'data-card': card || undefined };
  return goes ? <a data-slot="in-status" {...all} {...follow({ href }, onClick)}>{inside}</a> : <span data-slot="in-status" {...all}>{inside}</span>;
}
