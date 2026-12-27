import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { follow, type Follow } from '../lib/follow';
import type { Moment } from '../lib/time';
import type { Tone } from '../lib/tone';
import { Working } from './working';

export type StatusProps = {
  tone?: Tone;
  /** For `running`: when it began. Then it needs no word, as the time says it. */
  since?: Moment | null;
  /** With this or `onClick` it is a link to what it says. */
  href?: string;
  onClick?: Follow;
  /** Read out instead of the word: what it is about. */
  label?: string;
  /** Left on the link as `data-card`, for an app that finds its links by it. */
  card?: string | number;
  children?: ReactNode;
};

/** What waits for you has no dot: its word stands on the colour. */
export function Status({ tone, since, href, onClick, label, card, children }: StatusProps) {
  const sign = tone === 'running' ? <Working since={since} label={children ? undefined : 'Works'} /> : tone !== 'you' && <span aria-hidden className="in-dot" />;
  const inside = <>{sign}{children && <span className="in-status-word">{children}</span>}</>;
  const all = { className: cx('in-status', `in-tone-${tone || 'idle'}`), 'aria-label': label || undefined, 'data-card': card || undefined };
  return href || onClick ? <a {...all} {...follow({ href }, onClick)}>{inside}</a> : <span {...all}>{inside}</span>;
}
