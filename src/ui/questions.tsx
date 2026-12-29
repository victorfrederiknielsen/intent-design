import { useEffect, useId, useLayoutEffect, useRef, useState, type MouseEvent as Press, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { TextButton } from './button';

export type QuestionsProps = {
  /** What the list is, for a screen reader. */
  label?: string;
  /** How many there are, in words, such as “2 decisions, 1 question”. It stands in a line above them, and in the row that is left when they are hidden. */
  count?: string;
  /** Only the row with the count is left. The app keeps this. It does nothing without `count` and `onHide`, as there would be no way back. */
  hidden?: boolean;
  /** Hide was pressed, or Show: whether they are to be hidden now. Without it there is no Hide. */
  onHide?: (hidden: boolean) => void;
  /** An Ask for each question. They stay drawn while they are hidden, so each keeps what you wrote in it. */
  children?: ReactNode;
  className?: string;
};

// The box has the limit and not the list in it, so that whatever stands above the list counts too.
// own measure max-h-[40cqh]: the conversation keeps the larger part. The box above the words you write has no height of its own, so a percentage would do nothing. This is a share of the window, or of the nearest box around it with `container-type: size`.
const BOX = 'in-questions relative flex max-h-[40cqh] flex-col';
// relative: words that are only read out stay in the list. Else those that are scrolled away make the column around it longer.
// What gets the focus stops above the fade. The ring of the list itself is drawn inside it, as the edge of a column would cut it off.
const LIST = 'peer/list relative min-h-0 overflow-y-auto scroll-pb-in-8 part-focus-visible:-outline-offset-2';
// The fade leaves the ring of the list free.
const MORE = 'pointer-events-none absolute inset-x-0 bottom-0 h-in-8 bg-linear-to-t from-in-asks-wash to-transparent peer-part-focus-visible/list:inset-x-in-0.5 peer-part-focus-visible/list:bottom-in-0.5 forced-colors:hidden';
// own measure px-[var(--gutter,var(--space-6))]: the sides of an Ask, so the count stands above the words of the questions.
const LINE = 'min-h-in-control items-center justify-between gap-in-4 px-[var(--gutter,var(--space-6))] text-in-small max-md:px-in-4';
const TOP = 'shrink-0 border-b border-in-asks-line bg-in-asks-wash';
const COUNT = 'min-w-0 font-medium text-in-asks-ink wrap-anywhere';
// As high as the line, so a finger finds it. Its words end where the line does.
const HIDE = '-mr-in-2 min-h-in-control shrink-0 px-in-2 part-focus-visible:-outline-offset-2';
// One row that waits for you, with more of the colour than the questions have, as it is so much smaller.
const ROW = 'group/show w-full bg-in-asks-ground text-left transition-[background-color] duration-in-fast ease-[ease] part-hover:bg-in-asks-over part-focus-visible:-outline-offset-2';
const SHOW = 'shrink-0 text-in-ink-soft underline underline-offset-3 group-part-hover/show:text-in-ink group-part-hover/show:decoration-2';
// How soon after Show or Hide, in ms, and how near to it, in px, a press is still the second one of a double click or tap.
const AGAIN = 500, NEAR = 40;

/** Every question that is open, in limited room. What does not fit scrolls, and fades at the bottom while there is more. With a count and onHide you can put them away behind one row. */
export function Questions({ label = 'Questions for you', count, hidden, onHide, children, className }: QuestionsProps) {
  const id = useId(), away = !!(hidden && count && onHide), box = useRef<HTMLDivElement>(null), pressed = useRef(false), was = useRef(away);
  const list = useRef<HTMLDivElement>(null), all = useRef<HTMLDivElement>(null), [scrolls, setScrolls] = useState(false), [more, setMore] = useState(false);
  function look() { const l = list.current; if (!l) return; setScrolls(l.scrollHeight > l.clientHeight + 1); setMore(l.scrollHeight - l.scrollTop - l.clientHeight > 1); }
  // The button that takes the place of the pressed one gets the focus, also in Safari, where a click gives a button none. Someone who writes elsewhere by then keeps it there.
  useLayoutEffect(() => {
    if (was.current === away) return;
    const at = document.activeElement, mine = box.current!.contains(at) || (pressed.current && (!at || at === document.body));
    was.current = away; pressed.current = false;
    if (mine) box.current!.querySelector<HTMLElement>(away ? '[data-slot=in-questions-row]' : '[data-slot=in-questions-top] button')?.focus();
  }, [away]);
  useLayoutEffect(() => {
    look();
    const sizes = new ResizeObserver(look); for (const e of [list.current!, all.current!]) sizes.observe(e);
    return () => sizes.disconnect();
  }, []);
  // Show and Hide move what is around them, so the second click of a double one would press what comes to that place, such as an answer, or a link outside the part. That press does nothing, and takes no focus.
  // The time and the place say so and not `detail`, which a tap does not count everywhere. The time is that of the press itself, however long drawing took. A key has no `detail` and always counts.
  const last = useRef<{ at: number; x: number; y: number } | null>(null);
  useEffect(() => {
    let again = false;
    function down(e: PointerEvent) { const l = last.current; again = !!l && e.timeStamp - l.at < AGAIN && Math.hypot(e.clientX - l.x, e.clientY - l.y) < NEAR; if (again) e.stopPropagation(); }
    function drop(e: MouseEvent) { if (again && e.detail) { e.preventDefault(); e.stopPropagation(); } }
    document.addEventListener('pointerdown', down, true); document.addEventListener('mousedown', drop, true); document.addEventListener('click', drop, true);
    return () => { document.removeEventListener('pointerdown', down, true); document.removeEventListener('mousedown', drop, true); document.removeEventListener('click', drop, true); };
  }, []);
  function put(v: boolean, e: Press) { last.current = e.detail ? { at: e.timeStamp, x: e.clientX, y: e.clientY } : null; pressed.current = true; onHide?.(v); }
  // The class as well as `hidden`, as an installed copy puts back what the attribute says of `display`.
  return <div ref={box} data-slot="in-questions" className={cx(BOX, className)}>
    {count && <div hidden={away} data-slot="in-questions-top" className={cx(LINE, TOP, away ? 'hidden' : 'flex')}><span data-slot="in-questions-count" className={COUNT}>{count}</span>{onHide && <TextButton className={HIDE} aria-label={`Hide ${count}`} aria-expanded aria-controls={`${id}list`} onClick={(e) => put(true, e)}>Hide</TextButton>}</div>}
    <div ref={list} id={count ? `${id}list` : undefined} hidden={away} role="region" aria-label={label} tabIndex={scrolls ? 0 : undefined} onScroll={look} data-slot="in-questions-list" className={cx(LIST, away && 'hidden')}>
      <div ref={all} data-slot="in-questions-all" className="[&>:where([data-slot=in-ask]:last-child)]:border-b-0">{children}</div>
    </div>
    {more && !away && <div aria-hidden data-slot="in-questions-more" className={MORE} />}
    {count && onHide && <button type="button" hidden={!away} aria-expanded={false} aria-controls={`${id}list`} data-slot="in-questions-row" className={cx(LINE, ROW, away ? 'flex' : 'hidden')} onClick={(e) => put(false, e)}><span data-slot="in-questions-count" className={COUNT}>{count}</span>{' '}<span data-slot="in-questions-show" className={SHOW}>Show</span></button>}
  </div>;
}
