import { Children, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { IconName } from '../lib/icons';
import type { Tone } from '../lib/tone';
import { Icon } from './icon';
import { placeOf } from './source';

export type PullRequestState = 'open' | 'draft' | 'merged' | 'closed';

export type PullRequestProps = {
  /** Such as web#412. */
  name: ReactNode;
  url?: string | null;
  /** How it stands where it is kept. Nothing when that is not known. */
  state?: PullRequestState | null;
  /** What holds or moves it, first. */
  says?: ReactNode;
  /** What went wrong. */
  failed?: ReactNode;
  /** The rest, each a piece of its own. */
  children?: ReactNode;
  className?: string;
};

const STANDS: Record<PullRequestState, readonly [Tone, IconName, string]> = { open: ['done', 'git-pull-request', 'open'], draft: ['idle', 'git-pull-request-draft', 'a draft'], merged: ['idle', 'git-merge', 'merged'], closed: ['fail', 'git-pull-request-closed', 'closed'] };

// The icon and its colour say how it stands. The words after its name say what holds or moves it.
const INK: Record<Tone, string> = { idle: 'text-in-ink-soft', running: 'text-in-active-ink', done: 'text-in-done-ink', you: 'text-in-asks-ink', fail: 'text-in-failed-ink' };
const LOOK = 'in-pr flex min-w-0 flex-wrap items-baseline gap-x-in-3 gap-y-in-0.5 text-in-small text-in-ink-soft wrap-anywhere';
// Only its name is underlined, not the icon.
const NAME = 'in-pr-link group/pr relative inline-flex min-w-0 items-baseline gap-in-1 text-in-ink no-underline';

/** A pull request in one line. */
export function PullRequest({ name, url, state, says, failed, children, className }: PullRequestProps) {
  const at = placeOf(url), [tone, icon, word] = (state && STANDS[state]) || ['idle', 'git-pull-request', undefined] as const, how = word && word + (at ? ` on ${at.name}` : '');
  const inside = <><Icon name={icon} size={14} className={cx('self-center', INK[tone])} /><span data-slot="in-pr-name" className={cx('in-pr-name min-w-0', at && 'underline underline-offset-3 group-part-hover/pr:decoration-2')}>{name}</span>{how && <span data-slot="in-heard" className="in-heard sr-only">{` ${how}`}</span>}</>, title = how && `It is ${how}`;
  return <div data-slot="in-pr" className={cx(LOOK, className)}>
    {at ? <a data-slot="in-pr-link" className={NAME} href={url!} title={title} target="_blank" rel="noopener noreferrer">{inside}</a> : <span data-slot="in-pr-link" className={NAME} title={title}>{inside}</span>}
    {says && <strong data-slot="in-pr-says" className="min-w-0 font-medium text-in-ink">{says}</strong>}{failed && <span data-slot="in-pr-failed" className="in-pr-failed min-w-0 text-in-failed-ink">{failed}</span>}{Children.toArray(children).map((x, i) => <span key={i} data-slot="in-pr-more" className="min-w-0">{x}</span>)}
  </div>;
}
