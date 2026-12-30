import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type RefObject } from 'react';
import { GAP, usePlaced } from './placed';

// Long enough to pass over a list without anything opening, and to reach the card over the gap.
const OPENS = 300, CLOSES = 150;
// Only one card is open at a time.
let shut: { close: () => void; kind?: string; /** The keyboard opened it, while the pointer was here. */ held?: string } | null = null;

// Where the pointer was last. When the page moves under a pointer at rest, a browser says that it came to something else, at the same place.
let last = '', moved = false;
const spotOf = (e: { screenX: number; screenY: number }) => `${e.screenX} ${e.screenY}`;
function seen(e: globalThis.PointerEvent) { const now = spotOf(e); moved = now !== last; last = now; }
/** Follows the pointer from now on. More than once is the same as once. */
export const followPointer = () => document.addEventListener('pointermove', seen, true);
/** Whether the pointer itself moved, and not the page under it. For use while a pointermove is handled. */
export const pointerMoved = () => moved;

/** When a small card with a few more words is open: under the pointer, and as long as whoever uses this says so for the focus or a press.
    From one of a kind to the next, as from row to row, it does not wait again. */
export function useCard(closed?: () => void, kind?: string) {
  const [open, set] = useState(false), wait = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // It uses only what stays the same, so an older one does the same as the last.
  const close = useRef(() => { clearTimeout(wait.current); closed?.(); if (shut?.close === close) shut = null; set(false); }).current;
  function begin(held?: string) { clearTimeout(wait.current); if (shut?.close !== close) shut?.close(); shut = { close, kind, held }; set(true); }
  const show = () => begin();
  /** For the keyboard: a pointer that stays where it is does not take its place. */
  const hold = () => begin(last);
  useEffect(() => close, []);
  // Not from the state, as the pointer can leave before that is drawn.
  const mine = () => shut?.close === close;
  // A finger that lifts leaves too, and it opens by its press.
  function enter(e: PointerEvent) { if (e.pointerType === 'touch') return; clearTimeout(wait.current); if (mine()) return; if (kind && shut?.kind === kind) show(); else wait.current = setTimeout(() => { if (shut?.held !== last) show(); }, OPENS); }
  function leave(e: PointerEvent) { if (e.pointerType === 'touch') return; clearTimeout(wait.current); if (mine() && (shut!.held === undefined || last && spotOf(e) !== last)) wait.current = setTimeout(close, CLOSES); }
  return { open, show, hold, close, enter, leave };
}

/** Puts the card under what it is about. Escape closes it. */
export function useCardPlaced(card: RefObject<HTMLElement | null>, button: RefObject<HTMLElement | null>, close: () => void) {
  usePlaced(card, { button, close, still: true, grows: true }, () => {});
  useEffect(() => {
    // The focus can be anywhere while the pointer opened it. Only the card closes, and not the dialog around it.
    function key(e: KeyboardEvent) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } }
    document.addEventListener('keydown', key, true);
    return () => document.removeEventListener('keydown', key, true);
  }, []);
}

/** How high the card can be under or over the row, where there is more room, and how many lines, from `full` down to `least`, go in that. So it never lies over what it is about. `what` is what the lines are of. */
export function useRoom(card: RefObject<HTMLElement | null>, at: RefObject<HTMLElement | null>, full: number, least: number, what: unknown) {
  const [fit, set] = useState<{ room?: number; lines: number; of?: unknown }>({ lines: full });
  // What it goes to, apart from the state: always a whole one, and never a step from the one before. React plays the steps of a state again while a later one waits, and each would then be a new state on every draw, without end.
  const next = useRef(fit);
  function measure() {
    const b = at.current!.getBoundingClientRect(), most = Math.max(window.innerHeight - b.bottom, b.top) - 2 * GAP, room = Math.max(0, Math.floor(most / (card.current!.currentCSSZoom || 1)));
    if (next.current.room !== room) set(next.current = { ...next.current, room, lines: full });
  }
  // Drawn again with a line less until it fits, before anyone sees it. What is still too high then scrolls. Other lines begin again.
  useLayoutEffect(() => {
    const el = card.current!; measure();
    if (next.current.of !== what) next.current = { ...next.current, of: what, lines: full };
    // Only what is drawn now can say that it is too high.
    else if (next.current === fit && fit.lines > least && el.scrollHeight > el.clientHeight) next.current = { ...fit, lines: fit.lines - 1 };
    if (next.current !== fit) set(next.current);
  });
  useEffect(() => {
    window.addEventListener('resize', measure); window.addEventListener('scroll', measure, true);
    return () => { window.removeEventListener('resize', measure); window.removeEventListener('scroll', measure, true); };
  }, []);
  return fit;
}
