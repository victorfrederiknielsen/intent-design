import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { IconName } from '../lib/icons';
import { Icon } from './icon';
import { FIRST_LINE, NEAR } from './mark';
import { Timer, type TimerProps } from './timer';

export type LogEvent = { /** When, as text. */ at?: ReactNode; icon?: IconName; /** How long agents worked on it, in the place of its icon. The icon of what failed then stands before the words. */ timer?: TimerProps | null; tone?: 'running' | 'you' | 'fail'; text?: ReactNode; code?: ReactNode; /** Stands at the end. */ end?: ReactNode; divider?: undefined };
export type EventLogProps = { events: readonly (LogEvent | { /** Words between two events, such as a day. */ divider: ReactNode })[]; label?: string; className?: string };

// own measure grid-cols-[calc(var(--unit)*15)_auto_minmax(0,1fr)_auto]: a time with its seconds fits, so what happened stands under each other.
const ROW = 'in-log-row grid grid-cols-[calc(var(--unit)*15)_auto_minmax(0,1fr)_auto] gap-in-3 px-in-6 py-in-1 text-in-ink max-md:px-in-4';
const DIVIDER = 'in-log-divider flex items-center gap-in-3 px-in-6 py-in-2 text-in-tiny text-in-ink-soft before:h-px before:flex-1 before:bg-in-line before:content-[""] after:h-px after:flex-1 after:bg-in-line after:content-[""] max-md:px-in-4';
// With a timer in the list, every icon takes the room of one, and what stands beside the words is on their first line.
// own measure w-[var(--mark)]: a timer and an icon take the same room, so the words behind them stand in one line.
const FRONT = 'w-[var(--mark)]';
/** The ink of the time, of the icon and of what stands at the end. */
const TONES = {
  none: { time: 'text-in-ink-faint', icon: 'text-in-ink-faint', end: 'text-in-ink-soft' },
  running: { time: 'text-in-active-ink', icon: 'text-in-active-ink', end: 'text-in-active-ink' },
  you: { time: 'text-in-ink-faint', icon: 'text-in-asks-ink', end: 'text-in-asks-ink' },
  fail: { time: 'text-in-ink-faint', icon: 'text-in-failed-ink', end: 'text-in-failed-ink' },
};

export function EventLog({ events, label, className }: EventLogProps) {
  const timed = events.some((e) => !e.divider && (e as LogEvent).timer);
  return <ol aria-label={label || 'Events'} data-slot="in-log" className={cx('in-log border-b border-in-line py-in-2 text-in-small', className)}>{events.map((e, i) => e.divider ? <li key={i} data-slot="in-log-divider" className={DIVIDER}><span data-slot="in-log-day">{e.divider}</span></li> : row(e as LogEvent, i, timed))}</ol>;
}
function row(e: LogEvent, i: number, timed: boolean) {
  // The timer knows whether an agent works on it now.
  const { timer } = e, works = timer ? timer.state === 'works' : e.tone === 'running', ink = TONES[works ? 'running' : e.tone === 'running' ? 'none' : e.tone || 'none'];
  const icon = <Icon name={e.icon || 'circle'} size={14} className={ink.icon} />;
  return <li key={i} data-slot="in-log-row" data-tone={e.tone} className={cx(ROW, timed ? 'items-baseline' : 'items-center', works && ['bg-in-active-wash', NEAR.wash])}><time data-slot="in-log-time" className={cx('font-in-mono text-in-tiny', ink.time)}>{e.at}</time>{timed ? <span data-slot="in-log-mark" className={cx(FIRST_LINE, FRONT, 'grid place-items-center self-start')}>{timer ? <Timer {...timer} /> : icon}</span> : icon}<span data-slot="in-log-text" className="in-log-text">{timer && e.tone === 'fail' && e.icon && <Icon name={e.icon} size={14} className={cx('mr-in-1 inline align-middle', ink.icon)} />}{e.text}{e.code && <code data-slot="in-log-code" className="ml-in-1 bg-in-hover px-in-1 py-px font-in-mono text-in-tiny text-in-ink">{e.code}</code>}</span><span data-slot="in-log-end" className={cx('in-log-end text-in-tiny', ink.end)}>{e.end}</span></li>;
}
