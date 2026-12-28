import { cx } from '../lib/cx';

/** The classes of a row in a menu, for the menu of the app and for Contents. Each element needs its own data-slot too. */
export const NAV = {
  title: 'in-nav-title px-in-4 pb-in-1 text-in-tiny font-medium text-in-ink-faint',
  // own measure w-[var(--mark)]: an icon and the time of what works take the same room, so the names behind them stand in one line.
  icon: 'w-[var(--mark)]',
  label: 'in-nav-label min-w-0 flex-1 truncate',
  /** The same for a row that wraps. */
  wraps: 'in-nav-label min-w-0 flex-1 wrap-anywhere',
  /** What it needs from you, in a word or two. */
  asks: 'in-nav-asks max-w-1/2 shrink-0 text-right font-medium wrap-anywhere text-in-asks-ink',
};
// The focus ring is drawn inside it, as a row goes from side to side and the menu would cut it off.
const ITEM = 'in-nav-item flex w-full text-in-small transition-[background-color] duration-in-fast ease-[ease] part-focus-visible:-outline-offset-2';

// One line, or as many as the name needs. Then the icon stays at the first.
const LINE = 'h-in-control-sm items-center', WRAPS = 'min-h-in-control-sm items-start py-in-2';

/** The row itself. With `wraps` its name goes on in the next line. Where you are keeps its ground under the pointer. What waits for you takes the colour itself: its ground, its icon and its ring. */
export function navLook({ current, asks, folded, wraps }: { current?: boolean; asks?: boolean; folded?: boolean; wraps?: boolean }): string {
  return cx(ITEM, wraps ? WRAPS : LINE, folded ? 'justify-center' : 'gap-in-2 px-in-4', current && 'font-medium', asks
    ? ['is-asking text-in-ink part-focus-visible:outline-in-asks-ink', current ? 'bg-in-asks-fill' : 'bg-in-asks-ground part-hover:bg-in-asks-over']
    : current ? 'bg-in-fill text-in-ink' : ['part-hover:bg-in-hover', wraps ? 'text-in-ink' : 'text-in-ink-soft part-hover:text-in-ink']);
}
