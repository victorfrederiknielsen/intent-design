import { useState } from 'react';
import { choice, type Choice } from '../lib/choice';

export type SegmentedProps<V extends string> = {
  label: string;
  options: readonly Choice<V>[];
  value?: V;
  defaultValue?: V;
  onChange?: (value: V) => void;
};

export function Segmented<V extends string>({ label, options, value, defaultValue, onChange }: SegmentedProps<V>) {
  const [own, setOwn] = useState(() => defaultValue || (options[0] && choice(options[0]).value));
  const now = value === undefined ? own : value;
  return (
    <div role="group" aria-label={label} className="in-seg">
      {options.map((option) => {
        const o = choice(option);
        return <button key={o.value} type="button" aria-pressed={now === o.value} onClick={() => { setOwn(o.value); onChange?.(o.value); }}>{o.label}</button>;
      })}
    </div>
  );
}
