import { useLayoutEffect, type RefObject } from 'react';

/** Under its button, or over it when there is no room. `beside` stands to the right of it and grows upwards, for a button at the bottom of a sidebar; without room there it is `start`. */
export type Align = 'start' | 'end' | 'beside';

export type Placed = { button: HTMLElement; align?: Align; close: () => void; /** It never takes the focus, so it gives none back. */ still?: boolean; /** What is in it changes while it is open, so it is placed again when it gets another size. */ grows?: boolean };

/** Puts it in the top layer. The types of React 18 do not know this one yet. */
export const TOP: object = { popover: 'manual' };

/** How far it stays from its button and from the edges of the window. */
export const GAP = 4;

/** Lies beside its button in the top layer, so nothing on the page can cut it off. A press beside it closes it. A button that is drawn together with it is given as its ref. Without a button it lies in the middle of the window. */
export function usePlaced(ref: RefObject<HTMLElement | null>, { button: of, align, close, still, grows }: Omit<Placed, 'button'> & { button: HTMLElement | RefObject<HTMLElement | null> | null }, begin: () => void) {
  // When all of it is shown again at once, the ref of a button around it is not filled yet, and the one from before still holds.
  const now = () => of && 'current' in of ? of.current : of, before = now();
  useLayoutEffect(() => {
    const el = ref.current!, button = now() ?? before, gap = GAP;
    function place() {
      // In a CSS zoom its own sizes and places are in zoomed pixels, and what is measured of the button is in those of the window. We count in those of the window.
      const zoom = el.currentCSSZoom || 1, px = (n: number) => `${n / zoom}px`;
      const w = el.offsetWidth * zoom, ht = el.offsetHeight * zoom, most = document.documentElement.clientWidth - w - gap;
      if (!button) { Object.assign(el.style, { left: px(Math.max(gap, (most + gap) / 2)), top: px(Math.max(gap, (window.innerHeight - ht) / 2)), bottom: 'auto' }); return; }
      const b = button.getBoundingClientRect();
      if (align === 'beside' && most >= b.right) {
        Object.assign(el.style, { left: px(Math.min(b.right + 2 * gap, most)), top: 'auto', bottom: px(Math.max(gap, Math.min(window.innerHeight - b.bottom + 2 * gap, window.innerHeight - ht - gap))) });
        return;
      }
      el.style.bottom = 'auto';
      const left = align === 'end' ? b.right - w : b.left, under = b.bottom + gap, over = b.top - gap - ht;
      el.style.left = px(Math.max(gap, Math.min(left, most)));
      el.style.top = px(under + ht > window.innerHeight - gap && over >= gap ? over : Math.max(gap, Math.min(under, window.innerHeight - ht - gap)));
    }
    function outside(e: Event) {
      if (el.contains(e.target as Node) || button?.contains(e.target as Node)) return;
      close();
      if (still) return;
      // What you pressed gets the focus. If it takes none, the trigger has it back.
      setTimeout(() => { if (!document.activeElement || document.activeElement === document.body) button?.focus(); }, 0);
    }
    // An app in strict mode comes here twice.
    if (el.showPopover && !el.matches(':popover-open')) el.showPopover();
    place(); begin();
    const sizes = grows ? new ResizeObserver(place) : null; sizes?.observe(el);
    document.addEventListener('pointerdown', outside, true); window.addEventListener('resize', place); window.addEventListener('scroll', place, true);
    return () => { sizes?.disconnect(); document.removeEventListener('pointerdown', outside, true); window.removeEventListener('resize', place); window.removeEventListener('scroll', place, true); };
  }, []);
}
