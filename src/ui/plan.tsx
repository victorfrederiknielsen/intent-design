import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { Moment } from '../lib/time';
import { Icon } from './icon';
import { mark, WORKS, type Sign } from './mark';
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
};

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

const TICKET: Record<TicketState, Sign> = { todo: ['circle', 'To do'], working: [WORKS, 'An agent works on it'], doing: ['circle-half', 'In progress'], open: ['git-pull-request', 'PR open'], done: ['check', 'Done'], dropped: ['x', 'Left out'] };

// own measure grid-cols-[var(--mark)_minmax(0,1fr)_auto]: an icon and the time of what works take the same room, so the names behind them stand in one line.
const ITEM = 'grid grid-cols-[var(--mark)_minmax(0,1fr)_auto] gap-x-in-2';
// From side to side, one band for each pull request.
const SIDES = 'relative px-in-6 max-md:px-in-4';
// Those that build on each other share a band, and a line runs from one to the next.
// own measure after:left-[calc(var(--space-6)+var(--mark)/2-1px)]: the line goes through the middle of the marks.
// own measure max-md:after:left-[calc(var(--space-4)+var(--mark)/2-1px)]: the same, with the sides of a phone.
const TO_NEXT = 'after:absolute after:top-in-8 after:-bottom-in-2 after:left-[calc(var(--space-6)+var(--mark)/2-1px)] after:w-in-0.5 after:bg-in-edge after:content-[""] max-md:after:left-[calc(var(--space-4)+var(--mark)/2-1px)]';
// own measure max-w-[var(--measure)]: how long a line may be to read well.
const STANDS = 'in-plan-stands max-w-[var(--measure)] text-in-ink-soft';
// own measure max-w-[var(--measure)]: the same, for the reason above the list.
const WHY = 'in-plan-why max-w-[var(--measure)] pt-in-2 pb-in-1 font-medium';
const MARK: Partial<Record<TicketState, string>> = { done: 'text-in-done-ink', open: 'text-in-asks-ink' };

/** The agent's own list, to look at. */
export function Plan({ tickets, label, small, wide, why, when, className }: PlanProps) {
  const list = <ol data-slot="in-plan" data-wide={wide || undefined} className={cx('in-plan', wide && 'border-b border-in-line', className)} aria-label={label || 'Plan'}>{tickets.map((t, i) => {
    const on = !small && t.on && i > 0, under = !small && tickets[i + 1]?.on, past = t.state === 'done' || t.state === 'dropped';
    // A timer does not say that a pull request is open. Its links do, and without them the icon goes behind the title.
    const open = !!t.timer && t.state === 'open' && !t.links;
    return <li key={t.id || i} data-slot="in-plan-item" data-state={t.state} data-on={on || undefined} className={cx(ITEM, small ? 'gap-y-in-0.5 py-in-1 text-in-small' : 'gap-y-in-1 py-in-2 text-in-text', !small && !(wide && !i) && ['border-t', wide && on ? 'border-transparent' : 'border-in-line'], wide && [SIDES, under && TO_NEXT])}>{mark(TICKET[t.state] || TICKET.todo, t.since, MARK[t.state], t.timer, open)}
      <div data-slot="in-plan-main" className="in-plan-main flex min-w-0 flex-col gap-in-1 wrap-anywhere"><span data-slot="in-plan-title" className={cx('in-plan-title', small || past ? 'font-normal' : 'font-medium', past && 'text-in-ink-soft', t.state === 'dropped' && 'line-through')}>{on && <span data-slot="in-heard" className="in-heard sr-only">{'Builds on the one before it: '}</span>}{t.title}{open && <Icon name="git-pull-request" size={14} label="PR open" className="ml-in-2 inline align-middle text-in-asks-ink" />}{t.note && <span data-slot="in-row-meta" className="in-row-meta ml-in-2">{t.note}</span>}</span>{!small && t.stands && <p data-slot="in-plan-stands" className={STANDS}>{t.stands}</p>}{!small && t.stages && <Stages stages={t.stages} />}{t.links && <div data-slot="in-plan-links" className="in-plan-links flex flex-wrap items-baseline gap-x-in-3 gap-y-in-1 text-in-small text-in-ink-soft">{t.links}</div>}</div>
      {t.end && <span data-slot="in-row-meta" className="in-row-meta">{t.end}</span>}{!small && t.action && <div data-slot="in-plan-action" className="in-plan-action max-md:col-start-2">{t.action}</div>}
    </li>;
  })}</ol>;
  return why || when ? <div data-slot="in-plan-was"><p data-slot="in-plan-why" className={WHY}>{why} <span data-slot="in-row-meta" className="in-row-meta ml-in-2">{when}</span></p>{list}</div> : list;
}
