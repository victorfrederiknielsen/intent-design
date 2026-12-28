import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export type SetupRow = {
  id?: string | number;
  title: ReactNode;
  /** With numbers the order counts, and it is an ordered list. */
  number?: ReactNode;
  /** What you set, beside the name. */
  choices?: ReactNode;
  /** A second line, for what happens otherwise. */
  more?: { label: ReactNode; choice: ReactNode };
  /** What you should know about what is set. */
  note?: ReactNode;
  /** Moving it or taking it out. */
  actions?: ReactNode;
  /** A form that opens under it. */
  detail?: ReactNode;
};

export type SetupProps = { rows: readonly SetupRow[]; label?: string; /** Of the list. Each row is `[&>li]:`. */ className?: string };

// The names, what you set and its buttons are three columns that every row shares. On a phone what you set goes under the name.
const LIST = 'in-setup grid grid-cols-[minmax(0,1fr)_auto_auto] max-md:grid-cols-[minmax(0,1fr)_auto]';
const ROW = 'in-setup-row col-span-full grid grid-cols-subgrid items-center gap-x-in-4 gap-y-in-2 border-b border-in-line px-in-6 py-in-3 max-md:px-in-4';
// What you choose from is as wide in every row, and on a phone as wide as there is room.
// own measure [&>:where([data-slot=in-select])]:w-[calc(var(--unit)*54)]: the name of a model or an agent fits.
// own measure max-md:[&>:where([data-slot=in-select])]:flex-[1_1_calc(var(--unit)*36)]: as narrow as a Select gets, so two of them fit on a phone.
const CHOICES = 'in-setup-choices flex flex-wrap gap-in-2 max-md:col-span-full max-md:row-start-2 [&>:where([data-slot=in-select])]:w-[calc(var(--unit)*54)] max-md:[&>:where([data-slot=in-select])]:w-auto max-md:[&>:where([data-slot=in-select])]:min-w-0 max-md:[&>:where([data-slot=in-select])]:flex-[1_1_calc(var(--unit)*36)]';
// own measure min-w-[calc(var(--unit)*18)]: two buttons with an icon, so nothing moves when a row has only one.
const ACTIONS = 'in-setup-actions flex min-w-[calc(var(--unit)*18)] justify-end';
const MORE = 'in-setup-more col-span-full flex flex-wrap items-center gap-x-in-1 text-in-small text-in-ink-soft';

/** How something goes, one line for each thing that you can set. */
export function Setup({ rows, label, className }: SetupProps) {
  // With numbers everything under a name starts where the name does.
  const order = rows.some((r) => r.number), ends = rows.some((r) => r.actions), List = order ? 'ol' : 'ul', more = cx(MORE, order && 'pl-in-6');
  return <List aria-label={label} data-slot="in-setup" className={cx(LIST, className)}>{rows.map((r, i) => <li key={r.id || i} data-slot="in-setup-row" className={ROW}>
    <div data-slot="in-setup-name" className="in-setup-name flex min-w-0 items-baseline wrap-anywhere">{order && <span aria-hidden data-slot="in-setup-number" className="in-setup-number w-in-6 shrink-0 text-in-ink-soft">{r.number}</span>}<strong data-slot="in-setup-title" className="text-in-text font-semibold">{r.title}</strong></div>
    <div data-slot="in-setup-choices" className={cx(CHOICES, order && 'max-md:pl-in-6')}>{r.choices}</div>{ends && <div data-slot="in-setup-actions" className={ACTIONS}>{r.actions}</div>}
    {r.more && <div data-slot="in-setup-more" className={more}><span data-slot="in-setup-words">{r.more.label}</span>{r.more.choice}</div>}{r.note && <p data-slot="in-setup-more" className={more}>{r.note}</p>}{r.detail && <div data-slot="in-setup-detail" className={cx('in-setup-detail col-span-full py-in-2 text-in-small text-in-ink', order && 'pl-in-6')}>{r.detail}</div>}
  </li>)}</List>;
}
