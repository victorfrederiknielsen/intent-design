import { useEffect, useId, useRef, useState, type FocusEvent, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { useRowCard } from '../lib/row-card';
import type { Moment } from '../lib/time';
import { Icon } from './icon';
import { mark, WORKS, type Sign } from './mark';
import { knownOf, PullRequestCardOver, type OnGitHub } from './pull-request-card';
import { Stages, type Stage } from './stages';
import type { TimerProps } from './timer';

export type TicketState = 'todo' | 'working' | 'doing' | 'open' | 'done' | 'dropped';

export type Ticket = {
  id?: string | number;
  title?: ReactNode;
  state: TicketState;
  /** How long agents worked on it, in the place of its mark. Leave it out as long as it has not begun. */
  timer?: TimerProps | null;
  /** When the work on it began, for the state `working`. Of no use with `timer`. */
  since?: Moment | null;
  /** A word beside the title. */
  note?: ReactNode;
  /** Where it stands, in words. */
  stands?: ReactNode;
  /** The way it goes. */
  stages?: readonly Stage[];
  /** Where to see it. */
  links?: ReactNode;
  /** Where it is, such as web#412. */
  end?: ReactNode;
  /** What only you can do. */
  action?: ReactNode;
  /** This pull request builds on the one before it. */
  on?: boolean;
  /** A box to tick in front of it, in a list from side to side. The row then stands a step further in. */
  tick?: PlanTick;
  /** The whole row has the ground of what waits for you, in a list from side to side. With a tick it normally follows `checked`. */
  asks?: boolean;
  /** What GitHub knows of it, for a card under the pointer or with the focus on the link in the title, or else on the first of `links`. Its title is that of the row. Give another when that one has a link in it, as nothing in the card can be pressed. */
  card?: (OnGitHub & { title?: ReactNode }) | null;
};

export type PlanTick = { checked: boolean; onChange: (checked: boolean) => void; /** Read out, such as Approve web#412. */ label: string; disabled?: boolean };

export type PlanProps = {
  tickets: readonly Ticket[];
  label?: string;
  /** For a card or an earlier version: only the titles and their links. */
  small?: boolean;
  /** It runs from side to side. */
  wide?: boolean;
  /** How it became this. */
  why?: ReactNode;
  when?: ReactNode;
  /** Of the list. */
  className?: string;
};

const TICKET: Record<TicketState, Sign> = { todo: ['circle', 'To do'], working: [WORKS, 'An agent works on it'], doing: ['circle-dot', 'In progress'], open: ['git-pull-request', 'PR open'], done: ['check', 'Done'], dropped: ['x', 'Left out'] };

// own measure grid-cols-[var(--mark)_minmax(0,1fr)_auto]: an icon and the time of what works take the same room, so the names behind them stand in one line.
const ITEM = 'grid grid-cols-[var(--mark)_minmax(0,1fr)_auto] gap-x-in-2';
// From side to side, one band for each pull request.
const SIDES = 'relative px-in-6 max-md:px-in-4';
// Those that build on each other share a band, and a line runs from one to the next.
const TO_NEXT = 'after:absolute after:top-in-8 after:-bottom-in-2 after:w-in-0.5 after:bg-in-edge after:content-[""]';
// own measure after:left-[calc(var(--space-6)+var(--mark)/2-1px)]: the line goes through the middle of the marks.
// own measure max-md:after:left-[calc(var(--space-4)+var(--mark)/2-1px)]: the same, with the sides of a phone.
const MIDDLE = 'after:left-[calc(var(--space-6)+var(--mark)/2-1px)] max-md:after:left-[calc(var(--space-4)+var(--mark)/2-1px)]';
// own measure max-w-[var(--measure)]: how long a line may be to read well.
const STANDS = 'in-plan-stands max-w-[var(--measure)] text-in-ink-soft';
// own measure max-w-[var(--measure)]: the same, for the reason above the list.
const WHY = 'in-plan-why max-w-[var(--measure)] pt-in-2 pb-in-1 font-medium';
const MARK: Partial<Record<TicketState, string>> = { done: 'text-in-done-ink', open: 'text-in-asks-ink' };


// A row with a tick stands a step further in, and its tick where the others begin.
// own measure max-md:pl-[calc(var(--space-4)+var(--space-6))]: the side of a phone, and that step.
const FURTHER = 'pl-in-12 max-md:pl-[calc(var(--space-4)+var(--space-6))]';
// Pressed from the side of the page up to the mark, and no further down than its own row, so it is wide enough for a finger and lies over nothing.
// own measure max-md:w-[calc(var(--space-4)+var(--space-6))]: up to the mark on a phone.
const TICK = 'in-plan-tick absolute top-0 left-0 h-in-12 max-h-full w-in-12 pt-in-2 pl-in-6 max-md:w-[calc(var(--space-4)+var(--space-6))] max-md:pl-in-4';
// own measure h-[1lh]: on the middle of the first line of the title.
const ON_LINE = 'relative flex h-[1lh] items-center';
// Ticked it has the ground of the button that approves.
// own measure rounded-[calc(var(--corner)*.375)]: a corner of 6 pixels is too round for something this small.
const BOX = 'peer/tick m-0 size-in-4 shrink-0 cursor-[inherit] appearance-none rounded-[calc(var(--corner)*.375)] border border-in-edge bg-in-sunk part-checked:border-transparent part-checked:bg-[light-dark(var(--ink),var(--asks-main))] part-disabled:opacity-50';
const CHECK = 'pointer-events-none absolute left-in-0.5 hidden text-in-press-ink peer-part-checked/tick:block';

// Where some rows have a tick or a ground, the line lies over the ground of the next row.
const OVER = 'after:pointer-events-none after:z-1';
// own measure after:left-[calc(var(--space-12)+var(--mark)/2-1px)]: through the middle of the marks that stand further in.
// own measure max-md:after:left-[calc(var(--space-4)+var(--space-6)+var(--mark)/2-1px)]: the same on a phone.
const FURTHER_MIDDLE = 'after:left-[calc(var(--space-12)+var(--mark)/2-1px)] max-md:after:left-[calc(var(--space-4)+var(--space-6)+var(--mark)/2-1px)]';
// Between a row with a tick and one without, the line goes down to the end of the first, bends to the other side, and goes on to the next mark.
// own measure after:w-[calc(var(--space-6)+2px)]: to the other line, with the width of it.
// own measure before:h-[calc(var(--space-2)+2px)]: from the bend, over the room above the next mark.
const BEND = 'after:pointer-events-none after:absolute after:top-in-8 after:bottom-0 after:z-1 after:w-[calc(var(--space-6)+2px)] after:border-0 after:border-b-2 after:border-solid after:border-in-edge after:content-[""] before:pointer-events-none before:absolute before:-bottom-in-2 before:z-1 before:h-[calc(var(--space-2)+2px)] before:w-in-0.5 before:bg-in-edge before:content-[""]';
// own measure before:left-[calc(var(--space-6)+var(--mark)/2-1px)]: down to a mark at the side.
// own measure max-md:before:left-[calc(var(--space-4)+var(--mark)/2-1px)]: the same on a phone.
const BACK = 'after:rounded-br-in-sm after:border-r-2 before:left-[calc(var(--space-6)+var(--mark)/2-1px)] max-md:before:left-[calc(var(--space-4)+var(--mark)/2-1px)]';
// own measure before:left-[calc(var(--space-12)+var(--mark)/2-1px)]: down to a mark that stands further in.
// own measure max-md:before:left-[calc(var(--space-4)+var(--space-6)+var(--mark)/2-1px)]: the same on a phone.
const INWARD = 'after:rounded-bl-in-sm after:border-l-2 before:left-[calc(var(--space-12)+var(--mark)/2-1px)] max-md:before:left-[calc(var(--space-4)+var(--space-6)+var(--mark)/2-1px)]';

// What the card stands under: all that is in the row but its sides, so the pointer gets from the row to the card without going over the next one.
const AT = 'in-plan-at pointer-events-none absolute inset-x-0 inset-y-in-2 col-start-2';

type ItemProps = { t: Ticket; next?: Ticket; first: boolean; small?: boolean; wide?: boolean; /** Some rows of the list have a tick or a ground. */ marked: boolean };

function Item({ t, next, first, small, wide, marked }: ItemProps) {
  const on = !small && t.on && !first, under = !small && next?.on, past = t.state === 'done' || t.state === 'dropped';
  // A timer does not say that a pull request is open. Its links do, and without them the icon goes behind the title.
  const open = !!t.timer && t.state === 'open' && !t.links, tick = wide && !small ? t.tick : undefined, asks = wide && !small && t.asks;
  const line = wide && under && (!tick === !next!.tick ? [TO_NEXT, marked && OVER, tick ? FURTHER_MIDDLE : MIDDLE] : [BEND, MIDDLE, tick ? BACK : INWARD]);
  const known = !small && knownOf(t.card), card = useRowCard<HTMLElement>(known), about = useId(), title = useRef<HTMLSpanElement>(null), main = useRef<HTMLDivElement>(null), [stop, setStop] = useState(false);
  // The app writes the title and the links, so the link is looked up. Without any, the title itself is a stop for the keyboard, or the card could not be reached.
  const linkOf = () => title.current!.querySelector<HTMLElement>('a[href], button') || main.current!.querySelector<HTMLElement>('.in-plan-links a[href]');
  useEffect(() => { if (known) { const a = linkOf(); card.link.current = a || title.current; setStop(!a); } });
  useEffect(() => {
    const a = card.link.current;
    if (!card.open || !a || a.hasAttribute('aria-describedby')) return;
    a.setAttribute('aria-describedby', about);
    return () => a.removeAttribute('aria-describedby');
  }, [card.open]);
  const focus = known ? { onFocus: (e: FocusEvent) => { if (e.target === card.link.current) card.title.onFocus?.(); }, onBlur: (e: FocusEvent) => { if (e.target === card.link.current) card.title.onBlur?.(); } } : {};
  return <li data-slot="in-plan-item" data-state={t.state} data-on={on || undefined} className={cx(ITEM, small ? 'gap-y-in-0.5 py-in-1 text-in-small' : 'gap-y-in-1 py-in-2 text-in-text', !small && !(wide && first) && ['border-t', wide && on ? 'border-transparent' : 'border-in-line'], wide ? SIDES : known && 'relative', line, tick && FURTHER, asks && 'is-asking bg-in-asks-ground')} {...card.row} {...focus}>{tick && <label data-slot="in-plan-tick" className={cx(TICK, tick.disabled ? 'cursor-default' : 'cursor-pointer')}><span data-slot="in-plan-tick-line" className={ON_LINE}><input type="checkbox" data-slot="in-plan-box" className={BOX} aria-label={tick.label} checked={tick.checked} disabled={tick.disabled} onChange={(e) => tick.onChange(e.target.checked)} /><Icon name="check" size={12} className={cx(CHECK, tick.disabled && 'opacity-50')} /></span></label>}{mark(TICKET[t.state] || TICKET.todo, t.since, MARK[t.state], t.timer, open)}
    <div ref={main} data-slot="in-plan-main" className="in-plan-main flex min-w-0 flex-col gap-in-1 wrap-anywhere"><span ref={title} tabIndex={known && stop ? 0 : undefined} data-slot="in-plan-title" className={cx('in-plan-title', small || past ? 'font-normal' : 'font-medium', past && 'text-in-ink-soft', t.state === 'dropped' && 'line-through')}>{on && <span data-slot="in-heard" className="in-heard sr-only">{'Builds on the one before it: '}</span>}{t.title}{open && <Icon name="git-pull-request" size={14} label="PR open" className="ml-in-2 inline align-middle text-in-asks-ink" />}{t.note && <span data-slot="in-row-meta" className="in-row-meta ml-in-2">{t.note}</span>}</span>{!small && t.stands && <p data-slot="in-plan-stands" className={STANDS}>{t.stands}</p>}{!small && t.stages && <Stages stages={t.stages} />}{t.links && <div data-slot="in-plan-links" className="in-plan-links flex flex-wrap items-baseline gap-x-in-3 gap-y-in-1 text-in-small text-in-ink-soft">{t.links}</div>}</div>
    {t.end && <span data-slot="in-row-meta" className="in-row-meta">{t.end}</span>}{!small && t.action && <div data-slot="in-plan-action" className="in-plan-action max-md:col-start-2">{t.action}</div>}
    {known && <span ref={card.at} aria-hidden data-slot="in-plan-at" className={AT} />}{card.open && <PullRequestCardOver {...t.card} title={t.card?.title ?? t.title} id={about} at={card.at} link={card.link} close={card.close} />}
  </li>;
}

/** The agent's own list, to look at. With a tick, also to say which ones you mean. */
export function Plan({ tickets, label, small, wide, why, when, className }: PlanProps) {
  const marked = !!wide && !small && tickets.some((t) => t.tick || t.asks);
  const list = <ol data-slot="in-plan" data-wide={wide || undefined} className={cx('in-plan', wide && 'border-b border-in-line', marked && 'isolate', className)} aria-label={label || 'Plan'}>{tickets.map((t, i) => <Item key={t.id || i} t={t} next={tickets[i + 1]} first={!i} small={small} wide={wide} marked={marked} />)}</ol>;
  return why || when ? <div data-slot="in-plan-was"><p data-slot="in-plan-why" className={WHY}>{why} <span data-slot="in-row-meta" className="in-row-meta ml-in-2">{when}</span></p>{list}</div> : list;
}
