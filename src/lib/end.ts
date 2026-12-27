import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';

/** Keeps a column at its end while more comes. at: a new one starts it again. whole: it is the page that scrolls. */
export function useEnd(box: RefObject<HTMLElement | null>, at: unknown, on: boolean, whole: boolean): void {
  const end = useRef(true), was = useRef(0), scroller = () => whole ? document.documentElement : box.current;
  useLayoutEffect(() => { if (box.current) { if (!whole) box.current.scrollTop = 0; end.current = true; } }, [at]);
  function near() { const s = scroller(); return !!s && s.scrollHeight - s.scrollTop - s.clientHeight < 40; }
  function stick() { const s = on && end.current && scroller(); if (s) { s.scrollTop = s.scrollHeight; was.current = s.scrollTop; } }
  useEffect(() => {
    if (!on || !box.current) return;
    const el = whole ? window : box.current, foot = box.current.querySelector<HTMLElement>(':scope > .in-work-foot');
    let tall = foot?.offsetHeight;
    was.current = 0;
    // Only the person going back counts as leaving the end. The browser goes back too, when the foot changes its height.
    function scrolled() { const s = scroller(); if (!s) return; if (near()) end.current = true; else if (s.scrollTop < was.current && (!foot || foot.offsetHeight === tall)) end.current = false; was.current = s.scrollTop; }
    // The foot and the window change without anything new in the flow. When all of it fits again you are at the end, and nothing scrolls to say so. What you open in the flow itself stays where it is.
    const sizes = new ResizeObserver(() => { tall = foot?.offsetHeight; if (near()) end.current = true; stick(); });
    sizes.observe(box.current); if (foot) sizes.observe(foot);
    el.addEventListener('scroll', scrolled, { passive: true });
    return () => { el.removeEventListener('scroll', scrolled); sizes.disconnect(); };
  }, [on, whole, at]);
  useLayoutEffect(stick);
}
