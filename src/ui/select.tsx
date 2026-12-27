import type { SelectHTMLAttributes } from 'react';
import { choice, type Choice } from '../lib/choice';
import { cx } from '../lib/cx';
import { Icon } from './icon';

export type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children' | 'className' | 'size'> & {
  label: string;
  options: readonly Choice[];
  /** For a page, or for a header, a bar or a line. */
  size?: 'md' | 'sm';
  /** Only its words, for inside something that is raised itself. */
  quiet?: boolean;
};

export function Select({ options, label, size, quiet, ...rest }: SelectProps) {
  return (
    <span className={cx('in-select', size === 'sm' && 'is-sm', quiet && 'is-quiet')}>
      <select {...rest} aria-label={label}>
        {options.map((option) => { const o = choice(option); return <option key={o.value} value={o.value}>{o.label}</option>; })}
      </select>
      <Icon name="chevron-down" />
    </span>
  );
}
