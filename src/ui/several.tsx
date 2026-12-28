import type { KeyboardEvent, ReactNode } from 'react';
import { choice, type Choice } from '../lib/choice';
import { cx } from '../lib/cx';
import { Icon } from './icon';
import { Popover } from './popover';
import { Switch } from './switch';

export type SeveralProps<V extends string = string> = {
  label: string;
  options: readonly Choice<V>[];
  /** What is chosen. Nothing means all. */
  value: readonly V[];
  onChange: (value: V[]) => void;
  /** The words for all of them, such as “All repositories”. */
  all: string;
  /** The word for more than two, such as “repositories”. */
  many: string;
  /** Stands under the list. */
  action?: ReactNode;
  /** Of the button. */
  className?: string;
};

const LOOK = 'in-several inline-flex h-in-control-sm min-w-0 items-center gap-in-2 rounded-in-md px-in-2 text-in-small text-in-ink part-aria-expanded:bg-in-hover part-hover:bg-in-hover';
// own measure max-h-[40vh]: a share of the screen, so that what stands under the list stays in sight.
const LIST = 'in-several-list -m-in-1 grid max-h-[40vh] overflow-y-auto p-in-1';

/** One, several or all of something, where a select would let you choose only one. It says what is chosen. */
export function Several<V extends string>({ label, options, value, onChange, all, many, action, className }: SeveralProps<V>) {
  const list = options.map((o) => choice(o)), named = list.filter((o) => value.includes(o.value)).map((o) => o.label);
  const says = !named.length ? all : named.length < 3 ? named.join(' and ') : `${named.length} ${many}`;
  // Enter turns it too, and does not send the form around it.
  function key(e: KeyboardEvent) { const at = e.target as HTMLInputElement; if (e.key === 'Enter' && at.type === 'checkbox') { e.preventDefault(); at.click(); } }
  return <Popover label={label} trigger={<button type="button" data-slot="in-several" className={cx(LOOK, className)} aria-label={`${label}: ${says}`}><span data-slot="in-several-says" className="truncate">{says}</span><Icon name="chevron-down" /></button>}>
    <div data-slot="in-several-list" className={LIST} onKeyDown={key}>
      <Switch className="wrap-anywhere" checked={!named.length} disabled={!named.length} onChange={() => onChange([])}>{all}</Switch>
      {list.map((o) => <Switch key={o.value} className="wrap-anywhere" checked={value.includes(o.value)} onChange={(on) => onChange(on ? [...value, o.value] : value.filter((x) => x !== o.value))}>{o.label}</Switch>)}
    </div>
    {action}
  </Popover>;
}
