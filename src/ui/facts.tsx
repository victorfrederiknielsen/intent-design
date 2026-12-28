import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export type FactsProps = { /** A name and a value. One without a value is left out. */ items: readonly (readonly [string, ReactNode] | null | undefined | false)[]; label?: string; /** Of the list. Each fact is `[&>*]:`. */ className?: string };

// own measure grid-cols-[calc(var(--unit)*24)_minmax(0,1fr)]: a name of two words fits, and the values of every list stand under each other.
const FACT = 'grid grid-cols-[calc(var(--unit)*24)_minmax(0,1fr)] gap-in-3';

export function Facts({ items, label, className }: FactsProps) {
  const known = items.filter((f): f is readonly [string, ReactNode] => !!f && f[1] !== null && f[1] !== undefined && f[1] !== false && f[1] !== '');
  return <dl aria-label={label} data-slot="in-facts" className={cx('in-facts m-0 flex flex-col gap-in-2 text-in-small', className)}>{known.map(([name, value]) => <div key={name} data-slot="in-fact" className={FACT}><dt data-slot="in-fact-name" className="text-in-ink-soft">{name}</dt><dd data-slot="in-fact-value" className="m-0 wrap-anywhere">{value}</dd></div>)}</dl>;
}
