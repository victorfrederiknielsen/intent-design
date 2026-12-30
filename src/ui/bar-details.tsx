import type { ReactNode, SyntheticEvent } from 'react';
import { cx } from '../lib/cx';
import { useKept } from '../lib/kept';
import { Icon } from './icon';
import { BAR, BAR_COUNT, BAR_TITLE } from './section-bar';

export type BarDetailsProps = {
  title: ReactNode;
  count?: ReactNode;
  /** Quiet words after the title. */
  note?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  /** A name under which the browser keeps whether it is open. */
  remember?: string;
  onToggle?: (open: boolean) => void;
  /** Of the whole. Its bar is `[&>summary]:`. */
  className?: string;
  children?: ReactNode;
};

// The sign turns only for its own bar, and not for one inside it that is closed.
const TURNS = '[&:where([open])>summary>[data-slot=in-icon]]:transform-[rotate(90deg)]';
const SUMMARY = 'cursor-pointer list-none transition-[background-color] duration-in-fast ease-[ease] part-hover:bg-in-hover part-hover:[--resting:var(--ground)] part-hover:[--timer-works:var(--active-fill)] part-hover:[--timer-done:var(--done-fill)] part-hover:[--timer-stuck:var(--failed-fill)] part-focus-visible:-outline-offset-2 [&::-webkit-details-marker]:hidden';

/** A bar that opens what is under it. */
export function BarDetails({ title, count, note, open: given, defaultOpen, remember, onToggle, className, children }: BarDetailsProps) {
  const [kept, keep] = useKept(remember, !!defaultOpen), open = given === undefined ? kept : given;
  function turn(e: SyntheticEvent<HTMLDetailsElement>) { if (e.target !== e.currentTarget) return; const now = e.currentTarget.open; if (now !== kept) keep(now); onToggle?.(now); }
  return <details open={open} onToggle={turn} data-slot="in-details" className={cx('in-details', TURNS, className)}>
    <summary data-slot="in-bar" className={cx(BAR, SUMMARY)}><Icon name="chevron-right" size={14} className="text-in-ink-soft transition-[transform] duration-in-fast ease-[ease]" /><span data-slot="in-bar-title" className={BAR_TITLE}>{title}{count !== undefined && <span data-slot="in-bar-count" className={BAR_COUNT}>{count}</span>}</span>{note && <span data-slot="in-bar-note" className="text-in-small font-normal text-in-ink-soft">{note}</span>}</summary>
    {children}
  </details>;
}
