import { useEffect, useId, useReducer, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent, type RefObject } from 'react';
import { cx } from '../lib/cx';
import { TOP, usePlaced } from '../lib/placed';
import { brief, count, duration, inFull, momentOf, type Moment } from '../lib/time';
import { sumsOf, type Sums, type WorkedPart } from '../lib/worked';
import { MENU, OVER } from './menu';
import { WORKING } from './working';

/** `works`: an agent is on it now. `rests`: it has begun, and nobody is. `waits`: it waits for you. */
export type TimerState = 'works' | 'rests' | 'waits' | 'done';
export type TimerPart = WorkedPart;

export type TimerProps = {
  state: TimerState;
  /** How long was worked, in seconds. null: not known. */
  worked: number | null;
  /** Some of it is not known. The card then has a + behind the time. */
  partly?: boolean;
  /** When the numbers were read. What works counts on from there. */
  at: Moment;
  /** What it is made of. */
  parts?: readonly TimerPart[] | null;
  /** The sum of the parts less `worked`, in seconds. */
  together?: number | null;
  /** Two units, such as 1h 9m, for the head of a project. */
  whole?: boolean;
  /** What it is the time of, read out first. */
  label?: string;
  /** What a press does instead of opening the card, such as opening the line of time. In a list to choose from, as Palette, a press chooses the row instead. */
  onPress?: () => void;
  className?: string;
};

// A row can have a ground that is near the one of a timer. It then says which the timer takes instead: --timer-works, --timer-waits, --timer-done, and --resting, which a Status reads too. See NEAR in mark.tsx.
const STATE: Record<TimerState, { look: string; words: string }> = {
  works: { look: cx('bg-[linear-gradient(100deg,var(--timer-works,var(--active-ground))_35%,var(--active-over)_50%,var(--timer-works,var(--active-ground))_65%)]', WORKING.moves), words: 'works now' },
  // At rest it has the ground of where you are, as a Status has. What takes that ground itself sets --resting.
  rests: { look: 'bg-[var(--resting,var(--fill))] text-in-ink-soft', words: 'nobody works on it now' },
  // More colour than a row that waits has, so it can be seen on one.
  waits: { look: 'bg-[var(--timer-waits,var(--asks-fill))] text-in-asks-ink', words: 'waits for you' },
  done: { look: 'bg-[var(--timer-done,var(--done-ground))] text-in-done-ink', words: 'done' },
};
// Easier to hit than it looks: the room around it counts too.
const HIT = 'relative before:absolute before:-inset-in-1 before:content-[""]';
// own measure w-[var(--mark)]: three characters, and the room of an icon, so the names behind them stand in one line.
const BRIEF = 'w-[var(--mark)]';
// own measure min-w-[var(--mark)]: never narrower than one with one unit.
const WHOLE = 'min-w-[var(--mark)] px-in-1';
// own measure max-w-[calc(var(--unit)*54)]: a name of a few words and its time. A longer name is cut.
const CARD = 'in-timer-card block w-max max-w-[calc(var(--unit)*54)] cursor-default px-in-2 py-in-1 text-left text-in-tiny font-normal leading-in-normal whitespace-nowrap tabular-nums';
const LINE = 'flex justify-between gap-in-3';

// What takes the press and the focus already. A button in one of these is wrong, and so is another stop for the keyboard.
const HOST = 'a[href], button, summary, [role=button], [role=link], [role=tab], [role=option], [role=treeitem], [role^=menuitem]';
// Long enough to pass over a list without anything opening, and to reach the card over the gap.
const OPENS = 300, CLOSES = 150;
// Only one card is open at a time.
let shut: (() => void) | null = null;

function Card({ id, button, close, sums }: { id: string; button: RefObject<HTMLElement | null>; close: () => void; sums: Sums }) {
  const ref = useRef<HTMLSpanElement>(null);
  usePlaced(ref, { button: button.current!, close, still: true, grows: true }, () => {});
  useEffect(() => {
    // The focus can be anywhere while the pointer opened it. Only the card closes, and not the dialog around it.
    function key(e: globalThis.KeyboardEvent) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } }
    document.addEventListener('keydown', key, true);
    return () => document.removeEventListener('keydown', key, true);
  }, []);
  const line = (name: string, text: string, key: number) => <span key={key} data-slot="in-timer-line" className={LINE}><span data-slot="in-timer-name" className="min-w-0 truncate" title={name}>{name}</span><span data-slot="in-timer-sum" className="shrink-0">{text}</span></span>;
  // Hidden, so it is no part of the name of the link it can stand in. It is read as the description of what has the focus.
  return <span ref={ref} id={id} aria-hidden {...TOP} data-slot="in-timer-card" className={cx(MENU.box, OVER, CARD)}>
    {sums.lines.map((l, i) => line(l.name, l.text, i))}
    {sums.together && <span data-slot="in-timer-together" className={cx(LINE, 'text-in-ink-soft')}><span data-slot="in-timer-name">At the same time</span><span data-slot="in-timer-sum">{sums.together}</span></span>}
    <span data-slot="in-timer-total" className={cx(LINE, 'font-semibold', sums.lines.length > 0 && 'mt-in-1 border-t border-in-line pt-in-1')}><span data-slot="in-timer-name">Worked</span><span data-slot="in-timer-sum">{sums.total}</span></span>
  </span>;
}

/** How long agents worked on something, and how it stands. It counts on only while one works. A small card shows what the time is made of. */
export function Timer({ state, worked, partly, at, parts, together, whole, label, onPress, className }: TimerProps) {
  const me = useRef<HTMLSpanElement>(null), id = useId(), [, draw] = useReducer((n: number) => n + 1, 0);
  const [open, set] = useState(false), [host, setHost] = useState<HTMLElement | null | undefined>(undefined);
  const wait = useRef<ReturnType<typeof setTimeout> | undefined>(undefined), pressed = useRef(false);
  // They use only what stays the same, so an older one does the same as the last.
  const close = useRef(() => { clearTimeout(wait.current); pressed.current = false; if (shut === close) shut = null; set(false); }).current;
  function show() { clearTimeout(wait.current); if (shut !== close) shut?.(); shut = close; set(true); }

  const from = momentOf(at), runs = state === 'works' && from !== null;
  useEffect(() => { if (runs) return count(draw); }, [runs]);
  useEffect(() => close, []);
  useEffect(() => {
    const el = me.current!, link = el.parentElement!.closest<HTMLElement>(HOST);
    setHost(link);
    if (!link) return;
    // The link has the focus, not the timer. So it opens the card of the first timer in it.
    function focus() { if (link!.matches(':focus-visible') && link!.querySelector('[data-slot=in-timer]') === el) show(); }
    link.addEventListener('focus', focus); link.addEventListener('blur', close);
    return () => { link.removeEventListener('focus', focus); link.removeEventListener('blur', close); };
  }, []);
  useEffect(() => {
    if (!open || !host || host.hasAttribute('aria-describedby')) return;
    host.setAttribute('aria-describedby', id);
    return () => host.removeAttribute('aria-describedby');
  }, [open, host]);

  // In a list to choose from, the whole row is one choice, also on its timer.
  const chooses = !!host?.matches('[role=option]');
  // Both are cut to whole seconds, so that each beat is one more and none is left out.
  const more = runs ? Math.max(0, Math.floor(Date.now() / 1000) - Math.floor(from / 1000)) : 0;
  const took = worked === null ? null : Math.max(0, Math.floor(worked)) + more, full = took === null ? '?' : duration(took * 1000), text = took === null ? '?' : whole ? full : brief(took);
  // A stop for the keyboard only where the card says more than the timer itself, and never inside a link or a button.
  const stop = host === null && !!(onPress || parts?.length || partly || text !== full);
  const { look, words } = STATE[state], time = took === null ? 'time not known' : `${partly ? 'at least ' : ''}${inFull(took)} worked`;

  function press(e: MouseEvent | KeyboardEvent) {
    const card = (e.target as Element).closest('[data-slot=in-timer-card]');
    if (!card && chooses) { close(); return; }
    // Elsewhere a press on the timer is not one on the link or the row around it.
    e.preventDefault(); e.stopPropagation();
    if (card) return;
    if (onPress) { close(); onPress(); }
    // The pointer opens the card before its first press, which then keeps it open. The focus opens it too, but a key, or a press that a screen reader sends, has to do something at once. Those have no detail.
    else if (open && (pressed.current || !e.detail)) close();
    else { show(); pressed.current = true; }
  }
  function key(e: KeyboardEvent) { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ') && !e.repeat) press(e); }
  // A finger that lifts leaves too, and it opens by its press.
  function enter(e: PointerEvent) { if (e.pointerType === 'touch') return; clearTimeout(wait.current); if (!open) wait.current = setTimeout(show, OPENS); }
  function leave(e: PointerEvent) { if (e.pointerType === 'touch') return; clearTimeout(wait.current); if (open) wait.current = setTimeout(close, CLOSES); }

  return <span ref={me} data-slot="in-timer" data-state={state} role={stop ? 'button' : 'img'} tabIndex={stop ? 0 : undefined} aria-label={[label, time, words].filter(Boolean).join(', ')} aria-expanded={stop && !onPress ? open : undefined} aria-describedby={open && stop ? id : undefined}
    onClick={press} onKeyDown={key} onPointerEnter={enter} onPointerLeave={leave} onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) show(); }} onBlur={close}
    className={cx('in-timer', WORKING.box, HIT, whole ? WHOLE : BRIEF, onPress || chooses ? 'cursor-pointer' : 'cursor-default', look, className)}>
    <span aria-hidden data-slot="in-timer-time">{text}</span>
    {open && <Card id={id} button={me} close={close} sums={sumsOf({ worked, partly, parts, together }, more)} />}
  </span>;
}
