import { cx } from '../lib/cx';
import type { IconName } from '../lib/icons';
import { Icon } from './icon';

export type Stage = { name: string; /** Nothing means later. When none has a state it is only the way, without marks. */ state?: 'now' | 'past' | null; /** How often it was there. */ times?: number; /** It is beside the way, and stands after the stage that sends work there. */ aside?: boolean };
export type StagesProps = { stages: readonly Stage[]; label?: string };

const STAGE: Record<string, readonly [IconName, string]> = { now: ['circle-half', 'Now'], past: ['check', 'Been'] };

/** The stages that a piece of work goes through, on one line. */
export function Stages({ stages, label }: StagesProps) {
  const live = stages.some((s) => s.state);
  return <ol className="in-stages" aria-label={label || 'Stages'}>{stages.map((s, i) => {
    const [icon, word] = STAGE[s.state || ''] || ['circle', 'Later'];
    return <li key={s.name} aria-current={s.state === 'now' ? 'step' : undefined} className={cx('in-stage', s.state && `is-${s.state}`)}>
      {i > 0 && <span aria-hidden className="in-stage-way">{s.aside ? '\u21C4' : '\u2192'}</span>}{live && <Icon name={icon} size={12} label={word} />}<span>{s.name}</span>
      {s.times! > 1 && <span className="in-stage-times"><span aria-hidden>{`${s.times}\u00D7`}</span><span data-slot="in-heard" className="in-heard">{`${s.times} times`}</span></span>}
    </li>;
  })}</ol>;
}
