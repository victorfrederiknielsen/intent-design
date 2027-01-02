import { useLayoutEffect, useRef, useState, type ChangeEvent, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Icon } from './icon';

export type CheckboxProps = {
  /** With it the app decides; without it the box keeps its own state. */
  checked?: boolean;
  defaultChecked?: boolean;
  /** Only a part of what it stands for is chosen: a dash instead of the check. */
  some?: boolean;
  disabled?: boolean;
  /** Its name, for a box without words beside it. */
  label?: string;
  /** The event says more, such as whether Shift was held. */
  onChange?: (on: boolean, event: ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  /** The words beside it. */
  children?: ReactNode;
};

/** The classes of the box and of the check in it, for a part that draws one itself. Around both stands an element with `relative flex items-center`. What is no input has no :checked: it gets `data-on`, and `on` and `onMark` beside the other two. */
export const CHECKBOX = {
  box: 'peer/tick m-0 size-in-4 cursor-[inherit] appearance-none rounded-in-sm border border-in-sunk-edge bg-in-sunk shadow-in-sink part-checked:border-transparent part-checked:bg-[light-dark(var(--ink),var(--turned))] part-checked:[box-shadow:none]',
  mark: 'pointer-events-none absolute left-in-0.5 hidden text-[light-dark(var(--ground),var(--ink))] peer-part-checked/tick:block',
  on: 'part-data-on:border-transparent part-data-on:bg-[light-dark(var(--ink),var(--turned))] part-data-on:[box-shadow:none]',
  onMark: 'peer-part-data-on/tick:block',
};
// Without words the box is small, so what you can hit reaches further: 40 pixels.
const REACH = 'relative before:absolute before:-inset-in-3 before:content-[""]';

export function Checkbox({ checked, defaultChecked = false, some, disabled, label, onChange, className, children }: CheckboxProps) {
  const [own, setOwn] = useState(defaultChecked), box = useRef<HTMLInputElement>(null), on = checked === undefined ? own : checked, words = children !== undefined && children !== null;
  // HTML has no attribute for it, and a press takes it away.
  useLayoutEffect(() => { box.current!.indeterminate = !!some; });
  const drawn = <span data-slot={words ? 'in-checkbox-at' : 'in-checkbox'} className={cx('relative inline-flex size-in-4 shrink-0 items-center', !words && ['in-checkbox group/checkbox', disabled ? 'cursor-default opacity-50' : 'cursor-pointer', className])}>
    <input ref={box} type="checkbox" data-slot="in-checkbox-box" data-on={some || undefined} aria-label={label} checked={on} disabled={disabled} onChange={(e) => { setOwn(e.target.checked); onChange?.(e.target.checked, e); }}
      className={cx(CHECKBOX.box, CHECKBOX.on, !words && REACH, !on && !some && !disabled && 'group-part-hover/checkbox:border-in-sunk-edge-over')} />
    <Icon name={some ? 'minus' : 'check'} size={12} className={cx(CHECKBOX.mark, CHECKBOX.onMark)} />
  </span>;
  if (!words) return drawn;
  return <label data-slot="in-checkbox" className={cx('in-checkbox group/checkbox inline-flex min-h-in-control-sm items-center gap-in-2 text-in-small', disabled ? 'cursor-default opacity-50' : 'cursor-pointer', className)}>{drawn}{children}</label>;
}
