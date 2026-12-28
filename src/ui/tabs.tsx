import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Badge } from './badge';

export type TabsItem<V extends string = string> = {
  value: V;
  label: string;
  /** A number behind the label, and the same in words for a screen reader, such as “1 different”. Nothing is drawn without it, or for 0. */
  count?: { value: number; label: string } | null;
  /** What the tab shows. All panels are drawn, and those that are not chosen are hidden, so each keeps what you did in it. */
  panel: ReactNode;
};

export type TabsProps<V extends string> = {
  /** What the tabs are of, for a screen reader. */
  label: string;
  tabs: readonly TabsItem<V>[];
  value?: V;
  defaultValue?: V;
  onChange?: (value: V) => void;
  className?: string;
};

/** The classes of the row of Tabs, for elements that cannot be one, such as links to the pages of one thing. Each needs its own data-slot too: in-tabs-row for the row, and in-tab for one in it. */
export const TABS = {
  /** It scrolls sideways when there is no room, without a bar, as that would lie over the words. */
  // own measure min-h-[var(--bar-height)]: as high as a SectionBar.
  box: 'relative flex min-h-[var(--bar-height)] overflow-x-auto overscroll-x-contain border-b border-in-line [scrollbar-width:none]',
  /** One of them, with `on` or `off` beside it. Its focus ring is drawn inside it, as the row scrolls and would cut it off. */
  // own measure part-first:pl-[var(--gutter,var(--space-6))]: the first word stands under the title of a bar above it, whose sides are the same.
  item: 'relative flex shrink-0 items-center gap-in-2 whitespace-nowrap border-r border-in-line px-in-4 py-in-2 text-in-small part-first:pl-[var(--gutter,var(--space-6))] max-md:part-first:pl-in-4 part-focus-visible:-outline-offset-2',
  /** The one that is chosen. Forced colours take its ground away, so it has a line there. */
  on: 'bg-in-fill font-semibold text-in-ink forced-colors:underline forced-colors:decoration-2 forced-colors:underline-offset-4',
  /** One that you can press. */
  off: 'text-in-ink-soft part-hover:bg-in-hover',
};

// It is always as wide as when it is chosen, so the others keep their place.
const LABEL = 'grid after:invisible after:h-0 after:overflow-hidden after:font-semibold after:content-[attr(data-label)]';

/** One group at a time, with its name and those of the others in a row above it. */
export function Tabs<V extends string>({ label, tabs, value, defaultValue, onChange, className }: TabsProps<V>) {
  const id = useId(), row = useRef<HTMLDivElement>(null), [own, setOwn] = useState(defaultValue), wanted = value === undefined ? own : value;
  // One is always chosen, also when the one that was is gone. Otherwise no key would reach the row.
  const at = Math.max(0, tabs.findIndex((t) => t.value === wanted)), now = tabs[at]?.value, all = JSON.stringify(tabs.map((t) => t.value));

  // The chosen tab is in view, in the middle where it can, so you see that there is more on both sides. Only the row moves, never the page.
  // It is put there again when the row or a tab gets another size, as from a number that comes or a font that loads late, and not when you scroll.
  useLayoutEffect(() => {
    const box = row.current, tab = box?.querySelector<HTMLElement>('[aria-selected=true]');
    if (!box || !tab) return;
    if (box.contains(document.activeElement)) tab.focus({ preventScroll: true });
    const show = () => { box.scrollLeft = tab.offsetLeft - (box.clientWidth - tab.offsetWidth) / 2; };
    show();
    const sizes = new ResizeObserver(show); for (const e of [box, ...box.children]) sizes.observe(e, { box: 'border-box' });
    return () => sizes.disconnect();
  }, [now, at, all]);

  function choose(v: V) { if (v !== now) { setOwn(v); onChange?.(v); } }
  function press(e: KeyboardEvent) {
    // With another key held it is one of the browser, such as the way back.
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const n = tabs.length, to = { ArrowRight: (at + 1) % n, ArrowLeft: (at + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault(); choose(tabs[to]!.value);
  }

  return <div data-slot="in-tabs" className={className}>
    <div ref={row} role="tablist" aria-label={label} data-slot="in-tabs-row" className={TABS.box} onKeyDown={press}>
      {tabs.map((t, i) => <button key={t.value} type="button" role="tab" id={`${id}tab${i}`} aria-controls={`${id}panel${i}`} aria-selected={i === at} tabIndex={i === at ? 0 : -1} data-slot="in-tab" className={cx(TABS.item, i === at ? TABS.on : TABS.off)} onClick={() => choose(t.value)}>
        <span data-slot="in-tab-label" data-label={t.label} className={LABEL}>{t.label}</span>
        {t.count?.value ? <>{' '}<Badge className={cx('tabular-nums', i === at && 'border-in-line bg-in-ground')}><span aria-hidden data-slot="in-tab-count">{t.count.value}</span><span data-slot="in-heard" className="in-heard sr-only">{t.count.label}</span></Badge></> : null}
      </button>)}
    </div>
    {/* The class as well, as an installed copy puts back what the attribute says of `display`. */}
    {tabs.map((t, i) => <div key={t.value} role="tabpanel" id={`${id}panel${i}`} aria-labelledby={`${id}tab${i}`} hidden={i !== at} data-slot="in-tab-panel" className={i === at ? undefined : 'hidden'}>{t.panel}</div>)}
  </div>;
}
