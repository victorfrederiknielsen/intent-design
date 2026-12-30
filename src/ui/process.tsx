import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { IconName } from '../lib/icons';
import type { Moment } from '../lib/time';
import type { Tone } from '../lib/tone';
import { Icon } from './icon';
import { FIRST_LINE, NEAR, says } from './mark';
import { Timer, type TimerProps, type TimerState } from './timer';
import { Working } from './working';

export type ProcessState = 'done' | 'ready' | 'now' | 'stopped' | 'you' | 'next';

export type ProcessStep = {
  id?: string | number;
  name: ReactNode;
  /** `ready`: all before it is done, and it can go on, such as to be merged. Nothing means `next`. Any other word gets a mark of its own and is read out as it is. */
  state?: ProcessState | (string & {}) | null;
  /** Such as 2 of 3, when it went back. */
  round?: ReactNode;
  /** Who does it. */
  by?: ReactNode;
  /** How long agents worked on it, all its rounds in one sum, in the place of its mark. Leave it out as long as it has not begun. */
  timer?: TimerProps | null;
  /** A time or a count. On one line it is how long the step took, all its rounds in one sum, and the step that is now gets none. There it is not shown beside `timer`, which says the same. */
  end?: ReactNode;
  /** What came of it, words or a part. */
  came?: ReactNode;
  /** Where it goes back to from here, in words. */
  back?: ReactNode;
  /** When it began, for the step that is now. Of no use with `timer`. */
  since?: Moment | null;
};

export type ProcessProps = {
  steps: readonly ProcessStep[];
  label?: string;
  /** On one line, with only the names, the rounds and `end`. Where it is narrow, a step that it is not at shows only its mark, except when one of them has a `timer`: then every step keeps its name, and they wrap. */
  line?: boolean;
  /** With `line`, when times can come after the first draw: then every step has room for one from the start, and keeps its name where it is narrow. Of no use once a step has a `timer`. */
  timed?: boolean;
  /** The step that is now stands still: a dot in a ring, in the colour of the text. For steps that no agent works on and nobody times, or under something that has the sign of work already. Of no use for a step with a `timer`, which shows that. */
  within?: boolean;
  /** Where it goes after the last step, in words. */
  again?: ReactNode;
  className?: string;
};

const MOMENT: Record<ProcessState, readonly [Tone, IconName | null, string]> = { done: ['done', 'check', 'Done'], ready: ['done', 'check', 'Done'], now: ['running', null, 'Now'], next: ['idle', null, 'To come'], stopped: ['fail', 'circle-alert', 'Stopped'], you: ['you', 'circle-help', 'Waits for you'] };

// Now is a time or a dot in a ring, to come is an empty ring, and the rest are icons of their own, so that a state is there without colours too.
const WORD: Record<Tone, string> = { idle: 'text-in-ink-soft', running: 'text-in-active-ink', done: 'text-in-done-ink', you: 'text-in-asks-ink', fail: 'text-in-failed-ink' };
// With a timer the step that is now has the colour of that one.
const NOW: Record<TimerState, string> = { works: WORD.running, rests: 'text-in-ink', waits: WORD.you, stuck: WORD.fail, done: WORD.done };
// Blue is only for what works, so what stands still has the colour of the text.
const STILL = 'text-in-ink';
const MARK = 'in-process-mark relative grid shrink-0 place-items-center';
// own measure w-[var(--mark)]: an icon and the time of what works take the same room, so the names behind them stand in one line.
const WIDE = 'w-[var(--mark)]';
const TO_COME = 'before:size-in-3 before:rounded-in-full before:border-[1.5px] before:border-in-edge before:content-[""]';
const NAME = 'in-process-name min-w-0 wrap-anywhere';
const END = 'in-process-end text-in-tiny tabular-nums text-in-ink-soft';

// The line down the side holds the steps together, so nothing else is drawn between them.
// own measure grid-cols-[var(--mark)_minmax(0,1fr)_fit-content(40%)]: the names stand in one line, and a long time leaves them their place.
// own measure before:left-[calc(var(--space-6)+var(--mark)/2)]: the line goes through the middle of the marks.
// own measure max-md:before:left-[calc(var(--space-4)+var(--mark)/2)]: the same, with the sides of a phone.
const STEP = 'relative grid grid-cols-[var(--mark)_minmax(0,1fr)_fit-content(40%)] gap-x-in-2 gap-y-in-0.5 px-in-6 py-in-3 max-md:px-in-4 before:absolute before:left-[calc(var(--space-6)+var(--mark)/2)] before:w-px before:bg-in-edge before:content-[""] max-md:before:left-[calc(var(--space-4)+var(--mark)/2)]';
/** From where to where the line goes: not above the first mark, and not under the last. */
const line = (first: boolean, last: boolean) => first && last ? 'before:hidden' : cx(first ? 'before:top-in-4' : 'before:top-0', last ? 'before:h-in-4' : 'before:bottom-0');
const CAME = 'in-process-came col-[2/-1] min-w-0 wrap-anywhere';

// On one line. Where it is narrow, every mark stays and only the step it is at keeps its word, and one with a time, which says nothing without it. With timers every step does, and they go on in a next line.
const ON_LINE = 'relative flex min-w-0 items-center gap-in-1';
// own measure @max-[18em]:after:hidden: narrower than this the marks go on in a second row, and a line would lead to nothing.
const WAY = 'after:h-px after:w-in-3 after:shrink-0 after:bg-in-edge after:content-[""]', SHORT_WAY = '@max-in-narrow:after:w-in-2 @max-[18em]:after:hidden';
const TIME = 'flex items-center gap-in-1 self-stretch text-left font-normal wrap-anywhere';
// A time has room for the longest one from the start. The line to the next step fills what is left of it, so there is no hole and nothing moves when the time comes or grows.
// own measure min-w-[5em]: the longest time.
const LAST_TIME = 'min-w-[5em]';
// own measure min-w-[calc(5em+var(--space-1)+var(--space-3))]: the longest time, and the line behind it.
// own measure after:flex-[1_0_var(--space-3)]: the line is as long as the other ones, or longer.
const TIME_WAY = 'min-w-[calc(5em+var(--space-1)+var(--space-3))] after:h-px after:flex-[1_0_var(--space-3)] after:bg-in-edge after:content-[""]';
// own measure @max-in-narrow:min-w-[calc(5em+var(--space-1)+var(--space-2))]: the same with a shorter line.
// own measure @max-in-narrow:after:flex-[1_0_var(--space-2)]: that shorter line.
const SHORT_TIME_WAY = '@max-in-narrow:min-w-[calc(5em+var(--space-1)+var(--space-2))] @max-in-narrow:after:flex-[1_0_var(--space-2)]';

/** Something that goes through steps, whatever it is. */
export function Process({ steps, label, line: flat, timed: room, within, again, className }: ProcessProps) {
  // A state that is not known never passes for one that is still to come: it could be one that went wrong.
  const given = steps || [], all = given.map((s) => !s.state ? 'next' : Object.hasOwn(MOMENT, s.state) ? s.state as ProcessState : 'other');
  if (!given.length) return null;
  // It is at the step that goes on now, else at the first that is held up or ready.
  const here = all.includes('now') ? all.indexOf('now') : all.findIndex((k) => k === 'stopped' || k === 'you' || k === 'ready'), end = given.length - 1, timers = given.some((s) => s.timer);
  const items = given.map((s, i) => {
    const k = all[i]!, now = k === 'now', timer = s.timer, timed = !!flat && !timer && !!(room && !timers || s.end), [tone, icon, word] = k === 'other' ? ['idle', 'minus', String(s.state)] as const : MOMENT[k];
    const at = now || k === 'stopped' || k === 'you', on = here >= 0, still = now && !timer && !!within, wash = now && !still && (!timer || timer.state === 'works');
    // What the timer does not say keeps its word, and what holds the step up its icon too, beside the timer. What stopped keeps it also beside a red one, so that the colour is not alone.
    const said = !!timer && (now || k === 'next' || !!icon && says(icon, timer)), beside = timer && (!said || k === 'stopped') && k !== 'done' && icon;
    const look = flat ? cx(ON_LINE, at ? [still ? STILL : now && timer ? NOW[timer.state] : WORD[tone], 'font-medium'] : k === 'ready' ? WORD.done : 'text-in-ink-soft', i < end && !timed && [WAY, on && SHORT_WAY]) : cx(STEP, line(!i, i === end && !again), wash && ['bg-in-active-wash', NEAR.wash]);
    return <li key={s.id || i} aria-current={i === here ? 'step' : undefined} data-slot="in-process-step" data-state={k} className={look}>
      <span data-slot="in-process-mark" className={cx(MARK, still ? STILL : WORD[tone], !flat || now && !still || timer ? WIDE : 'w-in-4', flat ? timer ? FIRST_LINE : 'h-in-4' : [timer ? FIRST_LINE : 'mt-in-0.5 h-in-4', wash ? 'bg-in-active-wash' : 'bg-in-ground'], k === 'next' && !timer && TO_COME)}>{timer ? <Timer {...timer} /> : still ? <Icon name="circle-dot" size={14} /> : now ? <Working since={s.since} /> : icon && <Icon name={icon} size={14} />}{!said && <span data-slot="in-heard" className="in-heard sr-only">{`${timer ? ', ' : ''}${word}: `}</span>}</span>
      <span data-slot="in-process-name" className={cx(NAME, !flat && (k === 'done' ? 'font-normal text-in-ink-soft' : 'font-medium'), flat && on && !at && k !== 'ready' && !timed && !timers && '@max-in-narrow:sr-only')}>{beside && <Icon name={beside} size={14} className={cx('mr-in-1 inline align-middle', WORD[tone])} />}{s.name}{s.round && <>, round {s.round}</>}{!flat && s.by && <span data-slot="in-process-by" className="in-process-by ml-in-1 text-in-tiny font-normal text-in-ink-soft"> {s.by}</span>}</span>
      {timed && <span data-slot="in-process-end" className={cx(END, TIME, i < end ? [TIME_WAY, on && SHORT_TIME_WAY] : LAST_TIME)}>{s.end && <span data-slot="in-heard" className="in-heard sr-only">, </span>}{s.end && <span data-slot="in-process-took" className="in-process-took">{s.end}</span>}</span>}
      {!flat && s.end && <span data-slot="in-process-end" className={cx(END, 'text-right')}>{s.end}</span>}{!flat && s.came && <div data-slot="in-process-came" className={CAME}>{s.came}</div>}
      {!flat && s.back && <div data-slot="in-process-back" className={cx(CAME, 'in-process-back flex gap-in-2 text-in-ink-soft')}><Icon name="undo-2" size={14} className="mt-in-0.5" /><span data-slot="in-process-words">{s.back}</span></div>}
    </li>;
  });
  if (flat) return <div data-slot="in-process-line" className={cx('in-process-line @container w-full min-w-0 text-in-small', className)}><ol aria-label={label || 'Steps'} data-slot="in-process-steps" className={cx('flex flex-wrap items-center gap-x-in-2 gap-y-in-1', here >= 0 && '@max-in-narrow:gap-x-in-1')}>{items}</ol></div>;
  return <ol data-slot="in-process" className={cx('in-process border-b border-in-line text-in-small', className)} aria-label={label || 'Steps'}>{items}{again && <li key="again" data-slot="in-process-step" data-state="again" className={cx(STEP, line(false, true))}><span data-slot="in-process-mark" className={cx(MARK, WIDE, 'mt-in-0.5 h-in-4 bg-in-ground')}><Icon name="undo-2" size={14} /></span><span data-slot="in-process-name" className={cx(NAME, 'font-normal text-in-ink-soft')}>{again}</span></li>}</ol>;
}
