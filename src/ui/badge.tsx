import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { Moment } from '../lib/time';
import type { Tone } from '../lib/tone';
import { Working } from './working';

export type BadgeProps = { tone?: Tone; /** Something works on it now. */ works?: boolean; /** When that began. */ since?: Moment | null; className?: string; children?: ReactNode };

export function Badge({ tone, works, since, className, children }: BadgeProps) {
  return <span className={cx('in-badge', `in-badge-${tone || 'idle'}`, className)}>{works && <Working since={since} />}{children}</span>;
}
