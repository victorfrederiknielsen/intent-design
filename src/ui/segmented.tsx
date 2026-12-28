import { useState } from 'react';
import { choice, type Choice } from '../lib/choice';
import { cx } from '../lib/cx';

export type SegmentedProps<V extends string> = {
  label: string;
  options: readonly Choice<V>[];
  value?: V;
  defaultValue?: V;
  onChange?: (value: V) => void;
  className?: string;
};

/** The classes of a Segmented, for elements that cannot be one, such as links to the views of a page. Each needs its own data-slot too: in-seg for the box, and in-seg-item for one in it. */
export const SEGMENTED = {
  box: 'in-seg inline-flex max-w-full overflow-x-auto rounded-in-md border border-[color:light-dark(var(--line),transparent)] bg-[light-dark(var(--hover),var(--sunk))] p-in-0.5 shadow-in-sink has-part-disabled:opacity-50',
  /** One of them, with `on` or `off` beside it. In a bar its words are smaller. Its focus ring is drawn inside it, as the box scrolls and would cut it off. */
  item: 'inline-flex h-in-control-xs items-center whitespace-nowrap rounded-in-sm border px-in-3 text-in-small font-medium transition-[background-color,box-shadow] duration-in-fast ease-[ease] [&:where([data-slot=in-bar]_*)]:px-in-2 part-focus-visible:-outline-offset-2 part-disabled:cursor-default [&:where([data-slot=in-bar]_*)]:text-in-tiny',
  /** The one that is chosen. */
  on: 'border-in-raised-edge bg-in-raised text-in-ink shadow-in-raise',
  /** One that you can press. */
  off: 'border-transparent text-in-ink-soft part-not-disabled:part-hover:bg-in-fill part-not-disabled:part-hover:text-in-ink',
};

export function Segmented<V extends string>({ label, options, value, defaultValue, onChange, className }: SegmentedProps<V>) {
  const [own, setOwn] = useState(() => defaultValue || (options[0] && choice(options[0]).value));
  const now = value === undefined ? own : value;
  return (
    <div role="group" aria-label={label} data-slot="in-seg" className={cx(SEGMENTED.box, className)}>
      {options.map((option) => {
        const o = choice(option);
        return <button key={o.value} type="button" data-slot="in-seg-item" className={cx(SEGMENTED.item, now === o.value ? SEGMENTED.on : SEGMENTED.off)} aria-pressed={now === o.value} onClick={() => { setOwn(o.value); onChange?.(o.value); }}>{o.label}</button>;
      })}
    </div>
  );
}
