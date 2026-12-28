import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { ROW_META } from './row';
import { Status } from './status';

export type DecisionProps = {
  title: ReactNode;
  /** It waits for an answer. */
  open?: boolean;
  /** Then its state and this time stand above it, and an open one takes the colour of asks. */
  when?: ReactNode;
  /** What was decided. */
  answer?: ReactNode;
  /** What the agent would choose. */
  suggestion?: ReactNode;
  why?: ReactNode;
  replaces?: ReactNode;
  actions?: ReactNode;
  className?: string;
  children?: ReactNode;
};

// own measure max-w-[var(--measure)]: how long a line may be to read well.
const WORDS = 'mt-in-0.5 max-w-[var(--measure)] text-in-text';

export function Decision({ title, open, when, answer, suggestion, why, replaces, actions, className, children }: DecisionProps) {
  return <div data-slot="in-decision" data-open={open || undefined} className={cx('in-decision border-b border-in-line px-in-6 py-in-3 max-md:px-in-4', open && !!when && 'is-asking bg-in-asks-ground text-in-ink', className)}>
    {when && <div data-slot="in-decision-head" className="in-decision-head flex items-center gap-in-2">{open ? <Status tone="you">Open</Status> : <Status tone="done">Decided</Status>}<span data-slot="in-row-meta" className={cx(ROW_META, 'ml-0')}>{when}</span></div>}
    <p data-slot="in-decision-title" className="in-decision-title mt-in-1 text-in-text font-medium">{title}</p>
    {answer && <p data-slot="in-decision-suggestion" className={cx('in-decision-suggestion', WORDS)}>{answer}</p>}{suggestion && <p data-slot="in-decision-suggestion" className={cx('in-decision-suggestion', WORDS)}><span data-slot="in-decision-by" className="text-in-ink-soft">{'The agent would choose: '}</span>{suggestion}</p>}
    {why && <p data-slot="in-decision-why" className={cx('in-decision-why text-in-ink-soft', WORDS)}>{why}</p>}{replaces && <p data-slot="in-decision-why" className={cx('in-decision-why text-in-ink-soft', WORDS)}>{'Replaces: '}<s data-slot="in-decision-was">{replaces}</s></p>}
    {actions && <div data-slot="in-decision-actions" className="in-decision-actions mt-in-2 flex flex-wrap gap-in-2">{actions}</div>}{children && <div data-slot="in-decision-form" className="in-decision-form mt-in-3">{children}</div>}
  </div>;
}
