import { useEffect, useRef, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { useEnd } from '../lib/end';
import { usePhone } from '../lib/phone';

type Column = { /** Stays above it. */ head?: ReactNode; body?: ReactNode; /** Stays under it. */ foot?: ReactNode };

export type WorkspaceProps = {
  menu?: ReactNode;
  /** What you read. */
  children?: ReactNode;
  /** A new one starts the middle at its top. */
  at?: string | number | null;
  /** With these two the middle itself is a conversation. */
  head?: ReactNode;
  foot?: ReactNode;
  /** Who works on it: a conversation. It opens and stays at its end, unless you went back to read. still: it holds facts, so it is smaller and stays where it is. */
  panel?: (Column & { at?: string | number | null; still?: boolean }) | null | false;
  /** The name of the panel. */
  label?: string;
  /** The middle and the panel fill the window, over everything else of the app. */
  whole?: boolean;
  /** Escape asks for the way back. */
  onLeave?: () => void;
};

function parts({ head, body, foot }: Column) { return <>{head && <div className="in-work-head">{head}</div>}<div className="in-work-flow">{body}</div>{foot && <div className="in-work-foot">{foot}</div>}</>; }

/** Three columns that scroll by themselves. On a phone they stand one under the other. */
export function Workspace({ menu, children, at, head, foot, panel, label, whole, onLeave }: WorkspaceProps) {
  const mid = useRef<HTMLDivElement>(null), side = useRef<HTMLElement>(null), all = useRef<HTMLDivElement>(null), phone = usePhone(), leave = useRef(onLeave);
  leave.current = onLeave;
  useEffect(() => {
    if (!whole || !all.current) return;
    // What lies under it cannot be reached. A dialog lies over it.
    const under: HTMLElement[] = [];
    for (let el: HTMLElement | null = all.current; el && el !== document.body; el = el.parentElement) for (const x of (el.parentElement?.children || []) as Iterable<HTMLElement>) if (x !== el && !x.inert && !/^(SCRIPT|STYLE|DIALOG)$/.test(x.tagName) && !x.hasAttribute('popover')) { x.inert = true; under.push(x); }
    function key(e: KeyboardEvent) { if (e.key !== 'Escape' || e.defaultPrevented || document.querySelector('dialog[open], :popover-open') || (e.target as Element).closest?.('.in-work-aside, input, textarea')) return; e.preventDefault(); leave.current?.(); }
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('keydown', key); under.forEach((x) => { x.inert = false; }); };
  }, [whole]);
  useEnd(mid, at, !!foot, phone); useEnd(side, panel ? panel.at : panel, !!panel && !panel.still, false);
  return <div ref={all} className={cx('in-work', whole && 'is-whole')}>{menu && !whole && <div className="in-work-menu">{menu}</div>}
    <div ref={mid} tabIndex={-1} className={cx('in-work-main', !!foot && 'has-foot')}>{foot ? parts({ head, body: children, foot }) : children}</div>
    {panel && <aside ref={side} aria-label={label || 'Agents'} className={cx('in-work-aside has-foot', panel.still && 'is-still')}>{parts(panel)}</aside>}
  </div>;
}
