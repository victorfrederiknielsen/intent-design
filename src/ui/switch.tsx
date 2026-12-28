import { useState, type ReactNode } from 'react';
import { cx } from '../lib/cx';

export type SwitchProps = {
  /** With it the app decides; without it the switch keeps its own state. */
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  onChange?: (on: boolean) => void;
  className?: string;
  children?: ReactNode;
};

// The knob is the ::before of the input. It slides by what is left of the track.
// own measure w-[calc(var(--unit)*10)]: the track, wide enough to see on which side the knob is.
const TRACK = 'm-0 h-in-6 w-[calc(var(--unit)*10)] shrink-0 cursor-[inherit] appearance-none rounded-in-md border border-in-sunk-edge bg-[light-dark(var(--hover),var(--sunk))] p-in-0.5 shadow-in-sink transition-[background-color,border-color] duration-in-fast ease-[ease] part-checked:border-in-sunk-edge-over part-checked:bg-[light-dark(var(--ink),var(--turned))] part-disabled:opacity-50 part-disabled:[box-shadow:none] part-not-disabled:group-part-hover/switch:border-in-sunk-edge-over';
// own measure before:w-[calc(var(--unit)*4.5)]: the knob, a little more than half of the track, so that it has a middle to pass.
const KNOB = "before:block before:h-full before:w-[calc(var(--unit)*4.5)] before:rounded-in-sm before:border before:border-in-sunk-edge before:bg-[light-dark(var(--ground),var(--turned))] before:shadow-in-raise before:transition-[transform,box-shadow] before:duration-in-fast before:ease-[ease] before:content-[''] part-checked:before:transform-[translateX(var(--space-4))] part-checked:before:border-in-sunk-edge-over part-checked:before:bg-[light-dark(var(--ground),var(--ink-soft))] part-disabled:before:opacity-50 part-disabled:before:[box-shadow:none] part-not-disabled:group-part-hover/switch:before:border-in-sunk-edge-over part-not-disabled:group-part-hover/switch:before:shadow-in-lift part-not-disabled:group-part-active/switch:before:[box-shadow:none]";

export function Switch({ checked, defaultChecked = false, disabled, onChange, className, children }: SwitchProps) {
  const [own, setOwn] = useState(defaultChecked);
  return (
    <label data-slot="in-switch" className={cx('in-switch group/switch inline-flex min-h-in-control items-center gap-in-2 text-in-small', disabled ? 'cursor-default text-in-ink-faint' : 'cursor-pointer', className)}>
      <input type="checkbox" role="switch" data-slot="in-switch-box" className={cx(TRACK, KNOB)} checked={checked === undefined ? own : checked} disabled={disabled} onChange={(e) => { setOwn(e.target.checked); onChange?.(e.target.checked); }} />
      {children}
    </label>
  );
}
