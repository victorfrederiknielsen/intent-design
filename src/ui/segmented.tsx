import { useState } from 'react';
import { choice, type Choice } from '../lib/choice';
import { cx } from '../lib/cx';

export type SegmentedProps<V extends string> = {
  label: string;
  /** With `count` a quiet number stands after the word. A screen reader hears its `label`, such as “8 pull requests”. 0 is shown too: then you know before you press. */
  options: readonly Choice<V, { count?: { value: number; label: string } | null }>[];
  value?: V;
  defaultValue?: V;
  onChange?: (value: V) => void;
  /** xs: as high as an xs Button, for a thin bar. */
  size?: 'md' | 'xs';
  className?: string;
};

const BOX = 'in-seg inline-flex max-w-full overflow-x-auto rounded-in-md border border-[color:light-dark(var(--line),transparent)] bg-[light-dark(var(--hover),var(--sunk))] shadow-in-sink has-part-disabled:opacity-50';
const ITEM = 'inline-flex items-center whitespace-nowrap rounded-in-sm border font-medium transition-[background-color,box-shadow] duration-in-fast ease-[ease] part-focus-visible:-outline-offset-2 part-disabled:cursor-default';

/** The classes of a Segmented, for elements that cannot be one, such as links to the views of a page. Each needs its own data-slot too: in-seg for the box, and in-seg-item for one in it. */
export const SEGMENTED = {
  box: cx(BOX, 'p-in-0.5'),
  /** One of them, with `on` or `off` beside it. In a bar its words are smaller. Its focus ring is drawn inside it, as the box scrolls and would cut it off. */
  item: cx(ITEM, 'h-in-control-xs px-in-3 text-in-small [&:where([data-slot=in-bar]_*)]:px-in-2 [&:where([data-slot=in-bar]_*)]:text-in-tiny'),
  /** The same two in the size xs, with the same `on` and `off`. The whole is as high as an xs Button, so a bar to scroll with would leave no room for the words. */
  xs: { box: cx(BOX, 'h-in-control-xs p-px [scrollbar-width:none]'), item: cx(ITEM, 'px-in-2 text-in-tiny') },
  /** The one that is chosen. */
  on: 'border-in-raised-edge bg-in-raised text-in-ink shadow-in-raise',
  /** One that you can press. */
  off: 'border-transparent text-in-ink-soft part-not-disabled:part-hover:bg-in-fill part-not-disabled:part-hover:text-in-ink',
  /** A number after the word. */
  count: 'ml-in-1 font-normal text-in-ink-soft tabular-nums',
};

export function Segmented<V extends string>({ label, options, value, defaultValue, onChange, size, className }: SegmentedProps<V>) {
  const [own, setOwn] = useState(() => defaultValue || (options[0] && choice(options[0]).value));
  const now = value === undefined ? own : value;
  const look = size === 'xs' ? SEGMENTED.xs : SEGMENTED;
  return (
    <div role="group" aria-label={label} data-slot="in-seg" className={cx(look.box, className)}>
      {options.map((option) => {
        const o = choice(option);
        return <button key={o.value} type="button" data-slot="in-seg-item" className={cx(look.item, now === o.value ? SEGMENTED.on : SEGMENTED.off)} aria-pressed={now === o.value} onClick={() => { setOwn(o.value); onChange?.(o.value); }}>{o.label}{o.count && <>{' '}<span aria-hidden data-slot="in-seg-count" className={SEGMENTED.count}>{o.count.value}</span><span data-slot="in-heard" className="in-heard sr-only">{o.count.label}</span></>}</button>;
      })}
    </div>
  );
}
