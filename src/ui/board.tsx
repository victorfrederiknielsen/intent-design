import { useLayoutEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { follow, type Follow } from '../lib/follow';
import { usePhone } from '../lib/phone';
import type { Moment } from '../lib/time';
import { BarDetails } from './bar-details';
import { Blocks, type BlockState } from './blocks';
import { IconButton } from './button';
import { mark, NEAR, stateWith, STEP, type Sign, type StepState } from './mark';
import { PATH, stepLook } from './path';
import { Plan, type Ticket } from './plan';
import { SectionBar } from './section-bar';
import { Select } from './select';
import { Status } from './status';
import { Timer, type TimerProps } from './timer';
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
  /** How long agents worked on it: in the place of the mark, and on a card in front of `text`. While one works, a card says that instead of `text`. Leave it out as long as it has not begun. */
  timer?: TimerProps | null;
  /** When that began. Of no use with `timer`, as `works` is. */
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
  /** How long it ran in all, as text. As soon as one lane has it or a `timer`, `right` and `took` of every lane stand on a line of their own under the title. Of no use with `timer`. */
  took?: ReactNode;
  /** How long agents worked on all of it, at the end of that line, in the place of `took`. */
  timer?: TimerProps | null;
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
  /** Of the whole. `[--lane:...]` is how wide a lane is. */
  className?: string;
};

// The page stands still and the board scrolls, so that the names stay in sight. On a phone the page scrolls.
// own measure [--lane:calc(var(--unit)*72)]: a title of a few words fits on one line, and every lane is as wide, whatever is in it.
// own measure [--gutter:var(--space-4)]: the sides of a lane, for a bar and what else stands in it.
const LOOK = 'in-board relative flex min-h-0 min-w-0 flex-1 flex-col overflow-auto [--gutter:var(--space-4)] [--lane:calc(var(--unit)*72)] max-md:overflow-visible';
// own measure min-h-[var(--bar-height)]: as high as a bar.
const HEAD = 'in-board-head flex min-h-[var(--bar-height)] min-w-0 border-r border-in-line pl-in-4';
const CARD = 'in-board-card relative flex flex-col items-start border-b border-in-line px-in-4 py-in-3 text-in-small transition-[background-color] duration-in-fast ease-[ease]';
// The link of a card is as large as the card. What else you can press lies above it.
const ABOVE = '[&_:where(a,button):where(:not([data-slot=in-board-link]))]:relative [&_:where(a,button):where(:not([data-slot=in-board-link]))]:z-1';
const HOLDS = '[&>:where([data-slot=in-plan])]:w-full [&_:where([data-slot=in-command])]:mt-in-1 [&_:where([data-slot=in-command-code])]:text-in-small';
const LINK = 'in-board-link text-in-text leading-in-tight wrap-anywhere outline-none after:absolute after:inset-0 after:content-[""] part-focus-visible:after:outline-2 part-focus-visible:after:-outline-offset-2';
const UNDER = 'in-board-under flex flex-wrap items-center gap-x-in-3 text-in-small';
// own measure min-w-[5em]: there is room for the longest time from the start, so a longer one never goes to the next line.
const TIME = 'in-board-time relative min-w-[5em] shrink-0 text-in-small font-normal tabular-nums whitespace-nowrap text-in-ink-soft';

/** A length of time, as text. The word before it is only read out. */
function boardTime(word: string, text: ReactNode, end?: boolean) { return text ? <span data-slot="in-board-time" className={cx(TIME, end && 'ml-auto text-right')}><span data-slot="in-heard" className="in-heard sr-only">{`${word} `}</span>{text}</span> : null; }

// tile: it stands above the lanes.
function Item({ item: c, prs, tile }: { item: BoardItem; prs?: boolean; tile?: boolean }) {
  const ask = c.ask && <span data-slot="in-board-ask" className="in-board-ask flex max-w-full flex-wrap items-center gap-x-in-3"><Status tone="you" href={c.ask.href} onClick={c.ask.onClick} card={c.title ? undefined : c.id} label={c.ask.label + (c.title ? `: ${c.title}` : '')}>{c.ask.label}</Status>{boardTime('waits', c.ask.waited)}</span>;
  const state = stateWith(c.state, c.timer), blocks = c.blocks && c.blocks.length > 0 ? c.blocks : null;
  if (c.card) return <li data-slot="in-board-card" className={cx(CARD, ABOVE, HOLDS, ask ? ['is-asking bg-in-asks-ground text-in-ink', c.title && ['part-hover:bg-in-asks-over', NEAR.asksOver]] : c.title && ['part-hover:bg-in-hover', NEAR.over], tile ? '-mb-px gap-in-2 border-r' : 'gap-in-1')}>
    {(c.over || c.mark) && <div data-slot="in-board-over" className={cx('in-board-over flex min-h-in-6 w-full flex-wrap items-center gap-x-in-2 text-in-tiny text-in-ink-soft', tile && '[&_:where([data-slot=in-status])]:ml-auto')}>{c.over && <span data-slot="in-board-place">{c.over}</span>}{c.mark}</div>}
    {c.title && <a {...follow(c, c.onClick)} data-slot="in-board-link" className={cx(LINK, tile ? 'font-semibold' : 'font-medium', ask ? 'part-focus-visible:after:outline-in-asks-ink' : 'part-focus-visible:after:outline-in-edge')} data-card={c.id}>{c.title}</a>}
    {(c.timer || c.works || c.text) && <div data-slot="in-board-text" className="in-board-text w-full text-in-ink-soft wrap-anywhere">{c.timer ? <span data-slot="in-works" className="flex min-w-0 items-start gap-in-2"><Timer {...c.timer} />{c.timer.state === 'works' ? <span aria-hidden data-slot="in-board-says">Works</span> : c.text && <span data-slot="in-board-says" className="min-w-0">{c.text}</span>}</span> : c.works ? <span data-slot="in-works" className="flex min-w-0 items-center gap-in-2"><Working since={c.since} />Works</span> : c.text}</div>}
    {blocks && <Blocks items={blocks} />}{prs && blocks && <Plan small label={`PRs of ${c.title}`} tickets={blocks} />}{c.more}{ask}
  </li>;
  return <li data-slot="in-path-step" data-state={c.state || 'ready'} className={cx(stepLook({ state, asks: !!ask }), 'px-in-4')}>{mark(c.icon || (c.state && STEP[c.state]) || STEP.ready, undefined, PATH.mark(c.state, !!ask), c.timer)}
    <span data-slot="in-path-main" className={PATH.main}><a {...follow(c, c.onClick)} data-slot="in-path-title" className={cx(PATH.title(c.state, true), 'font-normal wrap-anywhere')} data-card={c.id}>{c.title}</a>
      {c.over && <span data-slot="in-path-waits" className={PATH.waits}>{c.over}</span>}{c.text && <span data-slot="in-path-waits" className={PATH.waits}>{c.text}</span>}{c.waits && <span data-slot="in-path-waits" className={PATH.waits}>Waits for {c.waits}</span>}{ask}{c.more}</span>
  </li>;
}

function List({ items, prs }: { items: readonly BoardItem[]; prs?: boolean }) {
  // What goes on comes first, with more room.
  return <>{[true, false].map((card) => { const l = items.filter((i) => !!i.card === card); return l.length > 0 && <ol key={String(card)} data-slot="in-path" className={card ? undefined : 'in-path'}>{l.map((i, n) => <Item key={i.id || n} item={i} prs={prs} />)}</ol>; })}</>;
}

export function Board({ lanes, tiles: given, prs, chosen, onChoose, pick, className }: BoardProps) {
  const phone = usePhone(), [own, setOwn] = useState<string | null>(null), box = useRef<HTMLDivElement>(null), held = useRef<string | null>(null), tiles = given && given.items.length ? given : null;
  const all: BoardLane[] = [...(phone && tiles ? [{ id: 'tiles', ...tiles }] : []), ...lanes], want = chosen === undefined ? own : chosen;
  const one = phone ? all.find((l) => l.id === want) || all[0] : undefined, shown = one ? [one] : lanes, timed = all.some((l) => l.took || l.timer);
  const under = (l: BoardLane, look: string) => timed && (l.right || l.took || l.timer) && <div data-slot="in-board-under" className={cx(UNDER, look)}>{l.right}{l.timer ? <Timer {...l.timer} className={cx('ml-auto', l.timer.className)} /> : boardTime('ran for', l.took, true)}</div>;
  function name(l: BoardLane) {
    const goes = l.href || l.onClick, all = { className: cx(timed && 'in-board-name line-clamp-2 w-fit', goes && 'part-hover:underline'), title: timed ? l.title : undefined };
    return goes ? <a {...follow(l, l.onClick)} {...all} data-slot="in-board-name">{l.title}</a> : timed ? <span {...all} data-slot="in-board-name">{l.title}</span> : l.title;
  }
  // With a time, what a lane says about itself stands under its title. The time is at the end and grows to the left, so nothing moves. These lines have one height in every lane.
  const head = cx(HEAD, timed ? 'flex-col items-stretch py-in-2 pr-in-4' : ['items-center py-in-1', given ? 'pr-in-4' : 'pr-in-2']), title = cx('min-w-0 font-semibold wrap-anywhere', given ? 'text-in-small' : 'text-in-text', timed ? 'shrink-0' : 'flex-1');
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
  return <div ref={box} data-slot="in-board" className={cx(LOOK, className)} onKeyDown={key} onFocus={(e: FocusEvent<HTMLElement>) => { held.current = (e.target as HTMLElement).dataset.card || null; }} onBlur={(e) => { if (e.target.isConnected) held.current = null; }}>
    {one && <div data-slot="in-board-pick" className={cx('in-board-pick flex items-center gap-in-2 border-b border-in-line bg-in-band py-in-2 pr-in-2 pl-in-4', NEAR.band, timed && 'flex-wrap')}><Select className="min-w-0 flex-1" label={pick || 'Show'} value={one.id} onChange={(e) => { setOwn(e.target.value); onChoose?.(e.target.value); }} options={all.map((l) => ({ value: l.id, label: l.title + (l.asks ? ', needs you' : '') }))} />
      {!timed && one.right}{(one.href || one.onClick) && <IconButton {...follow(one, one.onClick)} icon="arrow-right" label={`Open ${one.title}`} />}{under(one, 'basis-full pr-in-2')}</div>}
    {/* own measure grid-cols-[repeat(auto-fill,var(--lane))]: a tile is as wide as a lane under it. */}
    {!phone && tiles && <section aria-label={tiles.title} data-lane="tiles" data-slot="in-board-above"><SectionBar title={tiles.title} /><ol data-slot="in-board-tiles" className="in-board-tiles grid grid-cols-[repeat(auto-fill,var(--lane))] border-b border-in-line">{tiles.items.map((i, n) => <Item key={i.id || n} tile item={i} prs={prs} />)}</ol></section>}
    <div data-slot="in-board-wide" className="in-board-wide flex min-w-min flex-[1_0_auto] flex-col">
      {!phone && <div data-slot="in-board-heads" className={cx('in-board-heads sticky top-0 z-2 grid border-b border-in-line bg-in-band', NEAR.band)} style={grid}>{shown.map((l) => <div key={l.id} data-slot="in-board-head" className={head}><h2 data-slot="in-board-title" className={title}>{name(l)}</h2>{timed ? under(l, 'mt-auto') : l.right}</div>)}</div>}
      <div data-slot="in-board-cells" className="in-board-cells grid flex-1" style={grid}>{shown.map((l) => <section key={l.id} data-lane={l.id} aria-label={l.title} data-slot="in-board-col" className="in-board-col min-w-0 border-r border-in-line"><List items={l.items || []} prs={prs} />
        {l.done && l.done.length > 0 && <BarDetails title="Done" count={l.done.length}><List items={l.done} /></BarDetails>}</section>)}</div>
    </div>
  </div>;
}
