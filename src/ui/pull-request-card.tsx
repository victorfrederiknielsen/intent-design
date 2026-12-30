import { useEffect, useRef, type ReactNode, type RefObject } from 'react';
import { useCardPlaced, useRoom } from '../lib/card';
import { cx } from '../lib/cx';
import { TOP } from '../lib/placed';
import { inFull, momentOf, type Moment } from '../lib/time';
import { MENU, OVER } from './menu';
import { Timer, type TimerProps } from './timer';

export type PullRequestCheck = {
  name: string;
  /** `waiting`: it has not begun. null: it came to something that is not known. */
  state: 'passed' | 'failed' | 'running' | 'waiting' | null;
  /** How long it took, in seconds. */
  took?: number | null;
  /** When it began, while it runs. Its time counts on from there. */
  since?: Moment | null;
};

/** What GitHub knows of a pull request. Leave out what is not known, or give null: 0 is said as 0. */
export type OnGitHub = {
  state?: 'open' | 'draft' | 'merged' | null;
  size?: { added: number; removed: number; files: number } | null;
  /** The one it builds on, such as #102. */
  on?: ReactNode;
  /** An empty list: it has none. */
  checks?: readonly PullRequestCheck[] | null;
  /** How many checks there are besides those. Leave out what failed or runs last. */
  more?: number | null;
  /** How many there are. */
  comments?: number | null;
  /** How old all of this is, in words, when that matters. */
  age?: ReactNode;
};

export type PullRequestCardProps = OnGitHub & { title: ReactNode; className?: string };

const STATE = { open: 'Open', draft: 'Draft', merged: 'Merged' };
// What matters most stands first, and is the last to be left out.
const ORDER = ['failed', 'running', 'waiting', null, 'passed'] as const;
// So many lines at most. In a low window there are fewer, down to one check and how many more there are.
const LINES = 9, LEAST = 2;

// own measure w-[calc(var(--unit)*95)]: the name of a check with its time and its state on one line.
const BOX = 'in-pr-card w-[calc(var(--unit)*95)] cursor-default bg-in-band text-left text-in-tiny font-normal leading-in-normal text-in-ink-soft wrap-anywhere';
// On the ground of an Ask the timers have more of their colour. The card has a ground of its own, so there they take their own again.
const OWN = '[--resting:initial] [--timer-done:initial] [--timer-stuck:initial]';
// A browser gives room to what floats, and the lines go from side to side.
// own measure max-w-[calc(100vw-2*var(--space-1))]: the window, with the gap that usePlaced leaves on both sides.
const FLOATS = 'block p-0 max-w-[calc(100vw-2*var(--space-1))]';
const PART = 'border-in-line px-in-3 py-in-2 [&:where(:not(:first-child))]:border-t';
const HEAD = 'flex justify-between gap-in-3';
const NAME = 'font-semibold text-in-ink';
// own measure grid-cols-[var(--mark)_minmax(0,1fr)_auto]: the names stand in one line behind the timers.
const LINE = 'mt-in-1 grid grid-cols-[var(--mark)_minmax(0,1fr)_auto] items-baseline gap-x-in-2';
// own measure h-[1lh]: on the middle of the first line of the name.
const NOT_BEGUN = 'grid h-[1lh] place-items-center self-start before:size-in-2 before:rounded-in-full before:border-[1.5px] before:border-in-edge before:content-[""]';

/** Whether there is anything to say. How old nothing is does not count. */
export const knownOf = (x: OnGitHub | null | undefined): x is OnGitHub => !!x && (!!x.state || !!x.size || !!x.on || !!x.checks || typeof x.comments === 'number');

function timerOf({ state, took, since }: PullRequestCheck): TimerProps | null {
  if (state === 'running') return momentOf(since) === null ? { state: 'works', worked: took ?? null, at: 0 } : { state: 'works', worked: 0, at: since! };
  if (state === 'waiting' || !state && typeof took !== 'number') return null;
  return { state: state === 'passed' ? 'done' : state === 'failed' ? 'stuck' : 'rests', worked: took ?? null, at: 0 };
}

const still = (n: number) => n === 1 ? 'still runs' : 'still run';

/** Such as 1 of 3 failed. Where some are not in the list, it says no more than the list does. */
function sumOf(checks: readonly PullRequestCheck[], more: number): string {
  const all = checks.length + more, many = (s: PullRequestCheck['state']) => checks.filter((c) => c.state === s).length;
  const of = (n: number, words: string) => `${more && n === checks.length ? 'at least ' : ''}${n} of ${all} ${words}`;
  const failed = many('failed'), runs = many('running'), waits = many('waiting'), passed = many('passed');
  if (failed) return of(failed, 'failed');
  if (runs) return of(runs, still(runs));
  if (waits) return of(waits, waits === 1 ? 'waits' : 'wait');
  if (more) return String(all);
  return passed < all ? of(passed, 'passed') : all === 1 ? '1 passed' : `All ${all} passed`;
}

function Checks({ checks, more, lines }: { checks: readonly PullRequestCheck[]; more: number; lines: number }) {
  if (!checks.length && !more) return <div data-slot="in-pr-card-checks" className={PART}>No checks</div>;
  const sorted = ORDER.flatMap((s) => checks.filter((c) => (c.state ?? null) === s)), fits = sorted.length + (more ? 1 : 0) <= lines;
  const shown = fits ? sorted : sorted.slice(0, lines - 1), rest = sorted.slice(shown.length), left = rest.length + more;
  const same = !more && rest.every((c) => c.state === rest[0]!.state) ? rest[0]?.state : null, words = same === 'running' ? still(left) : same === 'passed' || same === 'failed' ? same : '';
  return <div data-slot="in-pr-card-checks" className={PART}>
    <div data-slot="in-pr-card-head" className={HEAD}><span data-slot="in-pr-card-name" className={NAME}>Checks</span><span data-slot="in-pr-card-sum">{sumOf(checks, more)}</span></div>
    {shown.length > 0 && <ul data-slot="in-pr-card-list">{shown.map((c, i) => {
      const timer = timerOf(c), took = c.state !== 'running' && typeof c.took === 'number' ? inFull(c.took) : null, says = c.state === 'running' ? 'still runs' : c.state === 'waiting' ? 'not begun' : c.state;
      return <li key={i} data-slot="in-pr-card-check" data-state={c.state ?? undefined} className={LINE}>
        <span aria-hidden data-slot="in-pr-card-mark" className={c.state === 'waiting' ? NOT_BEGUN : undefined}>{timer && <Timer {...timer} card={false} />}</span>
        <span data-slot="in-pr-card-words" className="text-in-ink">{c.name}{(says || took) && <span data-slot="in-heard" className="in-heard sr-only">: {[says, took].filter(Boolean).join(', ')}</span>}</span>
        {c.state === 'failed' && <span aria-hidden data-slot="in-pr-card-failed" className="text-in-failed-ink">Failed</span>}
      </li>;
    })}</ul>}
    {left > 0 && shown.length > 0 && <div data-slot="in-pr-card-more" className="mt-in-1">{left} more{words && ` ${words}`}</div>}
  </div>;
}

function Inside({ title, state, size, on, checks, more, comments, age, lines = LINES }: PullRequestCardProps & { lines?: number }) {
  const top = [state && STATE[state], size && `+${size.added} −${size.removed} in ${size.files} ${size.files === 1 ? 'file' : 'files'}`].filter(Boolean).join(', ');
  return <>
    <div data-slot="in-pr-card-top" className={PART}><div data-slot="in-pr-card-title" className="text-in-small font-semibold text-in-ink">{title}</div>{(top || on) && <div data-slot="in-pr-card-how">{top}{on && <>{top ? ', builds on ' : 'Builds on '}{on}</>}</div>}</div>
    {checks && <Checks checks={checks} more={Math.max(0, more || 0)} lines={lines} />}
    {typeof comments === 'number' && <div data-slot="in-pr-card-comments" className={cx(PART, HEAD)}><span data-slot="in-pr-card-name" className={NAME}>Comments</span><span data-slot="in-pr-card-sum">{comments}</span></div>}
    {age && <div data-slot="in-pr-card-age" className={PART}>{age}</div>}
  </>;
}

/** What GitHub knows of a pull request: how it stands, its size, its checks, and how many comments it has. Nothing in it can be pressed. */
export function PullRequestCard({ className, ...what }: PullRequestCardProps) {
  if (!knownOf(what)) return null;
  return <div data-slot="in-pr-card" className={cx(MENU.box, BOX, OWN, 'max-w-full', className)}><Inside {...what} /></div>;
}

/** The same beside a row of PullRequests, which says when it is open. `at` is what it stands under, and `link` the one that it describes. */
export function PullRequestCardOver({ id, at, link, close, ...what }: PullRequestCardProps & { id: string; at: RefObject<HTMLElement | null>; link: RefObject<HTMLElement | null>; close: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useCardPlaced(ref, at, close);
  const { room, lines } = useRoom(ref, at, LINES, LEAST, what.checks);
  useEffect(() => {
    // The browser scrolls to what gets the focus. Then the card goes along, as long as the link is in view.
    function scrolled(e: Event) {
      const from = e.target as Node, a = link.current; if (!from.contains(at.current)) return;
      if (a?.matches(':focus-visible')) { const l = a.getBoundingClientRect(), b = from instanceof Element ? from.getBoundingClientRect() : { top: 0, bottom: window.innerHeight }; if (l.bottom > b.top && l.top < b.bottom) return; }
      close();
    }
    document.addEventListener('scroll', scrolled, true);
    return () => document.removeEventListener('scroll', scrolled, true);
  }, []);
  // A browser gives the keyboard a stop on what scrolls. This must not have one, as the focus would leave the title and close it.
  return <div ref={ref} id={id} role="tooltip" tabIndex={-1} {...TOP} data-slot="in-pr-card" className={cx(MENU.box, OVER, BOX, OWN, FLOATS)} style={{ maxHeight: room }}><Inside {...what} lines={lines} /></div>;
}
