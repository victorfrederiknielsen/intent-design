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
};

const STANDS: Record<PullRequestState, readonly [Tone, IconName, string]> = { open: ['done', 'git-pull-request', 'open'], draft: ['idle', 'git-pull-request-draft', 'a draft'], merged: ['idle', 'git-merge', 'merged'], closed: ['fail', 'git-pull-request-closed', 'closed'] };

/** A pull request in one line. */
export function PullRequest({ name, url, state, says, failed, children }: PullRequestProps) {
  const at = placeOf(url), [tone, icon, word] = (state && STANDS[state]) || ['idle', 'git-pull-request', undefined] as const, how = word && word + (at ? ` on ${at.name}` : '');
  const inside = <><Icon name={icon} size={14} /><span className="in-pr-name">{name}</span>{how && <span data-slot="in-heard" className="in-heard">{` ${how}`}</span>}</>, look = cx('in-pr-link', `in-tone-${tone}`), title = how && `It is ${how}`;
  return <div className="in-pr">
    {at ? <a className={look} href={url!} title={title} target="_blank" rel="noopener noreferrer">{inside}</a> : <span className={look} title={title}>{inside}</span>}
    {says && <strong>{says}</strong>}{failed && <span className="in-pr-failed">{failed}</span>}{Children.toArray(children).map((x, i) => <span key={i}>{x}</span>)}
  </div>;
}
