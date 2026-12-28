import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export type OutputProps = { text: ReactNode; label?: string; className?: string };

// Both stand on the sides of what they are in, which gives them as --gutter, or else on those of the page.
// own measure max-h-[calc(var(--unit)*90)]: about twenty lines, so that a long one does not push away what comes after it.
// own measure pr-[var(--gutter,var(--space-6))]: the sides of what it is in.
// own measure pl-[calc(var(--gutter,var(--space-6))+var(--space-6))]: those sides, and the room of the sign in a Diff, so the words of both stand under each other.
const PRINTED = 'in-output mx-0 mt-0 mb-in-2 max-h-[calc(var(--unit)*90)] overflow-auto border-y border-in-line bg-in-band py-in-3 pr-[var(--gutter,var(--space-6))] pl-[calc(var(--gutter,var(--space-6))+var(--space-6))] font-in-mono text-in-tiny font-normal leading-in-wide whitespace-pre-wrap wrap-anywhere part-focus-visible:-outline-offset-2';
// own measure px-[var(--gutter,var(--space-6))]: the sides of what it is in.
const LINE = 'flex px-[var(--gutter,var(--space-6))] whitespace-pre-wrap wrap-anywhere';

/** What a program printed. */
export function Output({ text, label, className }: OutputProps) { return <pre tabIndex={0} aria-label={label || 'What it printed'} data-slot="in-output" className={cx(PRINTED, className)}>{text}</pre>; }

/** The ground of a line, its sign with its ink, and what is read out. */
const DIFF: Record<string, readonly [string, string, string, string]> = { '+': ['bg-in-done-wash', 'text-in-done-ink', '+', 'Added: '], '-': ['bg-in-failed-wash', 'text-in-failed-ink', '−', 'Removed: '] };

export type DiffProps = { /** Each begins with +, - or a space. */ lines: readonly string[]; label?: string; className?: string };

/** The lines of a change. */
export function Diff({ lines, label, className }: DiffProps) {
  return <div role="group" aria-label={label || 'What changed'} data-slot="in-diff" className={cx('in-diff mb-in-2 border-y border-in-line font-in-mono text-in-tiny font-normal leading-in-wide', className)}>{lines.map((l, i) => {
    const [ground, ink, sign, word] = DIFF[l.charAt(0)] || ['', 'text-in-ink-soft', '', ''];
    return <div key={i} data-slot="in-diff-line" className={cx(LINE, ground)}><i aria-hidden data-slot="in-diff-sign" className={cx('w-in-6 shrink-0 not-italic', ink)}>{sign}</i><span data-slot="in-diff-text" className="min-w-0">{word && <span data-slot="in-heard" className="in-heard sr-only">{word}</span>}{l.slice(1) || '\u00a0'}</span></div>;
  })}</div>;
}
