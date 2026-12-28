import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export type OutputProps = { text: ReactNode; label?: string };

/** What a program printed. */
export function Output({ text, label }: OutputProps) { return <pre className="in-output" tabIndex={0} aria-label={label || 'What it printed'}>{text}</pre>; }

const DIFF: Record<string, readonly [string, string, string]> = { '+': ['is-more', '+', 'Added: '], '-': ['is-less', '−', 'Removed: '] };

export type DiffProps = { /** Each begins with +, - or a space. */ lines: readonly string[]; label?: string };

/** The lines of a change. */
export function Diff({ lines, label }: DiffProps) {
  return <div className="in-diff" role="group" aria-label={label || 'What changed'}>{lines.map((l, i) => {
    const [look, sign, word] = DIFF[l.charAt(0)] || [undefined, '', ''];
    return <div key={i} className={cx(look) || undefined}><i aria-hidden>{sign}</i><span>{word && <span data-slot="in-heard" className="in-heard">{word}</span>}{l.slice(1) || '\u00a0'}</span></div>;
  })}</div>;
}
