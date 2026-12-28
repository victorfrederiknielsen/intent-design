import { createElement } from 'react';
import { cx } from '../lib/cx';
import { ICONS, type IconName } from '../lib/icons';

export type IconProps = {
  name: IconName;
  size?: number;
  /** Read out. Leave it out when a word beside it says the same. */
  label?: string;
  className?: string;
};

export function Icon({ name, size, label, className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size || 16} height={size || 16} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
      data-slot="in-icon" className={cx('in-icon block shrink-0', className)} aria-hidden={label ? undefined : true} role={label ? 'img' : undefined} aria-label={label}>
      {(ICONS[name] || []).map(([tag, attributes], i) => createElement(tag, { key: i, ...attributes }))}
    </svg>
  );
}
