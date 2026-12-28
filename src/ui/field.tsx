import { useId, type HTMLAttributes, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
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

export type InputProps = OneLine | ManyLines;
/** What more you give, also the `className`, goes to the input. */
export type FieldProps = Words & InputProps;
export type HintProps = HTMLAttributes<HTMLElement> & { /** It says what is wrong. */ error?: boolean; /** It stands within a line, beside other words, and not as a paragraph. */ inline?: boolean };

const INPUT = 'in-input w-full rounded-in-md border px-in-3 text-in-text placeholder:text-in-ink-faint placeholder:opacity-100 part-disabled:opacity-50';
const RIGHT = 'border-in-sunk-edge bg-in-sunk shadow-in-sink part-not-disabled:part-hover:border-in-sunk-edge-over part-not-disabled:part-hover:shadow-[shadow:var(--shadow-well-over),var(--shadow-sunk)]';
// What is wrong stays so under the pointer.
const WRONG = 'border-[color:light-dark(var(--failed),transparent)] bg-[light-dark(var(--ground),color-mix(in_oklab,var(--failed)_15%,var(--sunk)))] shadow-[shadow:0_1px_0_light-dark(transparent,var(--failed)),var(--shadow-sunk)]';

/** Only the place to write, for where its name stands somewhere else. Then give it an `aria-label`. */
export function Input({ multiline, className, ...rest }: InputProps) {
  const wrong = rest['aria-invalid'], look = cx(INPUT, wrong && wrong !== 'false' ? WRONG : RIGHT, multiline ? 'h-auto resize-y py-in-2' : 'h-in-control', className);
  return multiline
    ? <textarea rows={3} {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)} data-slot="in-input" className={look} />
    : <input {...(rest as InputHTMLAttributes<HTMLInputElement>)} data-slot="in-input" className={look} />;
}

/** Quiet words under a field or a button, or what went wrong there. */
export function Hint({ error, inline, className, ...rest }: HintProps) {
  const look = cx('in-hint text-in-small', error ? 'text-in-failed-ink' : 'text-in-ink-soft', className);
  return inline ? <span {...rest} data-slot="in-hint" className={look} /> : <p {...rest} data-slot="in-hint" className={look} />;
}

export function Field({ label, hint, error, ...rest }: FieldProps) {
  const own = useId();
  const id = rest.id ?? own;
  const told = { 'aria-invalid': error ? true : undefined, 'aria-describedby': hint || error ? `${id}h` : undefined };
  return (
    <div data-slot="in-field" className="in-field flex flex-col gap-in-1">
      <label data-slot="in-label" className="text-in-small font-medium" htmlFor={id}>{label}</label>
      <Input {...rest} id={id} {...told} />
      {(error || hint) && <Hint id={`${id}h`} error={!!error}>{error || hint}</Hint>}
    </div>
  );
}
