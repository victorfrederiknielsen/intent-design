import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { cx } from '../lib/cx';

type Words = {
  label: string;
  /** What the answer is used for. */
  hint?: string;
  /** What is wrong and what to do. It takes the place of the hint. */
  error?: string;
};
type OneLine = InputHTMLAttributes<HTMLInputElement> & { multiline?: false };
type ManyLines = TextareaHTMLAttributes<HTMLTextAreaElement> & { multiline: true };

export type FieldProps = Words & (OneLine | ManyLines);

export function Field({ label, hint, error, multiline, ...rest }: FieldProps) {
  const own = useId();
  const id = rest.id ?? own;
  const told = { 'aria-invalid': error ? true : undefined, 'aria-describedby': hint || error ? `${id}h` : undefined };
  return (
    <div className="in-field">
      <label htmlFor={id}>{label}</label>
      {multiline
        ? <textarea rows={3} {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)} id={id} className="in-input in-textarea" {...told} />
        : <input {...(rest as InputHTMLAttributes<HTMLInputElement>)} id={id} className="in-input" {...told} />}
      {(error || hint) && <span id={`${id}h`} className={cx('in-hint', error && 'is-error')}>{error || hint}</span>}
    </div>
  );
}
