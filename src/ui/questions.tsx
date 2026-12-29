import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { cx } from '../lib/cx';

export type QuestionsProps = { /** What the list is, for a screen reader. */ label?: string; /** An Ask for each question. */ children?: ReactNode; className?: string };

// The box has the limit and not the list in it, so that whatever stands above the list counts too.
// own measure max-h-[40cqh]: the conversation keeps the larger part. The box above the words you write has no height of its own, so a percentage would do nothing. This is a share of the window, or of the nearest box around it with `container-type: size`.
const BOX = 'in-questions relative flex max-h-[40cqh] flex-col';
// relative: words that are only read out stay in the list. Else those that are scrolled away make the column around it longer.
// What gets the focus stops above the fade. The ring of the list itself is drawn inside it, as the edge of a column would cut it off.
const LIST = 'peer/list relative min-h-0 overflow-y-auto scroll-pb-in-8 part-focus-visible:-outline-offset-2';
// The fade leaves the ring of the list free.
const MORE = 'pointer-events-none absolute inset-x-0 bottom-0 h-in-8 bg-linear-to-t from-in-asks-wash to-transparent peer-part-focus-visible/list:inset-x-in-0.5 peer-part-focus-visible/list:bottom-in-0.5 forced-colors:hidden';

/** Every question that is open, in limited room. What does not fit scrolls, and fades at the bottom while there is more. */
export function Questions({ label = 'Questions for you', children, className }: QuestionsProps) {
  const list = useRef<HTMLDivElement>(null), all = useRef<HTMLDivElement>(null), [scrolls, setScrolls] = useState(false), [more, setMore] = useState(false);
  function look() { const l = list.current; if (!l) return; setScrolls(l.scrollHeight > l.clientHeight + 1); setMore(l.scrollHeight - l.scrollTop - l.clientHeight > 1); }
  useLayoutEffect(() => {
    look();
    const sizes = new ResizeObserver(look); for (const e of [list.current!, all.current!]) sizes.observe(e);
    return () => sizes.disconnect();
  }, []);
  return <div data-slot="in-questions" className={cx(BOX, className)}>
    <div ref={list} role="region" aria-label={label} tabIndex={scrolls ? 0 : undefined} onScroll={look} data-slot="in-questions-list" className={LIST}>
      <div ref={all} data-slot="in-questions-all" className="[&>:where([data-slot=in-ask]:last-child)]:border-b-0">{children}</div>
    </div>
    {more && <div aria-hidden data-slot="in-questions-more" className={MORE} />}
  </div>;
}
