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
};

const STEP: Record<string, number> = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 };

/**
 * A few answers, each with what it means. Exactly one is chosen.
 * A choice can have consequences, so the arrow keys only look: they move the focus and stop at the ends. Space, Enter or a press chooses.
 * Tab stops at the chosen one, and leaves from wherever the focus is. The inputs share no `name`, as a browser then has its own idea of where Tab stops; so they say their place themselves.
 */
export function Choices<V extends string>({ label, options, value, defaultValue, disabled, onChange }: ChoicesProps<V>) {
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
    <div role="radiogroup" aria-label={label} aria-disabled={disabled || undefined} className={cx('in-choices', disabled && 'is-off')}>
      {all.map((o, i) => (
        <label key={o.value} className="in-choice">
          <input type="radio" aria-posinset={i + 1} aria-setsize={all.length} value={o.value} checked={now === o.value} disabled={disabled}
            aria-labelledby={`${id}${i}n`} aria-describedby={o.text ? `${id}${i}t` : undefined} tabIndex={i === stop ? 0 : -1}
            onFocus={() => setFocus(o.value)} onBlur={() => setFocus(null)} onKeyDown={(e) => key(e, i, o.value)} onChange={() => choose(o.value)} />
          <span className="in-choice-words"><strong id={`${id}${i}n`}>{o.label}</strong>{o.text && <span id={`${id}${i}t`}>{o.text}</span>}</span>
        </label>
      ))}
    </div>
  );
}
