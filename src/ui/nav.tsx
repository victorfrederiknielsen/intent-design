import { cx } from '../lib/cx';

/** The classes of a row in a menu, for the menu of the app and for Contents. Each element needs its own data-slot too. */
export const NAV = {
  title: 'in-nav-title px-in-4 pb-in-1 text-in-tiny font-medium text-in-ink-faint',
  // own measure w-[var(--mark)]: an icon and the time of what works take the same room, so the names behind them stand in one line.
  icon: 'w-[var(--mark)]',
  label: 'in-nav-label min-w-0 flex-1 truncate',
  /** What it needs from you, in a word or two. */
  asks: 'in-nav-asks max-w-1/2 shrink-0 text-right font-medium wrap-anywhere text-in-asks-ink',
};
const ITEM = 'in-nav-item flex h-in-control-sm w-full items-center text-in-small transition-[background-color] duration-in-fast ease-[ease]';

/** The row itself. Where you are keeps its ground under the pointer. What waits for you takes the colour itself: its ground, its icon and its ring. */
export function navLook({ current, asks, folded }: { current?: boolean; asks?: boolean; folded?: boolean }): string {
  return cx(ITEM, folded ? 'justify-center' : 'gap-in-2 px-in-4', current && 'font-medium', asks
    ? ['is-asking text-in-ink part-focus-visible:outline-in-asks-ink', current ? 'bg-in-asks-fill' : 'bg-in-asks-ground part-hover:bg-in-asks-over']
    : current ? 'bg-in-fill text-in-ink' : 'text-in-ink-soft part-hover:bg-in-hover part-hover:text-in-ink');
}
