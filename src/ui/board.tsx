import { useLayoutEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { follow, type Follow } from '../lib/follow';
import { usePhone } from '../lib/phone';
import type { Moment } from '../lib/time';
import { BarDetails } from './bar-details';
import { Blocks, type BlockState } from './blocks';
import { IconButton } from './button';
import { mark, STEP, type Sign, type StepState } from './mark';
import { PATH, stepLook } from './path';
import { Plan, type Ticket } from './plan';
import { SectionBar } from './section-bar';
import { Select } from './select';
import { Status } from './status';
import { Working } from './working';

export type BoardItem = {
  id?: string | number;
  title?: string;
  href?: string;
  onClick?: Follow;
  /** It is work that goes on, and the whole of it opens it. Without, it is a line with a mark. */
  card?: boolean;
  state?: StepState;
  /** A mark of its own, instead of that of the state. */
  icon?: Sign;
  /** Where it belongs. */
  over?: ReactNode;
  /** On a card: a word about its state. */
  mark?: ReactNode;
  /** What goes on now. */
  text?: ReactNode;
  /** Something works on it now. On a card the sign of that takes the place of `text`. */
  works?: boolean;
  /** When that began. */
  since?: Moment | null;
  /** What has to come first. */
  waits?: ReactNode;
  /** Its pull requests. */
  blocks?: readonly (Ticket & { state: BlockState })[];
  /** What only you can do. The whole of it then takes the colour of asks. waited: for how long, as text such as 3h 12m. It does not count by itself. Leave it out when it is not known. */
  ask?: { label: string; href?: string; onClick?: Follow; waited?: ReactNode } | null;
  more?: ReactNode;
};

export type BoardLane = {
  id: string;
  title: string;
  href?: string;
  onClick?: Follow;
  /** A word about its state. */
  right?: ReactNode;
  /** How long it ran in all, as text. As soon as one lane has it, `right` and `took` of every lane stand on a line of their own under the title. */
  took?: ReactNode;
  items?: readonly BoardItem[];
  /** In a closed bar that says how much is in it. */
  done?: readonly BoardItem[];
  /** Something in it needs you. */
  asks?: unknown;
};

export type BoardProps = {
  /** Every one has the same width. The board scrolls when they do not fit. */
  lanes: readonly BoardLane[];
  /** Stands above the lanes, for work that goes on in all of them. Then a lane is a state, not a project. */
  tiles?: { title: string; items: readonly BoardItem[] } | null;
  /** Show the pull requests under the blocks. */
  prs?: boolean;
  /** On a phone there is one lane at a time. With these two the app keeps which. */
  chosen?: string | null;
  onChoose?: (id: string) => void;
  /** The name of the list to choose a lane from. */
  pick?: string;
};

/** A length of time, as text. The word before it is only read out. */
function boardTime(word: string, text: ReactNode) { return text ? <span className="in-time in-board-time"><span data-slot="in-heard" className="in-heard">{`${word} `}</span>{text}</span> : null; }

function Item({ item: c, prs }: { item: BoardItem; prs?: boolean }) {
  const ask = c.ask && <span className="in-board-ask"><Status tone="you" href={c.ask.href} onClick={c.ask.onClick} card={c.title ? undefined : c.id} label={c.ask.label + (c.title ? `: ${c.title}` : '')}>{c.ask.label}</Status>{boardTime('waits', c.ask.waited)}</span>;
  const blocks = c.blocks && c.blocks.length > 0 ? c.blocks : null;
  if (c.card) return <li className={cx('in-board-card', !!ask && 'is-asking')}>
    {(c.over || c.mark) && <div className="in-board-over">{c.over && <span>{c.over}</span>}{c.mark}</div>}
    {c.title && <a {...follow(c, c.onClick)} className="in-board-link" data-card={c.id}>{c.title}</a>}
    {(c.works || c.text) && <div className="in-board-text">{c.works ? <span className="in-works"><Working since={c.since} />Works</span> : c.text}</div>}
    {blocks && <Blocks items={blocks} />}{prs && blocks && <Plan small label={`PRs of ${c.title}`} tickets={blocks} />}{c.more}{ask}
  </li>;
  return <li data-slot="in-path-step" data-state={c.state || 'ready'} className={stepLook({ state: c.state, asks: !!ask })}>{mark(c.icon || (c.state && STEP[c.state]) || STEP.ready, undefined, PATH.mark(c.state, !!ask))}
    <span data-slot="in-path-main" className={PATH.main}><a {...follow(c, c.onClick)} data-slot="in-path-title" className={PATH.title(c.state, true)} data-card={c.id}>{c.title}</a>
      {c.over && <span data-slot="in-path-waits" className={PATH.waits}>{c.over}</span>}{c.text && <span data-slot="in-path-waits" className={PATH.waits}>{c.text}</span>}{c.waits && <span data-slot="in-path-waits" className={PATH.waits}>Waits for {c.waits}</span>}{ask}{c.more}</span>
  </li>;
}

function List({ items, prs }: { items: readonly BoardItem[]; prs?: boolean }) {
  // What goes on comes first, with more room.
  return <>{[true, false].map((card) => { const l = items.filter((i) => !!i.card === card); return l.length > 0 && <ol key={String(card)} data-slot="in-path" className={card ? undefined : 'in-path'}>{l.map((i, n) => <Item key={i.id || n} item={i} prs={prs} />)}</ol>; })}</>;
}

// registry: .in-board :where(ol:not([class]))
export function Board({ lanes, tiles: given, prs, chosen, onChoose, pick }: BoardProps) {
  const phone = usePhone(), [own, setOwn] = useState<string | null>(null), box = useRef<HTMLDivElement>(null), held = useRef<string | null>(null), tiles = given && given.items.length ? given : null;
  const all: BoardLane[] = [...(phone && tiles ? [{ id: 'tiles', ...tiles }] : []), ...lanes], want = chosen === undefined ? own : chosen;
  const one = phone ? all.find((l) => l.id === want) || all[0] : undefined, shown = one ? [one] : lanes, timed = all.some((l) => l.took);
  const under = (l: BoardLane) => timed && (l.right || l.took) && <div className="in-board-under">{l.right}{boardTime('ran for', l.took)}</div>;
  function name(l: BoardLane) { const cut = timed ? { className: 'in-board-name', title: l.title } : undefined; return l.href || l.onClick ? <a {...follow(l, l.onClick)} {...cut}>{l.title}</a> : cut ? <span {...cut}>{l.title}</span> : l.title; }
  const grid = { gridTemplateColumns: phone ? 'minmax(0, 1fr)' : `repeat(${shown.length}, var(--lane))` };
  // What moves to another lane is a new element. The focus goes with it.
  useLayoutEffect(() => {
    if (!held.current || document.activeElement !== document.body) return;
    [...box.current!.querySelectorAll<HTMLElement>('[data-card]')].find((x) => x.dataset.card === held.current)?.focus();
  });
  function key(e: KeyboardEvent) {
    const from = e.target as HTMLElement, step = ({ ArrowDown: [0, 1], ArrowUp: [0, -1], ArrowRight: [1, 0], ArrowLeft: [-1, 0] } as Record<string, [number, number]>)[e.key];
    if (!step || !from.dataset.card || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    e.preventDefault();
    const by = [...box.current!.querySelectorAll('[data-lane]')].map((l) => [...l.querySelectorAll<HTMLElement>('[data-card]')].filter((x) => x.checkVisibility()));
    let x = by.findIndex((l) => l.includes(from)), to: HTMLElement | undefined;
    if (step[1]) to = by[x]?.[by[x]!.indexOf(from) + step[1]];
    else {
      do { x += step[0]; } while (by[x] && !by[x]!.length);
      const top = from.getBoundingClientRect().top, off = (el: HTMLElement) => Math.abs(el.getBoundingClientRect().top - top);
      to = by[x]?.reduce((a, b) => off(b) < off(a) ? b : a);
    }
    if (to) { to.focus({ preventScroll: true }); to.closest('li')!.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
  }
  return <div ref={box} className="in-board" onKeyDown={key} onFocus={(e: FocusEvent<HTMLElement>) => { held.current = (e.target as HTMLElement).dataset.card || null; }} onBlur={(e) => { if (e.target.isConnected) held.current = null; }}>
    {one && <div className="in-board-pick"><Select label={pick || 'Show'} value={one.id} onChange={(e) => { setOwn(e.target.value); onChoose?.(e.target.value); }} options={all.map((l) => ({ value: l.id, label: l.title + (l.asks ? ', needs you' : '') }))} />
      {!timed && one.right}{(one.href || one.onClick) && <IconButton {...follow(one, one.onClick)} icon="arrow-right" label={`Open ${one.title}`} />}{under(one)}</div>}
    {!phone && tiles && <section aria-label={tiles.title} data-lane="tiles"><SectionBar title={tiles.title} /><ol className="in-board-tiles">{tiles.items.map((i, n) => <Item key={i.id || n} item={i} prs={prs} />)}</ol></section>}
    <div className="in-board-wide">
      {!phone && <div className={cx('in-board-heads', timed && 'has-times')} style={grid}>{shown.map((l) => <div key={l.id} className={cx('in-board-head', !given && 'is-lane')}><h2>{name(l)}</h2>{timed ? under(l) : l.right}</div>)}</div>}
      <div className="in-board-cells" style={grid}>{shown.map((l) => <section key={l.id} data-lane={l.id} aria-label={l.title} className="in-board-col"><List items={l.items || []} prs={prs} />
        {l.done && l.done.length > 0 && <BarDetails title="Done" count={l.done.length}><List items={l.done} /></BarDetails>}</section>)}</div>
    </div>
  </div>;
}
