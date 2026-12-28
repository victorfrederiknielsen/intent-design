import { useState, type MouseEvent, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { IconName } from '../lib/icons';
import { useKept } from '../lib/kept';
import { usePhone } from '../lib/phone';
import type { Moment } from '../lib/time';
import type { Tone } from '../lib/tone';
import { IconButton } from './button';
import { Icon } from './icon';
import { NAV, navLook } from './nav';
import { Working } from './working';

export type ShellItem = {
  label: string;
  href?: string;
  /** It opens something here, and is a button. The rest are places. */
  onSelect?: (item: ShellItem) => void;
  icon?: IconName;
  /** How it stands, instead of an icon: a mark with a shape of its own. One that is `you` takes the colour of asks. */
  tone?: Tone;
  /** When the work on it began, for the tone `running`. */
  since?: Moment | null;
  count?: number | string | null;
  current?: boolean;
};

export type ShellProps = {
  brand: ReactNode;
  groups: readonly { label?: string; items: readonly ShellItem[] }[];
  children?: ReactNode;
  /** At the bottom of the sidebar, and in sight on a long page. A function gets whether the sidebar is folded. When it draws nothing, nothing is there. */
  foot?: ReactNode | ((folded: boolean) => ReactNode);
  folded?: boolean;
  onFold?: (folded: boolean) => void;
  /** A name to keep under whether it is folded. */
  remember?: string;
  onNavigate?: (label: string, item: ShellItem, e: MouseEvent<HTMLElement>) => void;
  className?: string;
};

const WORD: Partial<Record<Tone, string>> = { running: 'works', you: 'needs you', done: 'done', fail: 'failed' };
const SIGN: Partial<Record<Tone, IconName>> = { done: 'check', fail: 'circle-alert' };

const INK: Record<Tone, string> = { idle: 'text-in-ink-soft', running: 'text-in-active-ink', done: 'text-in-done-ink', you: 'text-in-asks-icon', fail: 'text-in-failed-ink' };
// own measure w-[var(--mark)]: a mark takes the room of an icon, so the names behind them stand in one line.
const DOT = 'in-nav-dot grid h-in-4 w-[var(--mark)] shrink-0 place-items-center';
const SIDE = 'in-sidebar flex shrink-0 flex-col overflow-hidden border-r border-in-line bg-in-band transition-[width] duration-in-slide ease-in-slide';
// On a phone the open menu takes the whole width.
// own measure w-[var(--sidebar)]: the menu of the app is as wide on every page, whatever is in it.
const OPEN = 'w-[var(--sidebar)] max-md:w-full max-md:border-r-0';
// own measure w-[var(--rail)]: an icon with room around it to press.
const FOLDED = 'w-[var(--rail)]';
// With a foot the sidebar is as high as the window and stays there, and the items scroll between the brand and the foot. In a window too low even for that, all of it scrolls. A shell that is lower than the window keeps it inside.
const STAYS = 'sticky top-0 h-dvh max-h-full self-start overflow-y-auto';
const ITEMS = 'min-h-in-12 flex-1 overflow-y-auto [scrollbar-width:thin]';
const FOOT = 'in-shell-foot shrink-0 border-t border-in-line [&:where(:empty)]:hidden';
// own measure min-w-[calc(var(--sidebar)-1px)]: as wide as the open menu inside its line from the start, so no words wrap while it slides open.
const FOOT_OPEN = 'min-w-[calc(var(--sidebar)-1px)]';
// own measure h-[var(--header-height)]: as high as the header of a page, so the lines under both meet.
const BRAND = 'in-brand flex h-[var(--header-height)] shrink-0 items-center border-b border-in-line';

/** The menu of an app beside its page. */
export function Shell({ brand, groups, children, foot, folded: start, onFold, remember, onNavigate, className }: ShellProps) {
  // On a phone the sidebar starts folded, and open it takes the whole width until you choose.
  const phone = usePhone(), [kept, keep] = useKept(remember, !!start), [open, setOpen] = useState(false), folded = phone ? !open : kept;
  function fold(v: boolean) { if (phone) setOpen(!v); else keep(v); onFold?.(v); }
  function item(it: ShellItem) {
    const name = [it.label, it.tone && WORD[it.tone], it.count].filter(Boolean).join(', '), asks = it.tone === 'you', key = it.href || it.label;
    const all = {
      onClick: (e: MouseEvent<HTMLElement>) => { if (!it.href) e.preventDefault(); setOpen(false); if (it.onSelect) it.onSelect(it); else onNavigate?.(it.label, it, e); },
      'aria-current': it.current ? 'page' as const : undefined, 'aria-label': name, title: folded ? name : undefined, 'data-slot': 'in-nav-item', className: navLook({ current: it.current, asks, folded }),
    };
    const inside = <>
      {it.icon ? <Icon name={it.icon} className={cx(NAV.icon, asks && 'text-in-asks-icon')} /> : it.tone ? <span data-slot="in-nav-dot" className={cx(DOT, INK[it.tone])}>{it.tone === 'running' ? <Working since={it.since} /> : <Icon name={SIGN[it.tone] || 'circle'} size={14} />}</span> : null}
      {folded ? !it.icon && <span aria-hidden data-slot="in-nav-letter">{it.label[0]}</span> : <span data-slot="in-nav-label" className={NAV.label}>{it.label}</span>}
      {!folded && asks && <span data-slot="in-nav-asks" className={NAV.asks}>Needs you</span>}{!folded && it.count ? <span data-slot="in-nav-count" className="in-nav-count text-in-tiny font-normal text-in-ink-soft tabular-nums">{it.count}</span> : null}
    </>;
    return it.onSelect ? <button key={key} type="button" {...all}>{inside}</button> : <a key={key} href={it.href || '#'} {...all}>{inside}</a>;
  }
  return <div data-slot="in-shell" data-folded={folded || undefined} className={cx('in-shell flex min-h-screen', className)}>
    <aside aria-label="Sidebar" data-slot="in-sidebar" className={cx(SIDE, folded ? FOLDED : OPEN, foot && STAYS)}>
      <div data-slot="in-brand" className={cx(BRAND, folded ? 'justify-center' : 'justify-between pr-in-2 pl-in-4')}>{!folded && <span data-slot="in-brand-name" className="text-in-text font-semibold text-in-ink">{brand}</span>}<IconButton icon={folded ? 'panel-left-open' : 'panel-left-close'} label={folded ? 'Show the sidebar' : 'Hide the sidebar'} aria-expanded={!folded} onClick={() => fold(!folded)} /></div>
      <nav aria-label="Main" data-slot="in-nav" className={cx('in-nav flex flex-col gap-in-3 py-in-2', foot && ITEMS)}>{groups.map((g, i) => <div key={i} role="group" aria-label={g.label} data-slot="in-nav-group" className="flex flex-col gap-in-0.5">{g.label && !folded && <span aria-hidden data-slot="in-nav-title" className={NAV.title}>{g.label}</span>}{g.items.map(item)}</div>)}</nav>
      {foot && <div data-slot="in-shell-foot" className={cx(FOOT, !folded && FOOT_OPEN)}>{typeof foot === 'function' ? foot(folded) : foot}</div>}
    </aside>
    <main data-slot="in-main" className={cx('in-main flex min-w-0 flex-1 flex-col outline-none', !folded && 'max-md:hidden')} tabIndex={-1}>{children}</main>
  </div>;
}
