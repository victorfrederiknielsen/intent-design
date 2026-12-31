import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import { cx } from '../lib/cx';
import { IconButton } from './button';
import { BAR } from './section-bar';

export type PickBarProps = {
  /** How many are chosen. With 0 it shows `rest`. */
  count: number;
  /** Chooses none. */
  onClear: () => void;
  /** What the bar is for, read out, such as Artifacts. */
  label: string;
  /** What stands here while nothing is chosen, such as the filters of the list. It keeps what is typed in it. */
  rest?: ReactNode;
  className?: string;
  /** What you can do with those that are chosen, such as Buttons of size xs. */
  children?: ReactNode;
};

/** Lies over the bar, which keeps the height of what it holds at rest. So the rows under it never move. */
function Chosen({ bar, count, onClear, children }: Pick<PickBarProps, 'count' | 'onClear' | 'children'> & { bar: RefObject<HTMLDivElement | null> }) {
  const at = useRef<HTMLDivElement>(null);
  // It goes when nothing is chosen any more. A focus in it would be lost with it, so the bar takes that: Tab then goes to what comes back.
  useLayoutEffect(() => { const me = at.current!, over = bar.current!; return () => { if (me.contains(document.activeElement)) over.focus({ preventScroll: true }); }; }, [bar]);
  return <div ref={at} data-slot="in-pick-chosen" className={cx(BAR, 'in-pick-chosen is-one absolute inset-0')}>
    <strong aria-hidden data-slot="in-pick-count" className="shrink-0 font-semibold whitespace-nowrap tabular-nums">{count} chosen</strong>
    {/* What does not fit can be scrolled to, as a second line would move the rows. The room around it is for a focus ring. */}
    <div data-slot="in-pick-does" className="flex min-w-0 flex-1 items-center gap-in-2 overflow-x-auto p-in-1 [&>*]:shrink-0 [&>:first-child]:ml-auto">{children}</div>
    <IconButton icon="x" label="Choose none" onClick={onClear} />
  </div>;
}

/** The bar above PickRows: the filters, and in their place what you can do as soon as a row is chosen. */
export function PickBar({ count, onClear, label, rest, className, children }: PickBarProps) {
  const bar = useRef<HTMLDivElement>(null), some = count > 0;
  return <div ref={bar} role="group" aria-label={label} tabIndex={-1} data-slot="in-pick-bar" className={cx('in-pick-bar relative part-focus-visible:-outline-offset-2', className)}>
    <span role="status" data-slot="in-heard" className="in-heard sr-only">{some ? `${count} chosen` : ''}</span>
    {/* Out of sight it cannot have the focus, and it still says how high the bar is. */}
    <div data-slot="in-pick-rest" className={cx(BAR, some && 'invisible')}>{rest}</div>
    {some && <Chosen bar={bar} count={count} onClear={onClear}>{children}</Chosen>}
  </div>;
}
