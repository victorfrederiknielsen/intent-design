import type { FormEvent, KeyboardEvent, ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Button, type ButtonProps } from './button';
import { Hint } from './field';

export type FormProps = {
  label: string;
  children?: ReactNode;
  /** The word on the main button. */
  submit?: string;
  cancel?: string;
  error?: string;
  busy?: boolean;
  disabled?: boolean;
  size?: ButtonProps['size'];
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
  /** Without it there is no way out to press, and Escape does nothing. */
  onCancel?: () => void;
  className?: string;
};

/** Fields, then what can be done with them. The main action comes first and is what Enter does. */
export function Form({ label, children, submit, cancel, error, busy, disabled, size, onSubmit, onCancel, className }: FormProps) {
  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!busy) onSubmit?.(e);
  }
  function key(e: KeyboardEvent) {
    if (e.key !== 'Escape' || !onCancel || e.nativeEvent.isComposing) return;
    e.stopPropagation();
    e.preventDefault();
    onCancel();
  }
  return (
    // own measure max-w-[var(--measure)]: a line of a form is no longer than a line that reads well.
    <form data-slot="in-form" className={cx('in-form flex w-full max-w-[var(--measure)] flex-col gap-in-4', className)} aria-label={label} onSubmit={send} onKeyDown={key}>
      {children}
      {error && <Hint role="alert" error>{error}</Hint>}
      <div data-slot="in-form-actions" className="in-form-actions flex flex-wrap gap-in-2">
        <Button type="submit" size={size || 'sm'} disabled={disabled || busy}>{submit || 'Save'}</Button>
        {onCancel && <Button variant="ghost" size={size || 'sm'} onClick={() => onCancel()}>{cancel || 'Cancel'}</Button>}
      </div>
    </form>
  );
}
