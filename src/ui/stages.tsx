import { cx } from '../lib/cx';
import type { IconName } from '../lib/icons';
import { Icon } from './icon';
import { says } from './mark';
import { Timer, type TimerProps } from './timer';

export type Stage = { name: string; /** Nothing means later. When none has a state it is only the way, without marks. */ state?: 'now' | 'past' | null; /** How often it was there. */ times?: number; /** It is beside the way, and stands after the stage that sends work there. */ aside?: boolean; /** How long agents worked in it, all its rounds in one sum, in the place of its mark. Leave it out for a stage that has not begun. */ timer?: TimerProps | null };
export type StagesProps = { stages: readonly Stage[]; label?: string; className?: string };

const STAGE: Record<string, readonly [IconName, string]> = { now: ['circle-half', 'Now'], past: ['check', 'Been'] };

/** The stages that a piece of work goes through, on one line. */
export function Stages({ stages, label, className }: StagesProps) {
  const live = stages.some((s) => s.state || s.timer);
  return <ol aria-label={label || 'Stages'} data-slot="in-stages" className={cx('in-stages flex flex-wrap gap-x-in-2 gap-y-in-0.5 text-in-small text-in-ink-soft', className)}>{stages.map((s, i) => {
    const [icon, word] = STAGE[s.state || ''] || ['circle', 'Later'];
    return <li key={s.name} aria-current={s.state === 'now' ? 'step' : undefined} data-slot="in-stage" data-state={s.state || undefined} className={cx('in-stage flex items-center gap-in-1', s.timer && 'relative', s.state === 'now' && 'font-semibold text-in-ink')}>
      {i > 0 && <span aria-hidden data-slot="in-stage-way" className="in-stage-way mr-in-1 font-normal">{s.aside ? '\u21C4' : '\u2192'}</span>}{s.timer ? <><Timer {...s.timer} />{!says(icon, s.timer) && <span data-slot="in-heard" className="in-heard sr-only">{`, ${word}: `}</span>}</> : live && <Icon name={icon} size={12} label={word} className={s.state === 'past' ? 'text-in-done-ink' : undefined} />}<span data-slot="in-stage-name">{s.name}</span>
      {s.times! > 1 && <span data-slot="in-stage-times" className="in-stage-times font-normal text-in-ink-soft"><span aria-hidden data-slot="in-stage-count">{`${s.times}\u00D7`}</span><span data-slot="in-heard" className="in-heard sr-only">{`${s.times} times`}</span></span>}
    </li>;
  })}</ol>;
}
