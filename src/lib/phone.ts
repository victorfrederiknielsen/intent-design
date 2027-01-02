import { useLayoutEffect, useSyncExternalStore, type RefObject } from 'react';

// Each once, as what hears a change may not differ from one drawing to the next.
const media = (query: string) => ({ hear: (f: () => void) => { const m = matchMedia(query); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, is: () => matchMedia(query).matches });
const PHONE = media('(max-width: 767px)'), TOUCH = media('(pointer: coarse)'), no = () => false;

/** A server does not know, so there it is no phone. */
export const usePhone = (): boolean => useSyncExternalStore(PHONE.hear, PHONE.is, no);

/** You use it with a finger, so a field that gets the focus brings up a keyboard over the page. */
export const useTouch = (): boolean => useSyncExternalStore(TOUCH.hear, TOUCH.is, no);

/** Keeps a dialog at the bottom of what you see: of the window, or right above the on-screen keyboard. `ref` is what is in it, and gets the height that there is room for. */
export function useLow(ref: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const el = ref.current!, box = el.closest('dialog')!, view = window.visualViewport;
    let seen: { wide: number; top: number; high: number; page: number; left: string; right: string; width: string } | undefined;
    function place() {
      const near = !!view && view.scale > 1.01, wide = view ? view.width * view.scale : window.innerWidth;
      // Who zooms in with two fingers wants to see it larger, not in another place. So then it stays in what you saw before, and on a page that was zoomed in already, in what you saw when it opened. Only a phone that is turned changes how wide the window is, apart from the zoom: then it gets its place anew. The bars of the browser and a keyboard change the height alone. A few pixels are the rounding of the zoom.
      if (!seen || !near || Math.abs(wide - seen.wide) > 20) seen = { wide, top: view ? view.offsetTop : 0, high: view ? view.height : window.innerHeight, page: document.documentElement.clientHeight, ...(near ? { left: `${view.offsetLeft}px`, right: `${document.documentElement.clientWidth - view.offsetLeft - view.width}px`, width: `${view.width}px` } : { left: '', right: '', width: '' }) };
      const { wide: _, top, high, page, ...sides } = seen;
      Object.assign(box.style, sides);
      // Some of the page stays in sight above it, to press when you are done. Above a keyboard there is no room for that.
      el.style.maxHeight = `${Math.min(high - 8, page * .8)}px`;
      // From the top, as browsers do not agree on where the bottom is while a keyboard is there.
      box.style.top = `${top + high - box.offsetHeight}px`;
    }
    place();
    const sizes = new ResizeObserver(place); sizes.observe(box);
    for (const on of ['resize', 'scroll']) view?.addEventListener(on, place);
    window.addEventListener('resize', place);
    return () => { sizes.disconnect(); for (const on of ['resize', 'scroll']) view?.removeEventListener(on, place); window.removeEventListener('resize', place); };
  }, []);
}
