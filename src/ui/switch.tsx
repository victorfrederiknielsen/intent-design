import { useState, type ReactNode } from 'react';
import { cx } from '../lib/cx';

export type SwitchProps = {
  /** With it the app decides; without it the switch keeps its own state. */
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  onChange?: (on: boolean) => void;
  children?: ReactNode;
};

export function Switch({ checked, defaultChecked = false, disabled, onChange, children }: SwitchProps) {
  const [own, setOwn] = useState(defaultChecked);
  return (
    <label className={cx('in-switch', disabled && 'is-off')}>
      <input type="checkbox" role="switch" checked={checked === undefined ? own : checked} disabled={disabled} onChange={(e) => { setOwn(e.target.checked); onChange?.(e.target.checked); }} />
      {children}
    </label>
  );
}
