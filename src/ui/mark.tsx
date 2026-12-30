import { cx } from '../lib/cx';
import type { IconName } from '../lib/icons';
import type { Moment } from '../lib/time';
import { Icon } from './icon';
import { Timer, type TimerProps, type TimerState } from './timer';
import { Working } from './working';

export const WORKS = 'works';
/** An icon, or the sign of work, and its word, which is read out. */
export type Sign = readonly [IconName | typeof WORKS, string];

/** `working` is `running` or `doing` with an agent on it at this moment. */
export type StepState = 'done' | 'working' | 'running' | 'ready' | 'proposed' | 'blocked' | 'you' | 'review' | 'confirm' | 'dropped';

export const STEP: Record<StepState, Sign> = {
  done: ['check', 'Done'], working: [WORKS, 'An agent works on it'], running: ['circle-dot', 'In progress'], ready: ['circle', 'Ready'], proposed: ['circle', 'Planned'], blocked: ['ban', 'Waits'],
  you: ['circle-help', 'Needs you'], review: ['git-pull-request', 'In review'], confirm: ['git-pull-request', 'Finished'], dropped: ['x', 'Dropped'],
};

const ANY = ['works', 'rests', 'waits', 'stuck', 'done'] as const;
/** The states of a timer that say what the sign said. */
const SAYS: Partial<Record<Sign[0], readonly TimerState[]>> = { [WORKS]: ANY, 'circle-dot': ANY, 'circle-half': ANY, circle: ANY, check: ['done'], 'circle-alert': ['stuck'], 'circle-help': ['waits'] };
/** The timer says it by itself, so its word would be said twice. */
export const says = (icon: Sign[0], timer: TimerProps) => !!SAYS[icon]?.includes(timer.state);

// own measure h-[1lh]: as high as the first line of the words behind it, so the middle of the timer is on the middle of that line.
// own measure grid-rows-[1lh]: the same for the row in it, as the box of a timer is a little higher than a line.
/** The place of a timer beside words that can go on in a next line, for a grid that starts where they do. */
export const FIRST_LINE = 'relative h-[1lh] grid-rows-[1lh]';

/** What a row hands to the timers in it when its own ground is near theirs, so that each still stands on something: its ground is one that they would hardly be seen on, or not at all. Only a timer reads these, and a Status reads --resting. */
export const NEAR = {
  /** Where you are, also on what waits for you. */
  on: '[--resting:var(--ground)] [--timer-works:var(--active-fill)] [--timer-done:var(--done-fill)] [--timer-stuck:var(--failed-fill)] [--timer-waits:var(--ground)]',
  /** Under the pointer. */
  over: 'part-hover:[--resting:var(--ground)] part-hover:[--timer-works:var(--active-fill)] part-hover:[--timer-done:var(--done-fill)] part-hover:[--timer-stuck:var(--failed-fill)]',
  /** Under the pointer, on what waits for you. */
  asksOver: 'part-hover:[--timer-waits:var(--ground)]',
  /** Where an agent works. */
  wash: '[--timer-works:var(--active-fill)] [--timer-done:var(--done-fill)] [--timer-stuck:var(--failed-fill)]',
  /** On a band. */
  band: '[--timer-done:var(--done-fill)] [--timer-stuck:var(--failed-fill)]',
};

/** With a timer, that one knows whether an agent is on it now. */
export const stateWith = (state?: StepState, timer?: TimerProps | null) => timer && (state === 'working' || state === 'running') ? timer.state === 'works' ? 'working' : 'running' : state;

/** What stands in front of a step or a pull request. A timer takes the place of the sign, and the word of the sign is still read out when the timer does not say it. quiet: the word stands elsewhere. */
export function mark([icon, label]: Sign, since?: Moment | null, className?: string, timer?: TimerProps | null, quiet?: boolean) {
  // own measure w-[var(--mark)]: an icon and the time of what works take the same room, so the names behind them stand in one line.
  return <span data-slot="in-path-mark" className={cx('in-path-mark grid w-[var(--mark)] shrink-0 place-items-center self-start', icon === 'circle-dot' ? 'text-in-ink' : 'text-in-ink-faint', timer ? FIRST_LINE : 'mt-in-0.5 h-in-4', className)}>{timer ? <><Timer {...timer} className={cx(icon === 'x' && 'line-through', timer.className)} />{!quiet && !says(icon, timer) && <span data-slot="in-heard" className="in-heard sr-only">{`, ${label}: `}</span>}</> : icon === WORKS ? <Working label={label} since={since} /> : <Icon name={icon} size={14} label={label} />}</span>;
}
