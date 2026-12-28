import { Fragment, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { follow, type Follow } from '../lib/follow';
import type { Moment } from '../lib/time';
import { mark, STEP, type StepState } from './mark';

export type PathStep = {
  id?: string | number;
  title: ReactNode;
  /** One in the state `you` takes the colour of asks. */
  state?: StepState;
  /** When the work on it began, for the state `working`. */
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

export type PathProps = { steps: readonly (PathStep | { /** A name above the steps that follow. */ milestone: ReactNode; note?: ReactNode })[]; label?: string };

export function Path({ steps, label }: PathProps) {
  return <ol className="in-path" aria-label={label || 'Path'}>{steps.map((s, i) => {
    if (s.milestone) return <li key={i} className="in-path-milestone"><span>{s.milestone}</span>{'note' in s && s.note && <span data-slot="in-bar-note" className="text-in-small font-normal text-in-ink-soft">{s.note}</span>}</li>;
    const { id, title, state, since, number, current, href, onClick, says, text, waits, question, actions, detail, proof } = s as PathStep, k = STEP[state || 'ready'] || STEP.ready;
    return <li key={id || i} aria-current={current ? 'true' : undefined} className={cx('in-path-step', state && `is-${state}`, state === 'you' && 'is-asking')}>
      {number ? <span aria-hidden className="in-path-number">{number}</span> : mark(k, since)}
      <span className="in-path-main">
        {href || onClick ? <a className="in-path-title" {...follow({ href }, onClick)}>{title}</a> : <span className="in-path-title">{title}</span>}
        {says && <span className="in-path-question">{says}</span>}{text && <span className="in-path-waits">{text}</span>}{waits && <span className="in-path-waits">Waits for {waits}</span>}
        {question && <span className="in-path-question">{question}</span>}{actions && <span className="in-path-actions">{actions}</span>}{detail && <div className="in-path-detail">{detail}</div>}
      </span>
      <span className="in-path-proof">{state === 'you' && !question && !says ? [k[1], proof].filter(Boolean).map((x, n) => <Fragment key={n}>{n > 0 && ', '}{x}</Fragment>) : proof || (number || state === 'done' || waits || question || says ? null : k[1])}</span>
    </li>;
  })}</ol>;
}
