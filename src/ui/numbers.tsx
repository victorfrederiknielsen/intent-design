import { Children, isValidElement, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Room } from './room';

export type NumbersItem = {
  /** What it counts. Each has a name of its own. */
  name: string;
  /** As you write it, such as “$20.00”. null is not known: it shows a question mark, and `about` says why. */
  value: ReactNode;
  /** A Trend: how it went, day by day. */
  trend?: ReactNode;
  /** A few words under it: one text, or several beside each other, such as a Key for each part of it. */
  about?: ReactNode;
};
export type NumbersProps = { /** What they are the numbers of, read out. */ label?: string; items: readonly (NumbersItem | null | undefined | false)[]; /** Of the band, such as other columns. */ className?: string };

// The names, the values and the words of all of them stand on the same three lines. A number has a line at its left and on top, and those of the first column and row fall outside the band.
// own measure px-[var(--side)]: the sides of the bands around it, which are others in an aside.
const NUMBER = 'in-number -mt-px -ml-px grid row-span-3 grid-rows-subgrid content-start gap-y-in-1 border-t border-l border-in-line px-[var(--side)] py-in-4 text-in-tiny text-in-ink-soft';
// With little room it is a list: the name with its value at the end, and the words under both.
const AS_LIST = '@max-in-narrow:row-auto @max-in-narrow:grid-cols-[minmax(0,1fr)_fit-content(70%)] @max-in-narrow:grid-rows-none @max-in-narrow:items-center @max-in-narrow:gap-x-in-3 @max-in-narrow:py-in-3';

/** The figures of a period, side by side in one band. How many stand beside each other follows from its own width. */
export function Numbers({ label, items, className }: NumbersProps) {
  const all = items.filter((n): n is NumbersItem => !!n);
  if (!all.length) return null;
  const many = all.length, columns = cx('grid-cols-1', many > 1 && '@in-narrow:grid-cols-2', many === 3 && '@in-middle:grid-cols-3', many > 3 && '@in-wide:grid-cols-4');
  // The last of an odd number has the row to itself, so there is no hole.
  const last = many > 1 && many % 2 ? cx('@in-narrow:col-span-full', many === 3 ? '@in-middle:col-auto' : '@in-wide:col-auto') : '';
  return <Room><dl aria-label={label} data-slot="in-numbers" className={cx('in-numbers m-0 grid overflow-clip border-b border-in-line', columns, className)}>{all.map((n, at) => {
    const about = Children.toArray(n.about);
    return <div key={n.name} data-slot="in-number" className={cx(NUMBER, AS_LIST, at === many - 1 && last)}>
      <dt data-slot="in-number-name" className="in-number-name self-end text-in-small wrap-anywhere @max-in-narrow:self-center @max-in-narrow:text-in-ink">{n.name}</dt>
      <dd data-slot="in-number-value" className="in-number-value m-0 flex min-w-0 flex-wrap items-end justify-between gap-x-in-3 gap-y-in-1 text-in-ink @max-in-narrow:flex-row-reverse @max-in-narrow:justify-start"><span data-slot="in-number-is" className="min-w-0 text-in-prose-2 font-semibold leading-in-tight wrap-anywhere tabular-nums @max-in-narrow:text-right">{n.value ?? <><span aria-hidden data-slot="in-number-unknown" className="text-in-ink-soft">?</span><span data-slot="in-heard" className="in-heard sr-only">not known</span></>}</span>{n.trend}</dd>
      {about.length > 0 && <dd data-slot="in-number-about" className="m-0 flex min-w-0 flex-wrap content-start gap-x-in-3 tabular-nums @max-in-narrow:col-span-full">{about.map((x, i) => <span key={isValidElement(x) ? x.key : i} data-slot="in-number-word" className="min-w-0 wrap-anywhere">{x}</span>)}</dd>}
    </div>;
  })}</dl></Room>;
}
