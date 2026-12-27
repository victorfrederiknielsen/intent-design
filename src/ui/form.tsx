import type { FormEvent, KeyboardEvent, ReactNode } from 'react';
import { Button, type ButtonProps } from './button';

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
};

/** Fields, then what can be done with them. The main action comes first and is what Enter does. */
export function Form({ label, children, submit, cancel, error, busy, disabled, size, onSubmit, onCancel }: FormProps) {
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
    <form className="in-form" aria-label={label} onSubmit={send} onKeyDown={key}>
      {children}
      {error && <p role="alert" className="in-hint is-error">{error}</p>}
      <div className="in-form-actions">
        <Button type="submit" size={size || 'sm'} disabled={disabled || busy}>{submit || 'Save'}</Button>
        {onCancel && <Button variant="ghost" size={size || 'sm'} onClick={() => onCancel()}>{cancel || 'Cancel'}</Button>}
      </div>
    </form>
  );
}
