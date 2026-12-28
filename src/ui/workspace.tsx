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
  className?: string;
};

// Each column scrolls by itself. How it does, and where the panel lies with less room, stands in workspace.css.
// In front of everything else it is only what you look at, and who you talk to about it.
// own measure max-md:[&_:where([data-slot=in-frame],[data-slot=in-canvas])]:min-h-[60vh]: on a phone it fills what the panel leaves, and is never too small to see.
const WHOLE = 'fixed inset-0 z-10 bg-in-ground max-md:overflow-y-auto max-md:[&_:where([data-slot=in-frame],[data-slot=in-canvas])]:h-auto max-md:[&_:where([data-slot=in-frame],[data-slot=in-canvas])]:min-h-[60vh] max-md:[&_:where([data-slot=in-frame],[data-slot=in-canvas])]:flex-1';
// own measure flex-[0_0_calc(var(--unit)*74)]: the names of most parts fit on one line.
const MENU = 'in-work-menu flex-[0_0_calc(var(--unit)*74)] border-r border-in-line max-md:flex-none max-md:border-r-0 max-md:border-b';
// The title of its bar is that of what you read, so it is larger than the ones under it.
// own measure min-w-[calc(var(--unit)*100)]: what you read keeps this much, and the panel gets smaller first.
const MAIN = 'in-work-main min-w-[calc(var(--unit)*100)] flex-1 outline-none [&>:where([data-slot=in-bar])_:where([data-slot=in-bar-title])]:text-in-text max-md:min-w-0 max-md:flex-none max-md:border-b max-md:border-in-line';
// A conversation is one column in the middle, no wider than you read well. The grounds behind it still go from edge to edge, so what is in it takes its sides from --gutter.
// own measure [--gutter:max(var(--space-6),calc((100%-45*var(--text))/2))]: what is left beside a column of 45 times the text.
// own measure max-md:[--gutter:var(--space-4)]: the sides of a phone.
const TALKS = 'flex flex-col [--gutter:max(var(--space-6),calc((100%-45*var(--text))/2))] max-md:[--gutter:var(--space-4)]';
// own measure flex-[0_1_calc(var(--unit)*112)]: a conversation reads well in it. It is the first to get smaller.
const PANEL = 'flex-[0_1_calc(var(--unit)*112)]';
// own measure flex-[0_1_calc(var(--unit)*84)]: facts need less.
const STILL = 'flex-[0_1_calc(var(--unit)*84)]';
// own measure [--gutter:var(--space-6)]: what is in it has the sides of a page.
// own measure max-md:[--gutter:var(--space-4)]: and on a phone those of a phone.
const ASIDE = 'in-work-aside flex min-w-0 flex-col border-l border-in-line bg-in-ground [--gutter:var(--space-6)] max-md:flex-none max-md:border-b max-md:border-l-0 max-md:[--gutter:var(--space-4)]';
// The bar above it is no higher than what is in it, and what you choose there looks like a title.
// own measure [&_:where([data-slot=in-select])]:max-w-[calc(100%+var(--space-2))]: its words start where a title does, so it is wider by the room in front of them.
const HEAD = 'in-work-head sticky top-0 z-1 [&_:where([data-slot=in-bar])]:py-0 [&_:where([data-slot=in-bar-right])]:gap-x-in-1 [&_:where([data-slot=in-bar-title])]:min-w-0 [&_:where([data-slot=in-bar-title])]:text-in-text [&_:where([data-slot=in-select])]:-ml-in-2 [&_:where([data-slot=in-select])]:max-w-[calc(100%+var(--space-2))] [&_:where([data-slot=in-select-box])]:w-auto [&_:where([data-slot=in-select-box])]:max-w-full [&_:where([data-slot=in-select-box])]:text-in-text [&_:where([data-slot=in-select-box])]:font-semibold';
const FOOT = 'in-work-foot sticky bottom-0 z-1 bg-in-ground [&>:where([data-slot=in-ask])]:border-b-0';

/** panel: on a phone it stands under the rest, so nothing of it stays in sight. */
function parts({ head, body, foot }: Column, panel?: boolean) { return <>{head && <div data-slot="in-work-head" className={cx(HEAD, panel && 'max-md:static')}>{head}</div>}<div data-slot="in-work-flow" className="in-work-flow flex-[1_0_auto]">{body}</div>{foot && <div data-slot="in-work-foot" className={cx(FOOT, panel && 'max-md:static')}>{foot}</div>}</>; }

/** Three columns that scroll by themselves. On a phone they stand one under the other. */
export function Workspace({ menu, children, at, head, foot, panel, label, whole, onLeave, className }: WorkspaceProps) {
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
  return <div ref={all} data-slot="in-work" data-whole={whole || undefined} className={cx('in-work flex min-h-0 min-w-0 flex-1 max-md:flex-col', whole && WHOLE, className)}>{menu && !whole && <div data-slot="in-work-menu" className={MENU}>{menu}</div>}
    <div ref={mid} tabIndex={-1} data-slot="in-work-main" className={cx(MAIN, !!foot && TALKS, whole && 'max-md:min-h-full')}>{foot ? parts({ head, body: children, foot }) : children}</div>
    {panel && <aside ref={side} aria-label={label || 'Agents'} data-slot="in-work-aside" data-still={panel.still || undefined} className={cx(ASIDE, panel.still ? STILL : PANEL)}>{parts(panel, true)}</aside>}
  </div>;
}
