import { createContext, useContext, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { IconName } from '../lib/icons';
import type { Moment } from '../lib/time';
import { Icon } from './icon';
import { LineNote, type LineNoteProps } from './line-note';
import { mark, NEAR, WORKS, type Sign } from './mark';
import { TALK } from './talk';
import type { TimerProps } from './timer';

type Id = { id?: string | number };
/** What you said. */
export type FlowMine = Id & { mine: true; when?: ReactNode; about?: ReactNode; text: ReactNode };
/** What it says. */
export type FlowSays = Id & { says: ReactNode };
/** What happened to the session itself. */
export type FlowNote = Id & { note: ReactNode; tone?: LineNoteProps['tone']; action?: ReactNode };
/** What it does. Without a title there is only the sign. */
export type FlowAct = Id & {
  icon?: IconName;
  title?: ReactNode;
  /** Whom the title is about, right after it: an AgentLink. In the title itself a long name would go as a whole, mark and all. Here it is cut. */
  who?: ReactNode;
  /** Stands at the end. With `timer` it is something else than how long it worked, such as when it was finished. */
  meta?: ReactNode;
  /** `stopped` is for a helper that has a `timer`. */
  tone?: 'fail' | 'stopped' | null;
  /** How long a helper worked, in the place of the icon, or the agent itself in the last line. The icon of what stopped or failed then stands before the title. */
  timer?: TimerProps | null;
  /** It does this now. Of no use with `timer`. */
  now?: boolean;
  /** When that began. Of no use with `timer`. */
  since?: Moment | null;
  open?: boolean;
  /** Opens under it. */
  body?: ReactNode;
  /** What a helper does, instead of `body`. */
  items?: readonly FlowItem[];
  /** The name of the items. */
  label?: string;
};
export type FlowItem = FlowMine | FlowSays | FlowNote | FlowAct;
export type FlowProps = { items: readonly FlowItem[]; label?: string; className?: string };

// One that stands in another, for what a helper does, is a line deeper.
const Within = createContext(false);

// Its sides are those of what it is in, which gives them as --gutter, or else those of the page.
// own measure max-md:[--gutter:var(--space-4)]: the sides of a phone.
const LOOK = 'in-flow pb-in-3 max-md:[--gutter:var(--space-4)]';
// own measure mr-[var(--gutter,var(--space-6))]: the sides of what it is in.
// own measure ml-[calc(var(--gutter,var(--space-6))+var(--mark)/2)]: its line stands under the middle of the mark above it.
const INNER = 'in-flow mr-[var(--gutter,var(--space-6))] ml-[calc(var(--gutter,var(--space-6))+var(--mark)/2)] border-l border-in-line';
// own measure [--gutter:var(--space-4)]: beside that line there is less room at the side.
const INNER_ITEM = '[--gutter:var(--space-4)]';
// own measure pl-[var(--gutter,var(--space-6))]: the sides of what it is in.
// own measure pr-[var(--gutter,var(--space-6))]: the same at the other side.
const LEFT = 'pl-[var(--gutter,var(--space-6))]', RIGHT = 'pr-[var(--gutter,var(--space-6))]';
// Words are as large here as the app around them, also those of Markdown.
// own measure [&>*]:max-w-[var(--measure)]: how long a line may be to read well.
const SAYS = 'in-flow-says py-in-2 [&>*]:max-w-[var(--measure)] [&>*]:wrap-anywhere';
const SAYS_TEXT = 'text-in-text leading-in-normal [&_:where([data-slot=in-md])]:text-in-text [&_:where([data-slot=in-md])]:leading-in-normal';
const SAYS_SMALL = 'text-in-small leading-in-normal [&_:where([data-slot=in-md])]:text-in-small [&_:where([data-slot=in-md])]:leading-in-normal';
// Yours are on the ground of a bar.
const MINE = 'in-flow-mine mb-in-2 border-b border-in-line bg-in-band py-in-3 text-in-text';
// own measure max-w-[var(--measure)]: how long a line may be to read well.
const TEXT = 'max-w-[var(--measure)] whitespace-pre-wrap wrap-anywhere';
// What it does is one line, open when you want to see it.
const LINE = 'in-flow-line flex min-h-in-control-sm list-none items-center gap-in-2 py-in-1 [&::-webkit-details-marker]:hidden';
const OPENS = 'cursor-pointer part-hover:bg-in-hover part-hover:text-in-ink part-focus-visible:-outline-offset-2';
/** The sign of a helper that did not finish, when it has none of its own, and the word for it. */
const HELD: Record<string, Sign> = { fail: ['circle-alert', 'Failed'], stopped: ['square', 'Stopped'] };
// The sign turns only for its own line, and not for one inside it that is closed.
const TURNS = '[&:where([open])>summary>:last-child]:transform-[rotate(90deg)]';
// own measure w-[var(--mark)]: an icon and the time of what works take the same room, so the words behind them stand in one line.
const ICON = 'w-[var(--mark)]';

/** Everything that happens while an agent works, in one flow, oldest first. */
export function Flow({ items, label, className }: FlowProps) {
  const within = useContext(Within);
  return <ol data-slot="in-flow" className={cx(within ? INNER : LOOK, className)} aria-label={label || 'What happens'}><Within.Provider value>{items.map((x, i) => <li key={x.id || i} data-slot="in-flow-item" className={within ? INNER_ITEM : undefined}>{item(x, within, !i)}</li>)}</Within.Provider></ol>;
}

function item(x: FlowItem, within: boolean, first: boolean) {
  if ('mine' in x && x.mine) return <div data-slot="in-flow-mine" className={cx(MINE, LEFT, RIGHT, !first && 'mt-in-2 border-t')}><div data-slot="in-talk-head" className={TALK.head}><strong data-slot="in-talk-who" className={TALK.who}>You</strong><span data-slot="in-row-meta" className={TALK.when}>{x.when}</span></div>{x.about && <div data-slot="in-talk-about" className={TALK.about}>{x.about}</div>}<p data-slot="in-flow-text" className={TEXT}>{x.text}</p></div>;
  if ('says' in x && x.says) return <div data-slot="in-flow-says" className={cx(SAYS, LEFT, within ? SAYS_SMALL : [SAYS_TEXT, RIGHT])}>{x.says}</div>;
  if ('note' in x && x.note) return <LineNote tone={x.tone || 'info'} action={x.action}>{x.note}</LineNote>;
  const a = x as FlowAct, inner = a.items && a.items.length ? <Flow label={a.label || 'What the helper does'} items={a.items} /> : a.body, fail = a.tone === 'fail', { timer } = a;
  // The timer knows whether it works now. What it cannot say keeps its sign.
  const now = timer ? timer.state === 'works' : a.now, held = timer && !now && a.tone ? HELD[a.tone] : undefined;
  const look = cx(LINE, LEFT, !within && RIGHT, fail ? 'text-in-failed-ink' : now ? 'text-in-ink' : 'text-in-ink-soft', now && 'font-medium', inner && [OPENS, timer && NEAR.over]);
  const line = <>{timer ? mark(held || [WORKS, 'Now'], null, 'self-center', timer) : now ? mark([WORKS, 'Now'], a.since, 'mt-0 self-center') : <Icon name={a.icon!} size={14} className={ICON} />}<span data-slot="in-flow-title" className={cx('in-flow-title min-w-0 flex-1', a.who ? 'flex items-baseline gap-in-1 whitespace-nowrap' : 'truncate')}>{held && <Icon name={a.icon || held[0] as IconName} size={14} className={cx('mr-in-1 inline align-middle', a.who && 'shrink-0 self-center')} />}{a.who ? <><span data-slot="in-flow-word" className="shrink-0">{a.title}</span>{a.who}</> : a.title}</span>{a.meta && <span data-slot="in-row-meta" className={cx('in-row-meta shrink-0', fail && 'text-in-failed-ink')}>{a.meta}</span>}</>;
  return inner ? <details open={a.open || undefined} data-slot="in-flow-act" className={cx('in-flow-act text-in-small', TURNS)}><summary data-slot="in-flow-line" className={look}>{line}<Icon name="chevron-right" size={12} className="-ml-in-1 text-in-ink-soft transition-[transform] duration-in-fast ease-[ease]" /></summary>{inner}</details> : <div data-slot="in-flow-act" className="in-flow-act text-in-small"><div data-slot="in-flow-line" className={look}>{line}</div></div>;
}
