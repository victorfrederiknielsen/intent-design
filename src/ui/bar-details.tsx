import type { ReactNode, SyntheticEvent } from 'react';
import { useKept } from '../lib/kept';
import { Icon } from './icon';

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
  children?: ReactNode;
};

/** A bar that opens what is under it. */
export function BarDetails({ title, count, note, open: given, defaultOpen, remember, onToggle, children }: BarDetailsProps) {
  const [kept, keep] = useKept(remember, !!defaultOpen), open = given === undefined ? kept : given;
  function turn(e: SyntheticEvent<HTMLDetailsElement>) { if (e.target !== e.currentTarget) return; const now = e.currentTarget.open; if (now !== kept) keep(now); onToggle?.(now); }
  return <details open={open} onToggle={turn} className="in-details">
    <summary className="in-bar"><Icon name="chevron-right" size={14} className="in-chevron" /><span className="in-bar-title">{title}{count !== undefined && <span className="in-bar-count">{count}</span>}</span>{note && <span className="in-bar-note">{note}</span>}</summary>
    {children}
  </details>;
}
