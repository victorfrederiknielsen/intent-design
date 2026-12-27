import { useLayoutEffect, type RefObject } from 'react';

export type Placed = { button: HTMLElement; align?: 'start' | 'end'; close: () => void };

/** Puts it in the top layer. The types of React 18 do not know this one yet. */
export const TOP: object = { popover: 'manual' };

/** Lies beside its button in the top layer, so nothing on the page can cut it off. A press beside it closes it. */
export function usePlaced(ref: RefObject<HTMLElement | null>, { button, align, close }: Placed, begin: () => void) {
  useLayoutEffect(() => {
    const el = ref.current!, gap = 4;
    function place() {
      const b = button.getBoundingClientRect(), w = el.offsetWidth, ht = el.offsetHeight;
      const left = align === 'end' ? b.right - w : b.left, under = b.bottom + gap, over = b.top - gap - ht;
      el.style.left = `${Math.max(gap, Math.min(left, document.documentElement.clientWidth - w - gap))}px`;
      el.style.top = `${under + ht > window.innerHeight - gap && over >= gap ? over : Math.max(gap, Math.min(under, window.innerHeight - ht - gap))}px`;
    }
    function outside(e: Event) {
      if (el.contains(e.target as Node) || button.contains(e.target as Node)) return;
      close();
      // What you pressed gets the focus. If it takes none, the trigger has it back.
      setTimeout(() => { if (!document.activeElement || document.activeElement === document.body) button.focus(); }, 0);
    }
    // An app in strict mode comes here twice.
    if (el.showPopover && !el.matches(':popover-open')) el.showPopover();
    place(); begin();
    document.addEventListener('pointerdown', outside, true); window.addEventListener('resize', place); window.addEventListener('scroll', place, true);
    return () => { document.removeEventListener('pointerdown', outside, true); window.removeEventListener('resize', place); window.removeEventListener('scroll', place, true); };
  }, []);
}
