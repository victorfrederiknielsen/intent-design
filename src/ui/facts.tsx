import type { ReactNode } from 'react';

export type FactsProps = { /** A name and a value. One without a value is left out. */ items: readonly (readonly [string, ReactNode] | null | undefined | false)[]; label?: string };

export function Facts({ items, label }: FactsProps) {
  const known = items.filter((f): f is readonly [string, ReactNode] => !!f && f[1] !== null && f[1] !== undefined && f[1] !== false && f[1] !== '');
  return <dl className="in-facts" aria-label={label}>{known.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>;
}
