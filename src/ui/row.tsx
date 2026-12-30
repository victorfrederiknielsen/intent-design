import { Children, createContext, isValidElement, useContext, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { follow, type Follow } from '../lib/follow';
import { Room } from './room';

export type RowProps = { title: ReactNode; /** Beside the title. */ meta?: ReactNode; /** A Source with words of its own: where it is kept, such as its pull request. The title is then the link to the row, and this is a second one. */ source?: ReactNode; /** A Status. */ status?: ReactNode; /** What it asks or says. */ reason?: ReactNode; /** The reason is what went wrong. */ failed?: boolean; age?: ReactNode; /** It is the one you look at. */ current?: boolean; /** The name goes on in the next line. Without it a name that is too long is cut. In Rows every name does. */ wrap?: boolean; href?: string; onClick?: Follow; className?: string };

/** Quiet words beside a name. The place says how much room is between them, as ml-in-2 in a line. */
export const ROW_META = 'in-row-meta text-in-tiny font-normal text-in-ink-soft';

// Rows says to each Row that it stands in a list. So the row chooses its columns in the code, and a class of an app wins from them in both places.
const Listed = createContext(false);

const ROW = 'in-row grid items-center gap-x-in-4 gap-y-in-1 border-b border-in-line py-in-2 text-in-small transition-[background-color] duration-in-fast ease-[ease] part-focus-visible:-outline-offset-2';
// own measure grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)_minmax(0,1.6fr)_calc(var(--unit)*14)]: rows that know nothing of each other still have their columns under each other, so the one of the age has a width of its own.
const ALONE = 'px-in-6 max-md:px-in-4 grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)_minmax(0,1.6fr)_calc(var(--unit)*14)] max-md:grid-cols-[minmax(0,1fr)_auto]';
// own measure px-[var(--side)]: the sides of the bands around it, which are others in an aside.
const IN_LIST = 'col-span-full grid-cols-subgrid px-[var(--side)]';
// The word of a state stands on something here too: at rest on the ground of the page, and else on more of its colour, as the fill takes most of it away in a dark theme.
const CURRENT = 'bg-in-fill [--resting:var(--ground)] [--done-ground:var(--done-fill)] [--failed-ground:var(--failed-fill)] [--asks-ground:var(--asks-fill)] [--active-ground:var(--active-fill)] [--timer-waits:var(--ground)]';
const OTHER = 'part-hover:bg-in-hover part-hover:[--resting:var(--ground)] part-hover:[--timer-works:var(--active-fill)] part-hover:[--timer-done:var(--done-fill)] part-hover:[--timer-stuck:var(--failed-fill)]';

/** The classes of a Row, for an element that cannot be one, such as the link of a router or a row with other columns. Give that element data-slot="in-row" too. `current` is the one you look at, and any other can be pressed. Its sides and its columns are not in it: a Row that stands alone has px-in-6 max-md:px-in-4. */
export function rowLook({ current }: { current?: boolean } = {}): string {
  return cx(ROW, current ? CURRENT : OTHER);
}

// With a source the title is the link, and its area is the whole row. What else you can press lies above it.
const SOURCED = 'has-source relative isolate [&_:where(a,button):where(:not([data-slot=in-row-link]))]:relative [&_:where(a,button):where(:not([data-slot=in-row-link]))]:z-1';
const LINK = 'in-row-link outline-none after:absolute after:inset-0 after:content-[""] part-focus-visible:after:outline-2 part-focus-visible:after:outline-in-edge part-focus-visible:after:-outline-offset-2';

// The places in a list. In a wide one all stand on one line: the name, the state, the source, the reason and the age.
// With less room there are two: the name with its state and age, and under it the source and the reason.
// In a narrow one there are three: the reason has the last one to itself. Without a source it takes that place, beside the age. The state stands on two columns and the age on one, so a long state takes no room from the source.
const NAME_AT = '[grid-area:1/1] wrap-anywhere @max-in-wide:[grid-area:1/1/auto/3] @max-in-narrow:[grid-area:1/1]';
const STATUS_AT = '[grid-area:1/2] @max-in-wide:[grid-area:1/3] @max-in-wide:justify-self-end @max-in-narrow:[grid-area:1/2/auto/4]';
const REASON_AT = '[grid-area:1/4] @max-in-wide:[grid-area:2/1/auto/5] @max-in-narrow:[grid-area:2/1/auto/3]';
const REASON_BESIDE = '[grid-area:1/4] @max-in-wide:[grid-area:2/2/auto/5] @max-in-narrow:[grid-area:3/1/auto/4]';
const AGE_AT = '[grid-area:1/5] @max-in-wide:[grid-area:1/4] @max-in-narrow:[grid-area:auto/3]';
// The name and its source are two cells there.
const SOURCE_AT = 'contents [&>:where(:not([data-slot=in-row-name]))]:min-w-0 [&>:where(:not([data-slot=in-row-name]))]:justify-self-start [&>:where(:not([data-slot=in-row-name]))]:[grid-area:1/3] @max-in-wide:[&>:where(:not([data-slot=in-row-name]))]:[grid-area:2/1] @max-in-narrow:[&>:where(:not([data-slot=in-row-name]))]:[grid-area:2/1/auto/3]';

export function Row({ title, meta, source, status, reason, failed, age, current, wrap, href, onClick, className }: RowProps) {
  const listed = useContext(Listed), way = { ...follow({ href }, onClick), 'aria-current': current ? 'true' as const : undefined }, look = cx(rowLook({ current }), listed ? IN_LIST : ALONE);
  const beside = meta && <span data-slot="in-row-meta" className={cx(ROW_META, 'ml-in-2')}>{meta}</span>, name = listed ? NAME_AT : wrap ? 'wrap-anywhere' : 'truncate';
  const rest = <>{status && <span data-slot="in-row-status" className={cx('in-row-status', listed && STATUS_AT)}>{status}</span>}
    {/* The reason is what an agent asks or says: it wraps, it is never cut. */}
    {reason && <span data-slot="in-row-reason" className={cx('in-row-reason min-w-0 wrap-anywhere', failed ? 'text-in-failed-ink' : 'text-in-ink-soft', !listed ? 'max-md:col-start-1' : source ? REASON_BESIDE : REASON_AT)}>{reason}</span>}
    {age && <span data-slot="in-row-age" className={cx('in-row-age whitespace-nowrap text-right text-in-tiny text-in-ink-soft', listed ? AGE_AT : '-col-start-2 max-md:col-start-2')}>{age}</span>}</>;
  // A link cannot stand in a link. The source stands beside the title, or under it when both do not fit, so it never cuts the title and the other columns stay where they are.
  if (source) return <div data-slot="in-row" className={cx(look, SOURCED, className)}>
    <span data-slot="in-row-main" className={cx('in-row-main', listed ? SOURCE_AT : 'flex min-w-0 flex-wrap items-center gap-x-in-3')}><span data-slot="in-row-name" className={cx('in-row-name min-w-0', name)}><a {...way} data-slot="in-row-link" className={cx('in-row-title font-medium', LINK)}>{title}</a>{beside}</span>{source}</span>{rest}
  </div>;
  return <a {...way} data-slot="in-row" className={cx(look, className)}>
    <span data-slot="in-row-main" className={cx('in-row-main min-w-0', name)}><span data-slot="in-row-title" className="in-row-title font-medium">{title}</span>{beside}</span>{rest}
  </a>;
}

export type RowsProps = { /** What is in the list, read out. */ label?: string; /** Of the list, such as other columns: grid-cols-[...], and with @max-in-wide: and @max-in-narrow: in front for where it has less room. */ className?: string; /** Each one a Row, with or without a source. */ children?: ReactNode };

// A state and a source are as wide as the widest in the list, and stand under each other.
const LIST = 'in-rows-list grid gap-x-in-4 grid-cols-[minmax(0,2.2fr)_max-content_fit-content(30%)_minmax(0,1.8fr)_max-content] @max-in-wide:grid-cols-[fit-content(50%)_minmax(0,1fr)_max-content_max-content] @max-in-narrow:grid-cols-[minmax(0,1fr)_max-content_max-content]';

/** A list of rows that share their columns. How it is laid out follows from its own width. */
export function Rows({ label, className, children }: RowsProps) {
  // Each item has the key of its row, so a row that moves stays the same element and keeps the focus. toArray gives every element a key; plain text has none.
  const items = Children.toArray(children).map((row, i) => <li key={isValidElement(row) ? row.key : i} data-slot="in-rows-item" className="col-span-full grid grid-cols-subgrid">{row}</li>);
  return <Room><ul aria-label={label} data-slot="in-rows-list" className={cx(LIST, className)}><Listed.Provider value>{items}</Listed.Provider></ul></Room>;
}
