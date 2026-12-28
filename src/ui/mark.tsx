import { cx } from '../lib/cx';
import type { IconName } from '../lib/icons';
import type { Moment } from '../lib/time';
import { Icon } from './icon';
import { Working } from './working';

export const WORKS = 'works';
/** An icon, or the sign of work, and its word, which is read out. */
export type Sign = readonly [IconName | typeof WORKS, string];

/** `working` is `running` or `doing` with an agent on it at this moment. */
export type StepState = 'done' | 'working' | 'running' | 'ready' | 'proposed' | 'blocked' | 'you' | 'review' | 'confirm' | 'dropped';

export const STEP: Record<StepState, Sign> = {
  done: ['check', 'Done'], working: [WORKS, 'An agent works on it'], running: ['circle-half', 'In progress'], ready: ['circle', 'Ready'], proposed: ['circle', 'Planned'], blocked: ['ban', 'Waits'],
  you: ['circle-help', 'Needs you'], review: ['git-pull-request', 'In review'], confirm: ['git-pull-request', 'Finished'], dropped: ['x', 'Dropped'],
};

export function mark([icon, label]: Sign, since?: Moment | null, className?: string) {
  // own measure w-[var(--mark)]: an icon and the time of what works take the same room, so the names behind them stand in one line.
  return <span data-slot="in-path-mark" className={cx('in-path-mark mt-in-0.5 grid h-in-4 w-[var(--mark)] shrink-0 place-items-center self-start text-in-ink-faint', className)}>{icon === WORKS ? <Working label={label} since={since} /> : <Icon name={icon} size={14} label={label} />}</span>;
}
