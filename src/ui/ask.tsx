import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export type AskProps = { /** The claim or the question, or a list of them, with a line for each. */ title: ReactNode | readonly ReactNode[]; /** What helps you answer. */ text?: ReactNode; /** The answers. */ actions?: ReactNode; /** Read out. */ label?: string; className?: string; /** More to fill in, in the same place. */ children?: ReactNode };

// own measure px-[var(--gutter,var(--space-6))]: the sides of what it is in, such as a conversation in the middle of a page, or else those of the page.
const LOOK = 'in-ask border-b border-in-asks-line bg-in-asks-wash px-[var(--gutter,var(--space-6))] py-in-3 max-md:px-in-4 [&>*+*]:mt-in-3';
// The answers are level with the first line. Without room beside the words they come under them.
// own measure flex-[1_1_calc(var(--unit)*60)]: a question still reads well at this width, so with less room the answers go under it.
const WORDS = 'in-ask-words min-w-0 flex-[1_1_calc(var(--unit)*60)] text-in-text wrap-anywhere';
// own measure max-w-[var(--measure)]: how long a line may be to read well.
const TEXT = 'mt-in-0.5 max-w-[var(--measure)] text-in-ink-soft';
// An answer can be a sentence. A Button there takes as many lines as it needs, and is never lower than its size says, so a short one stays as it is, also beside something higher.
const ANSWERS = 'in-ask-answers flex flex-wrap gap-in-2 [&_:where([data-slot=in-btn])]:h-auto [&_:where([data-slot=in-btn])]:self-start [&_:where([data-slot=in-btn])]:py-in-1 [&_:where([data-slot=in-btn])]:text-left [&_:where([data-slot=in-btn])]:whitespace-normal [&_:where([data-slot=in-btn])]:wrap-anywhere [&_:where([data-slot=in-btn]:not(.in-btn-sm,.in-btn-xs))]:min-h-in-control [&_:where(.in-btn-sm)]:min-h-in-control-sm [&_:where(.in-btn-xs)]:min-h-in-control-xs';

/** Something only you can answer. */
export function Ask({ title, text, actions, label, className, children }: AskProps) {
  return <section aria-label={label || 'Needs you'} data-slot="in-ask" className={cx(LOOK, className)}>
    <div data-slot="in-ask-line" className="in-ask-line flex flex-wrap items-baseline gap-x-in-4 gap-y-in-2"><div data-slot="in-ask-words" className={WORDS}>{Array.isArray(title) ? <ul data-slot="in-ask-title" className="in-ask-title list-disc pl-in-4 font-medium">{title.map((t, i) => <li key={i} data-slot="in-ask-item" className={i > 0 ? 'mt-in-1' : undefined}>{t}</li>)}</ul> : <p data-slot="in-ask-title" className="in-ask-title font-medium">{title as ReactNode}</p>}{text && <p data-slot="in-ask-text" className={TEXT}>{text}</p>}</div>{actions && <div data-slot="in-ask-answers" className={ANSWERS}>{actions}</div>}</div>
    {children}
  </section>;
}
