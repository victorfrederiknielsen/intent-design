import { useEffect, useReducer } from 'react';
import { cx } from '../lib/cx';
import { clockOf, dayOf, sameDay } from '../lib/line';
import { count, duration, momentOf, spoken, type Moment } from '../lib/time';
import { Popover } from './popover';

export type Limit = {
  /** As it is read out and written where there is room, such as “5 hours”. */
  name: string;
  /** At most four letters or so, for the folded sidebar, such as “5h”. */
  short?: string;
  /** How much is used, from 0 to 100. */
  used: number;
  /** When it starts again from nothing. */
  startsAgain?: Moment | null;
};

export type LimitsProps = {
  /** Without any, nothing is drawn. */
  limits: readonly Limit[];
  /** When these numbers were read. */
  readAt?: Moment | null;
  /** The last try to read them failed, so these are the ones from before. */
  old?: boolean;
  /** Whose limits they are. */
  login?: { email?: string | null; plan?: string | null } | null;
  /** The small form, for a folded sidebar. */
  folded?: boolean;
  className?: string;
};

const DAY = 864e5, TITLE = 'Limits of your subscription';
const LOOK = {
  calm: { value: 'font-semibold text-in-ink', bar: 'bg-in-ink-soft' },
  near: { value: 'font-semibold text-in-asks-ink', bar: 'bg-in-asks' },
  full: { value: 'font-semibold text-in-failed-ink', bar: 'bg-in-failed' },
  old: { value: 'font-normal text-in-ink-faint', bar: 'bg-in-ink-faint' },
};
const BUTTON = 'in-limits-button flex w-full flex-col text-left tabular-nums part-hover:bg-in-hover part-aria-expanded:bg-in-hover part-focus-visible:-outline-offset-2';

/** A day in a word: the weekday, or the date when that weekday could also be today. Without a year, as no limit is that long and the folded sidebar has no room for it. */
function dayWord(ms: number, now: number, short?: boolean): string {
  return ms - new Date(now).setHours(0, 0, 0, 0) < 7 * DAY ? new Date(ms).toLocaleDateString('en', { weekday: short ? 'short' : 'long' }) : dayOf(ms).split(' ', 2).join(' ');
}

/** What to say of a limit at this moment. Once it has started again, its number is one from before. */
function stands({ used, startsAgain }: Limit, now: number, old?: boolean) {
  const again = momentOf(startsAgain), past = again !== null && again <= now, today = again !== null && sameDay(again, now), soon = again !== null && !past && again - now < DAY;
  // 99.6 is not used up yet.
  const n = used >= 100 ? 100 : Math.max(0, Math.min(99, Math.round(used))), full = n === 100 && !past;
  const when = again === null ? '' : past ? 'has started again since' : `starts again ${today ? '' : `${dayWord(again, now)} `}at ${clockOf(again)}`;
  // Whole minutes, as the clock counts them: 2 h 10 min.
  const left = soon ? `, in ${duration(Math.ceil((again - now) / 60000) * 60000).replace('h', ' h').replace('m', ' min')}` : '';
  return {
    n, when, look: LOOK[old || past ? 'old' : full ? 'full' : n >= 80 ? 'near' : 'calm'], words: full ? 'Used up' : `${n}% used`,
    line: when && when[0]!.toUpperCase() + when.slice(1) + left, small: full && again !== null ? soon ? clockOf(again) : dayWord(again, now, true) : `${n}%`,
  };
}

/** How much of each limit is used, in a sidebar. Pressing it shows when each starts again, whose they are and how old the numbers are. */
export function Limits({ limits, readAt, old, login, folded, className }: LimitsProps) {
  const some = limits.length > 0, [, draw] = useReducer((n: number) => n + 1, 0);
  useEffect(() => { if (some) return count(draw); }, [some]);
  if (!some) return null;
  const now = Date.now(), read = momentOf(readAt), age = read === null ? null : Math.max(0, Math.floor((now - read) / 1000)), who = [login?.plan, login?.email].filter(Boolean).join(', ');
  const all = limits.map((l) => ({ ...l, ...stands(l, now, old) }));
  const aged = old ? `Could not be read. These are ${age === null ? 'the last numbers' : `from ${spoken(age)} ago`}` : age === null ? '' : `Read ${age < 60 ? 'just now' : `${spoken(age)} ago`}`;
  const said = all.map((l) => [l.name, l.words.toLowerCase(), l.when].filter(Boolean).join(', ')).concat(old ? aged : []).join('. ');
  const bar = (l: typeof all[number], look: string) => <span aria-hidden data-slot="in-limit-track" className={cx('in-limit-track block bg-in-fill', look)}><span data-slot="in-limit-bar" className={cx('in-limit-bar block h-full', l.look.bar)} style={{ width: `${l.n}%` }} /></span>;
  const long = all.map((l) => <span key={l.name} data-slot="in-limit" className="in-limit flex flex-col gap-in-1 text-in-small text-in-ink tabular-nums">
    <span data-slot="in-limit-head" className="flex justify-between gap-in-2"><span data-slot="in-limit-name">{l.name}</span><span data-slot="in-limit-value" className={cx('in-limit-value', l.look.value)}>{l.words}</span></span>
    {bar(l, 'h-in-2')}{l.line && <span data-slot="in-limit-when" className="in-limit-when text-in-tiny text-in-ink-soft">{l.line}</span>}
  </span>);
  const small = () => all.map((l) => <span key={l.name} data-slot="in-limit" className="in-limit flex flex-col items-center gap-in-0.5 text-in-tiny leading-in-tight text-in-ink-soft">
    <span data-slot="in-limit-name">{l.short || l.name}</span><span data-slot="in-limit-value" className={cx('in-limit-value text-in-small', l.look.value)}>{l.small}</span>{bar(l, 'h-in-1 w-in-8')}
  </span>);
  return <div data-slot="in-limits" className={cx('in-limits grid', className)}>
    <Popover label={TITLE} align="beside" className="[&>*+*]:mt-in-3" trigger={<button type="button" aria-label={said} data-slot="in-limits-button" className={cx(BUTTON, folded ? 'gap-in-2 pt-in-2 pb-in-3' : 'gap-in-3 px-in-4 py-in-3')}>{folded ? small() : long}</button>}>
      <h2 data-slot="in-limits-title" className="text-in-small font-semibold">{TITLE}</h2>{long}
      {(who || aged) && <div data-slot="in-limits-about" className="in-limits-about border-t border-in-line pt-in-2 text-in-tiny text-in-ink-soft wrap-anywhere">{who && <p data-slot="in-limits-who">{who}</p>}{aged && <p data-slot="in-limits-age">{aged}</p>}</div>}
    </Popover>
  </div>;
}
