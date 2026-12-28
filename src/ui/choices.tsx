import { useId, useState, type KeyboardEvent, type ReactNode } from 'react';
import { choice, type Choice } from '../lib/choice';
import { cx } from '../lib/cx';

type Meaning = { /** What it means. */ text?: ReactNode };

export type ChoicesProps<V extends string> = {
  label: string;
  options: readonly Choice<V, Meaning>[];
  /** With it nothing changes until the app does. null chooses none. */
  value?: V | null;
  /** At first the first one. */
  defaultValue?: V | null;
  disabled?: boolean;
  onChange?: (value: V) => void;
  className?: string;
};

// The whole row is pressed. The dot is an edge, so it stays when a system takes the grounds away. The focus goes round the row, so a mark without a dot never looks chosen.
const ROW = 'in-choice group/choice flex items-start gap-in-3 border-b border-in-line px-in-6 py-in-3 text-in-small max-md:px-in-4 has-part-focus-visible:outline-2 has-part-focus-visible:-outline-offset-2 has-part-focus-visible:outline-in-edge';
const MARK = "m-0 mt-in-0.5 grid size-in-4 shrink-0 cursor-[inherit] appearance-none place-items-center rounded-in-full border border-in-sunk-edge bg-in-sunk shadow-[shadow:var(--shadow-well)] part-disabled:opacity-50 part-checked:border-in-sunk-edge-over part-focus-visible:outline-none part-not-disabled:group-part-hover/choice:border-in-sunk-edge-over part-not-disabled:group-part-hover/choice:shadow-[shadow:var(--shadow-well-over)] part-checked:before:rounded-in-full part-checked:before:border-[length:calc(var(--unit)*1.25)] part-checked:before:border-[color:light-dark(var(--ink),var(--ink-soft))] part-checked:before:content-['']";
// own measure flex-[0_1_var(--measure)]: words that explain are no longer than a line that reads well.
const WORDS = 'min-w-0 flex-[0_1_var(--measure)] wrap-anywhere';

const STEP: Record<string, number> = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 };

/**
 * A few answers, each with what it means. Exactly one is chosen.
 * A choice can have consequences, so the arrow keys only look: they move the focus and stop at the ends. Space, Enter or a press chooses.
 * Tab stops at the chosen one, and leaves from wherever the focus is. The inputs share no `name`, as a browser then has its own idea of where Tab stops; so they say their place themselves.
 */
export function Choices<V extends string>({ label, options, value, defaultValue, disabled, onChange, className }: ChoicesProps<V>) {
  const all = options.map((option) => choice<V, Meaning>(option));
  const [own, setOwn] = useState<V | null | undefined>(defaultValue === undefined ? all[0]?.value : defaultValue);
  const [focus, setFocus] = useState<V | null>(null);
  const id = useId();
  const now = value === undefined ? own : value;
  const at = (v: V | null | undefined) => all.findIndex((o) => o.value === v);
  const stop = focus !== null && at(focus) >= 0 ? at(focus) : Math.max(0, at(now));

  function choose(to: V) {
    setOwn(to);
    onChange?.(to);
  }
  function key(e: KeyboardEvent<HTMLInputElement>, i: number, mine: V) {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (!e.repeat && mine !== now) choose(mine);
      return;
    }
    const by = STEP[e.key];
    if (!by || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    e.currentTarget.closest('[role=radiogroup]')?.querySelectorAll('input')[i + by]?.focus();
  }
  return (
    <div role="radiogroup" aria-label={label} aria-disabled={disabled || undefined} data-slot="in-choices" className={cx('in-choices', className)}>
      {all.map((o, i) => (
        <label key={o.value} data-slot="in-choice" className={cx(ROW, disabled ? 'cursor-default' : 'cursor-pointer', now === o.value ? 'bg-in-band' : !disabled && 'part-hover:bg-in-hover')}>
          <input type="radio" data-slot="in-choice-mark" className={MARK} aria-posinset={i + 1} aria-setsize={all.length} value={o.value} checked={now === o.value} disabled={disabled}
            aria-labelledby={`${id}${i}n`} aria-describedby={o.text ? `${id}${i}t` : undefined} tabIndex={i === stop ? 0 : -1}
            onFocus={() => setFocus(o.value)} onBlur={() => setFocus(null)} onKeyDown={(e) => key(e, i, o.value)} onChange={() => choose(o.value)} />
          <span data-slot="in-choice-words" className={WORDS}><strong data-slot="in-choice-name" className={cx('block font-medium', disabled ? 'text-in-ink-faint' : 'text-in-ink')} id={`${id}${i}n`}>{o.label}</strong>{o.text && <span data-slot="in-choice-text" className={cx('block', disabled ? 'text-in-ink-faint' : 'text-in-ink-soft')} id={`${id}${i}t`}>{o.text}</span>}</span>
        </label>
      ))}
    </div>
  );
}
