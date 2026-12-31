import { Fragment, useId, useRef, useState, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { follow, type Follow } from '../lib/follow';
import type { IconName } from '../lib/icons';
import { thousands } from '../lib/thousands';
import { momentOf, type Moment } from '../lib/time';
import { runsOn, type RunsOn } from './agent-link';
import { Icon } from './icon';
import { Maker } from './maker';
import { mark, NEAR } from './mark';
import { NAV } from './nav';
import { ROW_META } from './row';
import { SectionBar } from './section-bar';
import type { TimerProps } from './timer';
import { Working } from './working';

/** With `maker` its mark stands before the name. The model and the account are then said with the name. */
export type TeamItem = RunsOn & {
  id: string | number;
  title: ReactNode;
  /** A short role or status below the task. Both lines may wrap. */
  profile?: ReactNode;
  /** `talk` is a conversation of your own. */
  state?: 'idle' | 'talk' | 'done' | 'stopped' | 'failed' | null;
  /** How long it worked, in the place of its mark. The sign of one that stopped or failed then stands before its name. The line is one link, so put no other Timer in it. */
  timer?: TimerProps | null;
  /** At it now. Of no use with `timer`. */
  works?: boolean;
  /** When that began. The sign then counts from there, and `end` is left out. Of no use with `timer`. */
  since?: Moment | null;
  /** A time or a count. With `timer` it is something else than how long it worked, such as when it was finished, and it is left out while it works. */
  end?: ReactNode;
  /** What it waits for from you, in words. It stands instead of `end`. */
  asks?: ReactNode;
  /** How many tokens are in its context. It stands last, also while it works. */
  size?: number | null;
  href?: string;
  onClick?: Follow;
  current?: boolean;
  lead?: boolean;
  /** Those that work for it. */
  items?: readonly TeamItem[];
  /** The ones that are finished, folded. */
  past?: { label: string; items: readonly TeamItem[] };
};

export type TeamProps = { groups: readonly { title?: string; items: readonly TeamItem[] }[]; label?: string; className?: string };

export type ContextSizeProps = { /** Nothing is drawn when it is not known. */ tokens?: number | null; className?: string };

/** How much is in the context of an agent, such as 57k: at the end of its line in a Team, and in the bar above its conversation. */
export function ContextSize({ tokens, className }: ContextSizeProps) {
  const size = thousands(tokens), said = `${size.replace('<', 'less than ')} tokens in its context`;
  // own measure min-w-[4ch]: the longest one that is common, such as 142k, so what stands before it lines up too.
  return size ? <span role="img" aria-label={said} title={said} data-slot="in-context-size" className={cx('min-w-[4ch] shrink-0 text-right text-in-tiny font-normal whitespace-nowrap text-in-ink-soft tabular-nums', className)}>{size}</span> : null;
}

const TEAM: Record<string, IconName> = { idle: 'circle', talk: 'message-square', done: 'check', stopped: 'square', failed: 'circle-alert' };
/** What a timer does not say by itself, read out behind it. */
const SAID: Record<string, string> = { done: 'Finished', stopped: 'Stopped', failed: 'Failed' };

const LINE = 'in-team-line flex min-h-in-control-sm cursor-pointer list-none items-center gap-in-2 py-in-1 text-in-small part-focus-visible:-outline-offset-2 [&::-webkit-details-marker]:hidden';
const OTHER = 'text-in-ink-soft part-hover:bg-in-hover';
// It stands on the sides of what it is in, which gives them as --gutter, or else on those of a menu.
// own measure px-[var(--gutter,var(--space-4))]: the sides of what it is in.
const SIDES = 'px-[var(--gutter,var(--space-4))]';
// own measure pr-[var(--gutter,var(--space-4))]: the same side, for one that works for another.
const SIDES_UNDER = 'pl-in-4 pr-[var(--gutter,var(--space-4))]';
// A line joins the ones below to the one above.
// own measure ml-[calc(var(--gutter,var(--space-4))+var(--mark)/2)]: the line stands under the middle of the mark above it.
const UNDER = 'in-team-under ml-[calc(var(--gutter,var(--space-4))+var(--mark)/2)] border-l border-in-line';
// The sign turns only for its own list, and not for one inside it that is closed.
const TURNS = '[&:where([open])>summary>[data-slot=in-icon]]:transform-[rotate(90deg)]';

// Where you are keeps its ground under the pointer. What waits for you takes the colour itself: its ground, its icon and its ring.
function look(x: TeamItem) {
  const near = x.timer && (x.current ? NEAR.on : x.asks ? NEAR.asksOver : NEAR.over);
  if (x.asks) return ['is-asking text-in-ink part-focus-visible:outline-in-asks-ink', x.current ? 'bg-in-asks-fill' : 'bg-in-asks-ground part-hover:bg-in-asks-over', near];
  return [x.current ? 'bg-in-fill text-in-ink' : OTHER, near];
}

function one(x: TeamItem, within: boolean) {
  const under = x.items && x.items.length > 0, sides = within ? SIDES_UNDER : SIDES, state = x.state || 'idle', icon = TEAM[state] || 'circle';
  // The timer knows whether it works now. What it cannot say keeps its sign: one that stopped is grey like one that rests, and so is one that failed.
  const works = x.timer ? x.timer.state === 'works' : x.works, held = !!x.timer && !works && (state === 'stopped' || state === 'failed');
  const runs = x.maker ? runsOn(x).join(', ') : '', title = [typeof x.title === 'string' && x.title, runs].filter(Boolean).join(': '), hasRuns = !!(x.maker || x.model || x.account);
  return <li key={x.id} data-slot="in-team-item">
    <a {...follow(x, x.onClick)} aria-current={x.current ? 'true' : undefined} data-slot="in-team-line" className={cx(LINE, sides, look(x), x.lead && 'is-lead')}>
      {x.timer ? mark([icon, SAID[state] || ''], null, 'self-center', x.timer, works || !SAID[state]) : works ? <Working label="Works" since={x.since} /> : <Icon name={icon} size={14} className={cx(NAV.icon, x.asks && 'text-in-asks-icon')} />}
      <span data-slot="in-team-title" className={cx('in-team-title relative min-w-0 flex-1', x.profile ? 'wrap-anywhere' : 'truncate', x.lead && 'font-semibold text-in-ink')} title={title || undefined}>
        {held && <Icon name={icon} size={14} className={cx('mr-in-1 inline align-middle', state === 'failed' ? 'text-in-failed-ink' : 'text-in-ink-soft')} />}
        {!x.profile && x.maker && <Maker of={x.maker} size={14} quiet className="mr-in-1 inline align-middle" />}{x.title}
        {x.profile ? <span data-slot="in-team-profile" className="block text-in-tiny font-normal text-in-ink-soft">
          {x.profile}{hasRuns && <> · {x.maker && <Maker of={x.maker} size={14} company className="inline align-middle" />}{x.model && `${x.maker ? ' ' : ''}${x.model}`}{x.account && ` · ${x.account}`}</>}
        </span> : runs && <span data-slot="in-heard" className="in-heard sr-only">{`, ${runs}`}</span>}
      </span>
      {x.asks ? <span data-slot="in-nav-asks" className={NAV.asks}>{x.asks}</span> : !(works && (x.timer || momentOf(x.since) !== null)) && x.end && <span data-slot="in-row-meta" className={cx(ROW_META, 'shrink-0')}>{x.end}</span>}
      <ContextSize tokens={x.size} />
    </a>
    {(under || x.past) && <div data-slot="in-team-under" className={UNDER}>
      {under && <ul aria-label={`Works for ${x.title}`} data-slot="in-team-list">{x.items!.map((y) => one(y, true))}</ul>}
      {x.past && <details open={x.past.items.some((y) => y.current) || undefined} data-slot="in-team-past" className={TURNS}><summary data-slot="in-team-line" className={cx(LINE, SIDES_UNDER, OTHER)}><Icon name="chevron-right" size={12} className={cx(NAV.icon, 'transition-[transform] duration-in-fast ease-[ease]')} />{x.past.label}</summary><ul aria-label={x.past.label} data-slot="in-team-list">{x.past.items.map((y) => one(y, true))}</ul></details>}
    </div>}
  </li>;
}

/** Who works here, and who works for whom. */
export function Team({ groups, label, className, ...events }: TeamProps & Pick<React.ComponentProps<'nav'>, 'id' | 'onKeyDown' | 'onClick'>) {
  return <nav {...events} aria-label={label || 'Agents'} data-slot="in-team" className={cx('in-team pt-in-1 pb-in-2', className)}>{groups.filter((g) => g.items.length).map((g, i) => <Fragment key={i}>{g.title && <h3 data-slot="in-team-name" className={cx(SIDES, 'pt-in-3 pb-in-1 text-in-small font-semibold')}>{g.title}</h3>}<ul aria-label={g.title} data-slot="in-team-list">{g.items.map((x) => one(x, false))}</ul></Fragment>)}</nav>;
}

export type TeamBarProps = TeamProps & {
  /** The current conversation, such as the Lead. */
  name: string;
  /** Who made the model it uses. Its mark stands before the name. */
  maker?: TeamItem['maker'];
  /** Actions beside it in the same bar, such as New session. */
  right?: ReactNode;
  /** Start with the team open. */
  defaultOpen?: boolean;
};

/** The current conversation opens the team. The actions beside it stay in the same bar. */
export function TeamBar({ name, maker, right, defaultOpen, ...team }: TeamBarProps) {
  const [open, set] = useState(!!defaultOpen), id = useId(), button = useRef<HTMLButtonElement>(null);
  function close() { set(false); button.current?.focus(); }
  function escape(e: React.KeyboardEvent) {
    if (open && e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); close(); }
  }
  const trigger = <button ref={button} type="button" aria-label={`Choose an agent: ${name}`} aria-expanded={open} aria-controls={open ? id : undefined}
    onClick={() => set(!open)} onKeyDown={escape} data-slot="in-team-switch"
    className="flex min-h-in-control-sm max-w-full min-w-0 items-center gap-in-1 part-focus-visible:-outline-offset-2 part-hover:underline">
    {maker && <Maker of={maker} size={14} company />}
    <span data-slot="in-team-current" className="min-w-0 truncate">{name}</span>
    <Icon name={open ? 'chevron-down' : 'chevron-right'} size={14} className="text-in-ink-soft" />
  </button>;
  return <>
    <SectionBar title={trigger} right={right} className="is-one [&>:where([data-slot=in-spacer])]:hidden [&>:where([data-slot=in-bar-right])]:gap-x-in-1" />
    {open && <Team {...team} id={id} onKeyDown={escape} onClick={(e) => {
      if ((e.target as Element).closest('a') && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) close();
    }} />}
  </>;
}
