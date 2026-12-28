import { Fragment, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { follow, type Follow } from '../lib/follow';
import type { Moment } from '../lib/time';
import { mark, NEAR, says as saysIt, stateWith, STEP, type StepState } from './mark';
import type { TimerProps } from './timer';

export type PathStep = {
  id?: string | number;
  title: ReactNode;
  /** One in the state `you` takes the colour of asks. */
  state?: StepState;
  /** How long agents worked on it, in the place of its mark and its number. Leave it out as long as it has not begun. */
  timer?: TimerProps | null;
  /** When the work on it began, for the state `working`. Of no use with `timer`. */
  since?: Moment | null;
  /** Its place, for a plan of which nothing has begun. */
  number?: ReactNode;
  current?: boolean;
  href?: string;
  onClick?: Follow;
  /** What it says now. */
  says?: ReactNode;
  /** A line under the title. */
  text?: ReactNode;
  /** What has to come first. */
  waits?: ReactNode;
  question?: ReactNode;
  actions?: ReactNode;
  /** Opens under it. */
  detail?: ReactNode;
  /** What shows that it is so, at the end. */
  proof?: ReactNode;
  milestone?: undefined;
};

export type PathProps = { steps: readonly (PathStep | { /** A name above the steps that follow. */ milestone: ReactNode; note?: ReactNode })[]; label?: string; /** Of the list. Each step is `[&>[data-slot=in-path-step]]:`. */ className?: string };

/** The classes of what is in a step, for Path and for Board. Each element needs its own data-slot too. */
export const PATH = {
  main: 'in-path-main flex min-w-0 flex-col gap-in-0.5',
  waits: 'in-path-waits text-in-small text-in-ink-soft',
  title: (state?: StepState, link?: boolean) => cx('in-path-title', state === 'done' ? 'font-normal text-in-ink-soft' : 'font-medium', link && 'part-hover:underline'),
  mark: (state?: StepState, asks?: boolean) => asks ? 'text-in-asks-icon' : state === 'done' ? 'text-in-done-ink' : undefined,
};
// own measure grid-cols-[var(--mark)_minmax(0,1fr)_auto]: an icon and the time of what works take the same room, so the names behind them stand in one line.
const STEP_LOOK = 'in-path-step grid grid-cols-[var(--mark)_minmax(0,1fr)_auto] items-baseline gap-x-in-2 gap-y-in-3 border-b border-in-line px-in-6 py-in-2 text-in-small max-md:px-in-4';

/** The step itself. What waits for you takes the colour itself, and where you are more of it. */
export function stepLook({ state, current, asks }: { state?: StepState; current?: boolean; asks?: boolean }): string {
  return cx(STEP_LOOK, asks ? ['is-asking text-in-ink', current ? ['bg-in-asks-fill', NEAR.on] : 'bg-in-asks-ground'] : current ? ['bg-in-band', NEAR.band] : state === 'working' && ['bg-in-active-wash', NEAR.wash]);
}
const MILESTONE = 'in-path-milestone flex items-baseline gap-in-2 border-b border-in-line px-in-6 pt-in-3 pb-in-2 text-in-small font-semibold max-md:px-in-4';
const QUESTION = 'in-path-question text-in-small text-in-asks-ink';
const PROOF = 'in-path-proof text-in-tiny whitespace-nowrap';
// A conversation in it stands on the words of the step.
const DETAIL = 'in-path-detail flex flex-col gap-in-3 py-in-2 [&_:where([data-slot=in-talk])]:border-t [&_:where([data-slot=in-talk])]:border-in-line [&_:where([data-slot=in-talk-message])]:px-in-3';

export function Path({ steps, label, className }: PathProps) {
  return <ol aria-label={label || 'Path'} data-slot="in-path" className={cx('in-path', className)}>{steps.map((s, i) => {
    if (s.milestone) return <li key={i} data-slot="in-path-milestone" className={MILESTONE}><span data-slot="in-path-name">{s.milestone}</span>{'note' in s && s.note && <span data-slot="in-bar-note" className="text-in-small font-normal text-in-ink-soft">{s.note}</span>}</li>;
    const { id, title, state: given, timer, since, number, current, href, onClick, says, text, waits, question, actions, detail, proof } = s as PathStep, state = stateWith(given, timer), k = STEP[state || 'ready'] || STEP.ready, you = state === 'you';
    // The word of its state at the end is for the eye when the timer says it too.
    const asked = you && !question && !says, ends = asked || !(proof || number || state === 'done' || waits || question || says), word = timer && saysIt(k[0], timer) ? <span aria-hidden data-slot="in-path-word">{k[1]}</span> : k[1];
    return <li key={id || i} aria-current={current ? 'true' : undefined} data-slot="in-path-step" data-state={state} className={stepLook({ state, current, asks: you })}>
      {number && !timer ? <span aria-hidden data-slot="in-path-number" className="in-path-number text-in-small text-in-ink-soft tabular-nums">{number}</span> : mark(k, since, PATH.mark(state, you), timer, ends)}
      <span data-slot="in-path-main" className={PATH.main}>
        {href || onClick ? <a data-slot="in-path-title" className={PATH.title(state, true)} {...follow({ href }, onClick)}>{title}</a> : <span data-slot="in-path-title" className={PATH.title(state)}>{title}</span>}
        {says && <span data-slot="in-path-question" className={QUESTION}>{says}</span>}{text && <span data-slot="in-path-waits" className={PATH.waits}>{text}</span>}{waits && <span data-slot="in-path-waits" className={PATH.waits}>Waits for {waits}</span>}
        {question && <span data-slot="in-path-question" className={QUESTION}>{question}</span>}{actions && <span data-slot="in-path-actions" className="in-path-actions mt-in-1 flex flex-wrap gap-in-2">{actions}</span>}{detail && <div data-slot="in-path-detail" className={DETAIL}>{detail}</div>}
      </span>
      <span data-slot="in-path-proof" className={cx(PROOF, you ? 'text-in-asks-ink' : state === 'working' ? 'text-in-active-ink' : 'text-in-ink-soft')}>{asked ? [word, proof].filter(Boolean).map((x, n) => <Fragment key={n}>{n > 0 && ', '}{x}</Fragment>) : proof || (ends ? word : null)}</span>
    </li>;
  })}</ol>;
}
