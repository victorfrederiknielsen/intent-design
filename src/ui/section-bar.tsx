import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export type SectionBarProps = { title: ReactNode; count?: ReactNode; /** Stands at the end. */ right?: ReactNode; className?: string; children?: ReactNode };

/** The classes of a bar, also for one that opens what is under it. */
// How much room is above and below stands in section-bar.css.
// With `is-one` on it a bar keeps its height, whatever comes into it.
// own measure min-h-[var(--bar-height)]: every bar is as high as the others, also with nothing but a title.
// own measure px-[var(--gutter,var(--space-6))]: the sides of what it is in, such as a conversation in the middle of a page, or else those of the page.
export const BAR = 'in-bar flex min-h-[var(--bar-height)] flex-wrap items-center gap-x-in-2 gap-y-in-1 border-b border-in-line bg-in-band [--timer-done:var(--done-fill)] [--timer-stuck:var(--failed-fill)] px-[var(--gutter,var(--space-6))] text-in-small max-md:px-in-4 [&:where(.is-one)]:flex-nowrap';
export const BAR_TITLE = 'in-bar-title text-in-small font-semibold text-in-ink [&:where(.is-one>*)]:min-w-0 [&:where(.is-one>*)]:flex-1 [&:where(.is-one>*)]:truncate';
export const BAR_COUNT = 'ml-in-2 font-normal text-in-ink-soft tabular-nums';

export function SectionBar({ title, count, right, className, children }: SectionBarProps) {
  return <div data-slot="in-bar" className={cx(BAR, className)}>
    <h2 data-slot="in-bar-title" className={BAR_TITLE}>{title}{count !== undefined && <span data-slot="in-bar-count" className={BAR_COUNT}>{count}</span>}</h2>{children}
    {right !== undefined && <><span data-slot="in-spacer" className="flex-1" /><span data-slot="in-bar-right" className="in-bar-right flex flex-wrap items-center gap-x-in-4 gap-y-in-1 text-in-tiny text-in-ink-soft">{right}</span></>}
  </div>;
}
