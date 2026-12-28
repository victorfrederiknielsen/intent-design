import { useEffect, useRef, useState, type PointerEvent, type RefObject } from 'react';
import { usePlaced } from './placed';

// Long enough to pass over a list without anything opening, and to reach the card over the gap.
const OPENS = 300, CLOSES = 150;
// Only one card is open at a time.
let shut: (() => void) | null = null;

/** When a small card with a few more words is open: under the pointer, and as long as whoever uses this says so for the focus or a press. */
export function useCard(closed?: () => void) {
  const [open, set] = useState(false), wait = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // It uses only what stays the same, so an older one does the same as the last.
  const close = useRef(() => { clearTimeout(wait.current); closed?.(); if (shut === close) shut = null; set(false); }).current;
  function show() { clearTimeout(wait.current); if (shut !== close) shut?.(); shut = close; set(true); }
  useEffect(() => close, []);
  // A finger that lifts leaves too, and it opens by its press.
  function enter(e: PointerEvent) { if (e.pointerType === 'touch') return; clearTimeout(wait.current); if (!open) wait.current = setTimeout(show, OPENS); }
  function leave(e: PointerEvent) { if (e.pointerType === 'touch') return; clearTimeout(wait.current); if (open) wait.current = setTimeout(close, CLOSES); }
  return { open, show, close, enter, leave };
}

/** Puts the card under what it is about. Escape closes it. */
export function useCardPlaced(card: RefObject<HTMLElement | null>, button: RefObject<HTMLElement | null>, close: () => void) {
  usePlaced(card, { button: button.current!, close, still: true, grows: true }, () => {});
  useEffect(() => {
    // The focus can be anywhere while the pointer opened it. Only the card closes, and not the dialog around it.
    function key(e: KeyboardEvent) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } }
    document.addEventListener('keydown', key, true);
    return () => document.removeEventListener('keydown', key, true);
  }, []);
}
