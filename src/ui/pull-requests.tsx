import { useEffect, useId, useRef, type PointerEvent, type ReactNode } from 'react';
import { followPointer, pointerMoved, useCard } from '../lib/card';
import { cx } from '../lib/cx';
import { follow, type Follow } from '../lib/follow';
import { Icon } from './icon';
import { Process, type ProcessStep } from './process';
import { knownOf, PullRequestCardOver, type OnGitHub } from './pull-request-card';
import { placeOf } from './source';
import { Timer, type TimerProps } from './timer';

export type PullRequestItem = {
  id: string | number;
  title: ReactNode;
  /** Where the title goes. */
  href?: string;
  onClick?: Follow;
  /** Such as #412, or web#412 in a list with more than one repository. Before it is opened, the repository or nothing. */
  name?: ReactNode;
  /** Where it is kept. The name is then the link to it. */
  url?: string | null;
  /** How long agents worked on it, and how it stands. Leave it out as long as it has not begun. */
  timer?: TimerProps | null;
  /** The step of the plan that it belongs to. */
  step?: ReactNode;
  /** What it goes through, as the steps of a Process. What holds it up says why in its name. */
  stages?: readonly ProcessStep[];
  /** Other words in place of the stages, such as that it changed after you approved it. */
  says?: ReactNode;
  /** What you can do about those words, such as a TextButton. */
  action?: ReactNode;
  /** When it was merged, such as 14:07. This too stands in place of the stages. Nothing or null: it is not merged. */
  merged?: ReactNode;
  /** With true or false it has a box to tick. */
  ticked?: boolean;
  /** What GitHub knows of it, for a card under the pointer or with the focus on the title. Its title is that of the row, unless you give another. */
  card?: (OnGitHub & { title?: ReactNode }) | null;
};

export type PullRequestsProps = {
  items: readonly PullRequestItem[];
  /** Each builds on the one before it, so a line joins them. */
  stacked?: boolean;
  /** Such as By themselves. Without it, those that are stacked say how many there are. */
  title?: ReactNode;
  /** Quiet words after the title, such as the repository. */
  about?: ReactNode;
  /** They wait for you: the ground of an Ask, to stand under one. */
  asks?: boolean;
  onTick?: (id: string | number, ticked: boolean) => void;
  className?: string;
};

const SIDES = 'px-in-6 max-md:px-in-4';
const ROW = 'in-prs-row grid gap-x-in-2 py-in-3';
const COLUMNS = {
  // own measure grid-cols-[var(--mark)_minmax(0,1fr)_fit-content(40%)]: the titles stand in one line, and a long step leaves them their place.
  // own measure @max-in-narrow:grid-cols-[var(--mark)_minmax(0,1fr)]: the same, with the step under the rest.
  plain: 'grid-cols-[var(--mark)_minmax(0,1fr)_fit-content(40%)] @max-in-narrow:grid-cols-[var(--mark)_minmax(0,1fr)]',
  // own measure grid-cols-[auto_var(--mark)_minmax(0,1fr)_fit-content(40%)]: with a box to tick in front.
  // own measure @max-in-narrow:grid-cols-[auto_var(--mark)_minmax(0,1fr)]: with that box, and the step under the rest.
  ticks: 'grid-cols-[auto_var(--mark)_minmax(0,1fr)_fit-content(40%)] @max-in-narrow:grid-cols-[auto_var(--mark)_minmax(0,1fr)]',
};

// own measure grid-rows-[1lh]: as high as the first line of the title, so a timer and a circle stand on the middle of it.
const MARK = 'in-prs-mark relative row-span-2 grid grid-rows-[1lh] place-items-center content-start';
const NOT_BEGUN = 'before:size-in-2 before:rounded-in-full before:border-[1.5px] before:border-in-edge before:content-[""]';
// The line goes from under this mark to the next one, and never behind a mark, so it needs no ground to hide it.
const LINE = 'after:absolute after:left-1/2 after:w-px after:bg-in-edge after:content-[""]';
// own measure after:top-[1lh]: from under a timer, which is as high as the line.
// own measure after:top-[calc(.5lh+var(--space-1))]: from under a circle, which is lower.
const FROM = { timer: 'after:top-[1lh]', circle: 'after:top-[calc(.5lh+var(--space-1))]' };
// own measure after:bottom-[calc(var(--space-1)-var(--space-6)-.5lh)]: down to a circle, past the room between two rows.
const TO = { timer: 'after:-bottom-in-6', circle: 'after:bottom-[calc(var(--space-1)-var(--space-6)-.5lh)]' };

// own measure h-[1lh]: on the middle of the first line of the title.
const TICK = 'in-prs-tick relative flex h-[1lh] cursor-pointer items-center before:absolute before:-inset-in-2 before:content-[""]';
const BOX = 'peer/tick m-0 size-in-4 cursor-[inherit] appearance-none rounded-in-sm border border-in-sunk-edge bg-in-sunk shadow-in-sink part-checked:border-transparent part-checked:bg-[light-dark(var(--ink),var(--turned))] part-checked:[box-shadow:none]';
const CHECK = 'pointer-events-none absolute left-in-0.5 hidden text-[light-dark(var(--ground),var(--ink))] peer-part-checked/tick:block';

// The stages of a row are smaller than a Process by itself, with a longer line between them. Where it is narrow they stand close, and go on in the next line without it.
// own measure flex-[1_1_18em]: three stages with short names. With less room beside the number they go under it.
const STAGES = 'w-auto flex-[1_1_18em] text-in-tiny [&_[data-slot=in-process-steps]]:gap-x-in-2 [&_[data-slot=in-process-step]]:gap-in-2 [&_[data-slot=in-process-step]]:after:w-in-6 @max-in-narrow:[&_[data-slot=in-process-step]]:gap-in-1 @max-in-narrow:[&_[data-slot=in-process-step]]:after:hidden';
// What holds it up is said in words here, so it needs no icon beside its timer.
const REASON = '[&_[data-state=stopped]]:font-normal [&_[data-state=stopped]_[data-slot=in-process-name]_svg]:hidden';
// Beside the title, and where it is narrow under the stages.
const STEP = 'in-prs-step min-w-0 py-px text-right text-in-tiny text-in-ink-soft wrap-anywhere @max-in-narrow:pt-in-1 @max-in-narrow:text-left';
const NAME = 'in-prs-name text-in-small tabular-nums';

// What the card stands under: all that is in the row but its sides, so the pointer gets from the row to the card without going over the next one.
const AT = 'in-prs-at pointer-events-none absolute inset-x-0 inset-y-in-3';

// What the pointer is on: a row, or a timer in it. There is one pointer, so one for all rows.
let under: { row: () => void; what: 'row' | 'timer' } | null = null;

/** When the card of a row is open. Where nothing can hover, as on a phone, it never is. */
function useRowCard(there: boolean) {
  const at = useRef<HTMLSpanElement>(null), link = useRef<HTMLAnchorElement>(null), { open, hold, close, enter, leave } = useCard(undefined, 'pull request');
  const hovers = () => matchMedia('(hover: hover)').matches;
  const forget = () => { if (under?.row === close) under = null; };
  useEffect(followPointer, []);
  // Nothing is known any more. When it is known again, it opens as for a pointer that comes.
  useEffect(() => { if (!there) { forget(); close(); } }, [there]);
  // A timer in the row has a card of its own, so on it this one makes room.
  function over(e: PointerEvent) {
    if (!pointerMoved()) return;
    const el = e.target as Element, now = !el.closest('[data-slot=in-pr-card]') && el.closest('[data-slot=in-timer]') ? 'timer' : 'row';
    if (under?.row === close && under.what === now || !hovers()) return;
    under = { row: close, what: now }; if (now === 'row') enter(e); else leave(e);
  }
  function out(e: PointerEvent) { forget(); leave(e); }
  function press(e: { target: EventTarget }) { if (!(e.target as Element).closest('[data-slot=in-pr-card]')) close(); }
  return { at, link, close, open: there && open, row: there ? { onPointerMove: over, onPointerLeave: out, onPointerDown: press, onClick: press } : {}, title: there ? { onFocus: () => { if (link.current!.matches(':focus-visible') && hovers()) { under = null; hold(); } }, onBlur: close } : {} };
}

function Row({ item, next, ticks, id, onTick }: { item: PullRequestItem; next?: PullRequestItem; ticks: boolean; id: string; onTick: PullRequestsProps['onTick'] }) {
  const known = knownOf(item.card), card = useRowCard(known), about = `${id}-card`;
  const { timer, merged, says, action, name, step, stages } = item, at = placeOf(item.url), title = `${id}-title`, number = `${id}-name`;
  const quiet = !timer || merged != null, words = merged != null ? <>Merged {merged}</> : says;
  return <li data-slot="in-prs-row" className={cx(ROW, SIDES, COLUMNS[ticks ? 'ticks' : 'plain'], known && 'relative')} {...card.row}>
    {ticks && (item.ticked === undefined ? <span data-slot="in-prs-tick" className="w-in-4" /> : <label data-slot="in-prs-tick" className={TICK}>
      <input type="checkbox" data-slot="in-prs-box" className={BOX} checked={item.ticked} onChange={(e) => onTick?.(item.id, e.target.checked)} aria-labelledby={name ? `${number} ${title}` : title} /><Icon name="check" size={12} className={CHECK} />
    </label>)}
    <span data-slot="in-prs-mark" className={cx(MARK, !timer && NOT_BEGUN, next && [LINE, FROM[timer ? 'timer' : 'circle'], TO[next.timer ? 'timer' : 'circle']])}>{timer ? <Timer {...timer} /> : <span data-slot="in-heard" className="in-heard sr-only">Not begun: </span>}</span>
    <div data-slot="in-prs-main" className="flex min-w-0 flex-col gap-in-1 wrap-anywhere">
      <span id={title} data-slot="in-prs-title" className={cx('in-prs-title', quiet ? 'text-in-ink-soft' : 'font-medium')}>{item.href || item.onClick ? <a ref={card.link} aria-describedby={card.open ? about : undefined} {...card.title} data-slot="in-prs-link" className="underline-offset-3 part-hover:underline" {...follow(item, item.onClick)}>{item.title}</a> : item.title}</span>
      <div data-slot="in-prs-line" className="flex flex-wrap items-start gap-x-in-3 gap-y-in-0.5 text-in-tiny text-in-ink-soft">
        {name && (at ? <a id={number} data-slot="in-prs-name" className={cx(NAME, 'underline underline-offset-3 part-hover:text-in-ink part-hover:decoration-2')} href={item.url!} target="_blank" rel="noopener noreferrer">{name}<span data-slot="in-heard" className="in-heard sr-only">{` on ${at.name}`}</span></a> : <span id={number} data-slot="in-prs-name" className={NAME}>{name}</span>)}
        {words ? <span data-slot="in-prs-says" className={cx('in-prs-says', merged == null && 'font-medium text-in-ink')}>{words}</span> : stages && stages.length > 0 && <Process line label="Stages" steps={stages} className={cx(STAGES, REASON)} />}
        {action}
      </div>
    </div>
    {step && <span data-slot="in-prs-step" className={cx(STEP, ticks ? '@max-in-narrow:col-start-3' : '@max-in-narrow:col-start-2')}>{step}</span>}
    {known && <span ref={card.at} aria-hidden data-slot="in-prs-at" className={cx(AT, ticks ? 'col-start-3' : 'col-start-2')} />}
    {card.open && <PullRequestCardOver {...item.card} title={item.card?.title ?? item.title} id={about} at={card.at} link={card.link} close={card.close} />}
  </li>;
}

/** Pull requests under each other, each with its way from left to right. A line joins those that build on each other. */
export function PullRequests({ items, stacked, title, about, asks, onTick, className }: PullRequestsProps) {
  const id = useId(), name = title ?? (stacked ? `Stack of ${items.length}` : null), ticks = items.some((x) => x.ticked !== undefined);
  if (!items.length) return null;
  return <section data-slot="in-prs" className={cx('in-prs @container w-full min-w-0 border-b border-in-line pb-in-1 text-in-small', asks && 'is-asking bg-in-asks-wash', className)}>
    {(name || about) && <div data-slot="in-prs-head" className={cx('flex flex-wrap items-baseline gap-x-in-2 gap-y-in-0.5 pt-in-3', SIDES)}>{name && <h2 id={id} data-slot="in-prs-heading" className="in-prs-heading text-in-small font-semibold">{name}</h2>}{about && <span data-slot="in-prs-about" className="text-in-ink-soft">{about}</span>}</div>}
    <ol data-slot="in-prs-list" aria-labelledby={name ? id : undefined} aria-label={name ? undefined : 'Pull requests'}>{items.map((x, i) => <Row key={x.id} item={x} next={stacked ? items[i + 1] : undefined} ticks={ticks} id={`${id}-${i}`} onTick={onTick} />)}</ol>
  </section>;
}
