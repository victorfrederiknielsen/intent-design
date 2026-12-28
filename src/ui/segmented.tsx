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

// In a bar its words are smaller.
const LOOK = 'in-seg inline-flex max-w-full overflow-x-auto rounded-in-md border border-[color:light-dark(var(--line),transparent)] bg-[light-dark(var(--hover),var(--sunk))] p-in-0.5 shadow-in-sink';
const ITEM = 'inline-flex h-in-control-xs items-center whitespace-nowrap rounded-in-sm border px-in-3 text-in-small font-medium transition-[background-color,box-shadow] duration-in-fast ease-[ease] [&:where([data-slot=in-bar]_*)]:px-in-2 [&:where([data-slot=in-bar]_*)]:text-in-tiny';

export function Segmented<V extends string>({ label, options, value, defaultValue, onChange, className }: SegmentedProps<V>) {
  const [own, setOwn] = useState(() => defaultValue || (options[0] && choice(options[0]).value));
  const now = value === undefined ? own : value;
  return (
    <div role="group" aria-label={label} data-slot="in-seg" className={cx(LOOK, className)}>
      {options.map((option) => {
        const o = choice(option);
        return <button key={o.value} type="button" data-slot="in-seg-item" className={cx(ITEM, now === o.value ? 'border-in-raised-edge bg-in-raised text-in-ink shadow-in-raise' : 'border-transparent text-in-ink-soft part-hover:bg-in-fill part-hover:text-in-ink')} aria-pressed={now === o.value} onClick={() => { setOwn(o.value); onChange?.(o.value); }}>{o.label}</button>;
      })}
    </div>
  );
}
