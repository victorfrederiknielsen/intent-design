import { useEffect, useRef, type PointerEvent } from 'react';
import { followPointer, pointerMoved, useCard } from './card';

// What the pointer is on: a row, or a timer in it. There is one pointer, so one for all rows.
let under: { row: () => void; what: 'row' | 'timer' } | null = null;

/** When the card of a pull request on its row is open: `row` goes on the row, `title` on what the focus opens it from, which is `link`, and the card stands under `at`. Where nothing can hover, as on a phone, it never is. */
export function useRowCard<E extends HTMLElement>(there: boolean) {
  const at = useRef<HTMLSpanElement>(null), link = useRef<E | null>(null), { open, hold, close, enter, leave } = useCard(undefined, 'pull request');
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
