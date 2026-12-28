import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { IconName } from '../lib/icons';
import type { Moment } from '../lib/time';
import type { Tone } from '../lib/tone';
import { Icon } from './icon';
import { Working } from './working';

export type ProcessState = 'done' | 'now' | 'stopped' | 'you' | 'next';

export type ProcessStep = {
  id?: string | number;
  name: ReactNode;
  /** Nothing means `next`. Any other word gets a mark of its own and is read out as it is. */
  state?: ProcessState | (string & {}) | null;
  /** Such as 2 of 3, when it went back. */
  round?: ReactNode;
  /** Who does it. */
  by?: ReactNode;
  /** A time or a count. On one line it is how long the step took, all its rounds in one sum, and the step that is now gets none. */
  end?: ReactNode;
  /** What came of it, words or a part. */
  came?: ReactNode;
  /** Where it goes back to from here, in words. */
  back?: ReactNode;
  /** When it began, for the step that is now. */
  since?: Moment | null;
};

export type ProcessProps = {
  steps: readonly ProcessStep[];
  label?: string;
  /** On one line, with only the names, the rounds and `end`. */
  line?: boolean;
  /** With `line`, when times can come after the first draw: then every step has room for one from the start, and keeps its name where it is narrow. */
  timed?: boolean;
  /** It stands under something that has the sign of work already. The step that is now then has a half circle, so nothing is said twice. */
  within?: boolean;
  /** Where it goes after the last step, in words. */
  again?: ReactNode;
};

const MOMENT: Record<ProcessState, readonly [Tone, IconName | null, string]> = { done: ['done', 'check', 'Done'], now: ['running', null, 'Now'], next: ['idle', null, 'To come'], stopped: ['fail', 'circle-alert', 'Stopped'], you: ['you', 'circle-help', 'Waits for you'] };

// registry: .in-process > :where(li), .in-process-line :where(li)
/** Something that goes through steps, whatever it is. */
export function Process({ steps, label, line, timed: room, within, again }: ProcessProps) {
  // A state that is not known never passes for one that is still to come: it could be one that went wrong.
  const given = steps || [], all = given.map((s) => !s.state ? 'next' : Object.hasOwn(MOMENT, s.state) ? s.state as ProcessState : 'other');
  if (!given.length) return null;
  // It is at the step that goes on now, else at the first that is held up.
  const here = all.includes('now') ? all.indexOf('now') : all.findIndex((k) => k === 'stopped' || k === 'you');
  const items = given.map((s, i) => {
    const k = all[i]!, timed = line && (room || s.end), [tone, icon, word] = k === 'other' ? ['idle', 'minus', String(s.state)] as const : MOMENT[k];
    return <li key={s.id || i} aria-current={i === here ? 'step' : undefined} className={cx(`is-${k}`, `in-tone-${tone}`, k !== 'done' && k !== 'next' && k !== 'other' && 'is-at', !!timed && 'has-time')}>
      <span className="in-process-mark">{k === 'now' ? within ? <Icon name="circle-half" size={14} /> : <Working since={s.since} /> : icon && <Icon name={icon} size={14} />}<span data-slot="in-heard" className="in-heard">{`${word}: `}</span></span>
      <span className="in-process-name">{s.name}{s.round && <>, round {s.round}</>}{!line && s.by && <span className="in-process-by"> {s.by}</span>}</span>
      {timed && <span className="in-process-end">{s.end && <span data-slot="in-heard" className="in-heard">, </span>}{s.end && <span>{s.end}</span>}</span>}
      {!line && s.end && <span className="in-process-end">{s.end}</span>}{!line && s.came && <div className="in-process-came">{s.came}</div>}
      {!line && s.back && <div className="in-process-came in-process-back"><Icon name="undo-2" size={14} /><span>{s.back}</span></div>}
    </li>;
  });
  if (line) return <div className="in-process-line"><ol aria-label={label || 'Steps'}>{items}</ol></div>;
  return <ol className="in-process" aria-label={label || 'Steps'}>{items}{again && <li key="again" className="is-again"><span className="in-process-mark"><Icon name="undo-2" size={14} /></span><span className="in-process-name">{again}</span></li>}</ol>;
}
