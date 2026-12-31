import { useId, useState, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { IconName } from '../lib/icons';
import { Icon } from './icon';
import { placeOf } from './source';
import type { PullRequestState } from './pull-request';

export type StackPull = {
  /** Such as intent#246. */
  name: ReactNode;
  /** Its page on GitHub. Without one the name is plain words, not a link. */
  url?: string | null;
  /** How it stands, as PullRequest has it. Nothing when that is not known. */
  state?: PullRequestState | null;
  /** The day, or the time since, such as 30 Dec or 2h. */
  when?: ReactNode;
  /** The second line. */
  title?: ReactNode;
  /** What holds or moves it, in small text under the title. */
  says?: ReactNode;
  /** What went wrong, in the colour of failed. */
  failed?: ReactNode;
  /** It is part of this step: the ink at 600, and “in this step” for a screen reader. */
  own?: boolean;
};

export type StackItem = {
  id?: string | number;
  /** 282 reads “Stack #282”. Without one the heading is just “Stack”. */
  number?: number | null;
  /** Shown in the note before the count, such as the repository. */
  repo?: ReactNode;
  /** The pull requests of the stack, the lowest first. A stack without any is left out. */
  prs: readonly StackPull[];
  /** Every stack starts closed. */
  defaultOpen?: boolean;
};

export type StackProps = {
  stacks: readonly StackItem[];
  /** Names the group of stacks, for a screen reader. */
  label?: string;
  className?: string;
};

const STANDS: Record<PullRequestState, readonly [IconName, string]> = { open: ['git-pull-request', 'open'], draft: ['git-pull-request-draft', 'draft'], merged: ['git-merge', 'merged'], closed: ['git-pull-request-closed', 'closed'] };
// The state word and its mark take the colour of how it stands: quiet for merged and draft, done for open, failed for closed.
const INK: Record<PullRequestState, string> = { open: 'text-in-done-ink', draft: 'text-in-ink-faint', merged: 'text-in-ink-faint', closed: 'text-in-failed-ink' };
const PLAIN_INK = 'text-in-ink-faint';

// own measure gap-[calc(var(--unit)*3.5)]: one stack and the next stand 3.5 units apart, with no rule between them.
const STACK = 'in-stack flex min-w-0 flex-col gap-[calc(var(--unit)*3.5)] text-in-small';
// own measure gap-[calc(var(--unit)*1.5)]: the line of a stack and its list are 1.5 units apart.
const GROUP = 'in-stack-group flex min-w-0 flex-col gap-[calc(var(--unit)*1.5)]';
const HEAD = 'in-stack-head flex flex-wrap items-baseline gap-x-in-2 leading-in-tight';
const TOGGLE = 'in-stack-toggle group/toggle inline-flex items-center gap-in-1 p-0 font-semibold text-in-ink';
const TITLE = 'in-stack-title font-semibold text-in-ink group-part-hover/toggle:underline group-part-hover/toggle:underline-offset-3';
const CHEVRON = 'text-in-ink-soft transition-[transform] duration-in-fast ease-[ease] group-part-aria-expanded/toggle:transform-[rotate(90deg)]';
const NOTE = 'in-stack-note text-in-tiny text-in-ink-faint';
const LIST = 'in-stack-prs m-0 flex list-none flex-col p-0';
// own measure grid-cols-[calc(var(--unit)*4.5)_minmax(0,1fr)]: the mark is 18 pixels wide, and the words take what is left.
// own measure py-[calc(var(--unit)*0.75)]: a row of one line stands 24 pixels high.
const ROW = 'in-stack-pr relative grid grid-cols-[calc(var(--unit)*4.5)_minmax(0,1fr)] items-start gap-x-in-2 py-[calc(var(--unit)*0.75)]';
// own measure before:left-[calc(var(--unit)*2)]: the 2 pixel line runs through the middle of the 18 pixel mark.
const LINE_BASE = 'before:absolute before:left-[calc(var(--unit)*2)] before:w-in-0.5 before:bg-in-edge before:content-[""]';
// own measure before:top-[calc(var(--unit)*5+2px)]: the line begins just under the mark, 22 pixels down.
// own measure before:bottom-[calc(var(--unit)*-1)]: and reaches 4 pixels into the row below, to the next mark.
const LINE = 'before:top-[calc(var(--unit)*5+2px)] before:bottom-[calc(var(--unit)*-1)]';
// own measure before:top-[calc(var(--unit)*4)]: a row with no state word begins its line 16 pixels down.
// own measure before:bottom-[calc(var(--unit)*-2)]: and reaches 8 pixels into the row below.
const PLAIN_LINE = 'before:top-[calc(var(--unit)*4)] before:bottom-[calc(var(--unit)*-2)]';
// own measure w-[calc(var(--unit)*4.5)]: the mark is 18 pixels wide, beside one line of text.
// own measure h-[calc(var(--unit)*4.5)]: the same, as high as a line.
const MARK = 'in-stack-mark grid w-[calc(var(--unit)*4.5)] shrink-0 place-items-center h-[calc(var(--unit)*4.5)]';
const MAIN = 'in-stack-main flex min-w-0 flex-col gap-in-1';
// own measure leading-[calc(var(--unit)*4.5)]: the first line is as high as its mark, 18 pixels.
const FIRST_LINE = 'in-stack-line flex min-w-0 flex-wrap items-baseline gap-x-in-2 leading-[calc(var(--unit)*4.5)]';
const LINK = 'in-stack-link min-w-0 wrap-anywhere';
const LINKED = 'underline underline-offset-3 part-hover:text-in-ink part-hover:decoration-2';
const OWN_LINK = 'font-semibold text-in-ink';
const OTHER_LINK = 'font-normal text-in-ink-soft';
const STATE = 'in-stack-state text-in-tiny';
const WHEN = 'in-stack-when text-in-tiny text-in-ink-faint';
// own measure max-w-[var(--measure)]: the title is no wider than a line of prose.
const PRTITLE = 'in-stack-prtitle max-w-[var(--measure)] text-in-small leading-in-normal';
const OWN_TITLE = 'text-in-ink';
const OTHER_TITLE = 'text-in-ink-soft';
// own measure max-w-[var(--measure)]: what holds or moves it is no wider than a line of prose.
const SAYS = 'in-stack-says max-w-[var(--measure)] text-in-tiny';
const SAYS_OPEN = 'text-in-done-ink';
const SAYS_OTHER = 'text-in-ink-soft';
// own measure max-w-[var(--measure)]: what went wrong is no wider than a line of prose.
const FAILED = 'in-stack-failed max-w-[var(--measure)] text-in-tiny text-in-failed-ink';

function One({ stack }: { stack: StackItem }) {
  const [open, setOpen] = useState(!!stack.defaultOpen), listId = useId(), headId = useId();
  const { number, repo, prs } = stack, title = number ? `Stack #${number}` : 'Stack', count = `${prs.length} ${prs.length === 1 ? 'pull request' : 'pull requests'}`;
  return <div data-slot="in-stack-group" role="group" aria-labelledby={headId} className={GROUP}>
    <p data-slot="in-stack-head" id={headId} className={HEAD}>
      <button type="button" data-slot="in-stack-toggle" className={TOGGLE} aria-expanded={open} aria-controls={listId} onClick={() => setOpen((was) => !was)}>
        <Icon name="chevron-right" size={14} className={CHEVRON} />
        <span data-slot="in-stack-title" className={TITLE}>{title}</span>
      </button>
      <span data-slot="in-stack-note" className={NOTE}>{repo ? <>{repo}{' · '}</> : null}{count}</span>
    </p>
    {open && <ol data-slot="in-stack-prs" id={listId} aria-label="Pull requests, lowest first" className={LIST}>
      {prs.map((p, i) => {
        const last = i === prs.length - 1, at = placeOf(p.url), state = p.state ?? null, stand = state ? STANDS[state] : null, plain = !stand;
        const look = cx(LINK, at && LINKED, p.own ? OWN_LINK : OTHER_LINK), inside = <>{p.name}{p.own && <span data-slot="in-heard" className="in-heard sr-only">{', in this step'}</span>}</>;
        return <li key={i} data-slot="in-stack-pr" className={cx(ROW, !last && [LINE_BASE, plain ? PLAIN_LINE : LINE], p.own && 'is-own')}>
          <span aria-hidden="true" data-slot="in-stack-mark" className={cx(MARK, state ? INK[state] : PLAIN_INK)}><Icon name={stand ? stand[0] : 'git-pull-request'} size={14} /></span>
          <div data-slot="in-stack-main" className={MAIN}>
            <div data-slot="in-stack-line" className={FIRST_LINE}>
              {at ? <a data-slot="in-stack-link" className={look} href={p.url!} target="_blank" rel="noopener noreferrer">{inside}</a> : <span data-slot="in-stack-link" className={look}>{inside}</span>}
              {state && stand && <span data-slot="in-stack-state" className={cx(STATE, INK[state])}>{stand[1]}</span>}
              {p.when && <span data-slot="in-stack-when" className={WHEN}>{p.when}</span>}
            </div>
            {p.title && <p data-slot="in-stack-prtitle" className={cx(PRTITLE, p.own ? OWN_TITLE : OTHER_TITLE)}>{p.title}</p>}
            {p.says && <p data-slot="in-stack-says" className={cx(SAYS, p.state === 'open' ? SAYS_OPEN : SAYS_OTHER)}>{p.says}</p>}
            {p.failed && <p data-slot="in-stack-failed" className={FAILED}>{p.failed}</p>}
          </div>
        </li>;
      })}
    </ol>}
  </div>;
}

/** A stack of pull requests in a facts row, closed to one line until opened. */
export function Stack({ stacks, label, className }: StackProps) {
  const shown = stacks.filter((s) => s.prs.length > 0);
  if (!shown.length) return null;
  return <div data-slot="in-stack" role={label ? 'group' : undefined} aria-label={label} className={cx(STACK, className)}>
    {shown.map((s, i) => <One key={s.id ?? s.number ?? i} stack={s} />)}
  </div>;
}
