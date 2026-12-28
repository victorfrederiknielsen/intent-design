import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { Moment } from '../lib/time';
import type { Tone } from '../lib/tone';
import { Working } from './working';

export type BadgeProps = { tone?: Tone; /** Something works on it now. */ works?: boolean; /** When that began. */ since?: Moment | null; className?: string; children?: ReactNode };

const TONES: Record<Tone, string> = {
  idle: 'border-in-fill bg-in-hover text-in-ink-soft',
  running: 'border-in-active-line bg-in-active-wash text-in-active-ink',
  done: 'border-in-done-line bg-in-done-wash text-in-done-ink',
  you: 'border-in-asks-line bg-in-asks-wash text-in-asks-ink',
  fail: 'border-in-failed-line bg-in-failed-wash text-in-failed-ink',
};

export function Badge({ tone, works, since, className, children }: BadgeProps) {
  return <span data-slot="in-badge" className={cx('in-badge inline-flex items-center gap-in-1 whitespace-nowrap border px-in-2 py-px text-in-tiny leading-in-tight font-medium', TONES[tone || 'idle'], className)}>{works && <Working since={since} className="leading-[inherit]" />}{children}</span>;
}
