import { useState, type MouseEvent, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { IconName } from '../lib/icons';
import { useKept } from '../lib/kept';
import { usePhone } from '../lib/phone';
import type { Moment } from '../lib/time';
import type { Tone } from '../lib/tone';
import { IconButton } from './button';
import { Icon } from './icon';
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
  folded?: boolean;
  onFold?: (folded: boolean) => void;
  /** A name to keep under whether it is folded. */
  remember?: string;
  onNavigate?: (label: string, item: ShellItem, e: MouseEvent<HTMLElement>) => void;
};

const WORD: Partial<Record<Tone, string>> = { running: 'works', you: 'needs you', done: 'done', fail: 'failed' };
const SIGN: Partial<Record<Tone, IconName>> = { done: 'check', fail: 'circle-alert' };

// registry: .in-sidebar :where(.in-nav-item > span:not([class]))
/** The menu of an app beside its page. */
export function Shell({ brand, groups, children, folded: start, onFold, remember, onNavigate }: ShellProps) {
  // On a phone the sidebar starts folded, and open it takes the whole width until you choose.
  const phone = usePhone(), [kept, keep] = useKept(remember, !!start), [open, setOpen] = useState(false), folded = phone ? !open : kept;
  function fold(v: boolean) { if (phone) setOpen(!v); else keep(v); onFold?.(v); }
  function item(it: ShellItem) {
    const name = [it.label, it.tone && WORD[it.tone], it.count].filter(Boolean).join(', '), asks = it.tone === 'you', key = it.href || it.label;
    const all = {
      onClick: (e: MouseEvent<HTMLElement>) => { if (!it.href) e.preventDefault(); setOpen(false); if (it.onSelect) it.onSelect(it); else onNavigate?.(it.label, it, e); },
      'aria-current': it.current ? 'page' as const : undefined, 'aria-label': name, title: folded ? name : undefined, className: cx('in-nav-item', asks && 'is-asking'),
    };
    const inside = <>
      {it.icon ? <Icon name={it.icon} /> : it.tone ? <span className={cx('in-nav-dot', `in-tone-${it.tone}`)}>{it.tone === 'running' ? <Working since={it.since} /> : <Icon name={SIGN[it.tone] || 'circle'} size={14} />}</span> : null}
      {folded ? !it.icon && <span aria-hidden>{it.label[0]}</span> : <span className="in-nav-label">{it.label}</span>}
      {!folded && asks && <span className="in-nav-asks">Needs you</span>}{!folded && it.count ? <span className="in-nav-count">{it.count}</span> : null}
    </>;
    return it.onSelect ? <button key={key} type="button" {...all}>{inside}</button> : <a key={key} href={it.href || '#'} {...all}>{inside}</a>;
  }
  return <div className={cx('in-shell', folded && 'is-folded')}>
    <aside aria-label="Sidebar" className="in-sidebar">
      <div className="in-brand">{!folded && <span className="in-brand-name">{brand}</span>}<IconButton icon={folded ? 'panel-left-open' : 'panel-left-close'} label={folded ? 'Show the sidebar' : 'Hide the sidebar'} aria-expanded={!folded} onClick={() => fold(!folded)} /></div>
      <nav aria-label="Main" className="in-nav">{groups.map((g, i) => <div key={i} role="group" aria-label={g.label} className="in-nav-group">{g.label && !folded && <span aria-hidden className="in-nav-title">{g.label}</span>}{g.items.map(item)}</div>)}</nav>
    </aside>
    <main className="in-main" tabIndex={-1}>{children}</main>
  </div>;
}
