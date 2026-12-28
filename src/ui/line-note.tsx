import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export type LineNoteProps = {
  /** `fail` is announced at once, the others when there is a pause, and without one it is only there. */
  tone?: 'info' | 'you' | 'fail' | null;
  /** What you can do about it, such as a TextButton. */
  action?: ReactNode;
  className?: string;
  children?: ReactNode;
};

// What you can do about it has the ink of the note, a weight heavier.
const LOOK = 'in-linenote flex flex-wrap items-center gap-x-in-3 gap-y-in-1 border-b border-in-line px-in-6 py-in-2 text-in-small max-md:px-in-4 [&_:where([data-slot=in-textbtn])]:font-medium [&_:where([data-slot=in-textbtn])]:text-inherit [&_:where([data-slot=in-textbtn])]:part-hover:text-inherit';
// The names say in theme.css what a button in it takes its colour from.
const TONES = {
  info: 'bg-in-band text-in-ink',
  you: 'in-linenote-you bg-in-asks-wash text-in-asks-ink',
  fail: 'in-linenote-fail bg-in-failed-wash text-in-failed-ink',
};

export function LineNote({ tone, action, className, children }: LineNoteProps) {
  return <div role={tone === 'fail' ? 'alert' : tone ? 'status' : undefined} data-slot="in-linenote" data-tone={tone || undefined} className={cx(LOOK, tone ? TONES[tone] : 'text-in-ink-soft', className)}><span data-slot="in-linenote-text">{children}</span>{action}</div>;
}
