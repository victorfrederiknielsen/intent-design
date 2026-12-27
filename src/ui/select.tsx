import type { SelectHTMLAttributes } from 'react';
import { choice, type Choice } from '../lib/choice';
import { cx } from '../lib/cx';
import { Icon } from './icon';

export type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children' | 'className'> & {
  label: string;
  options: readonly Choice[];
  /** Only its words, for inside something that is raised itself. */
  quiet?: boolean;
};

export function Select({ options, label, quiet, ...rest }: SelectProps) {
  return (
    <span className={cx('in-select', quiet && 'is-quiet')}>
      <select {...rest} aria-label={label}>
        {options.map((option) => { const o = choice(option); return <option key={o.value} value={o.value}>{o.label}</option>; })}
      </select>
      <Icon name="chevron-down" />
    </span>
  );
}
