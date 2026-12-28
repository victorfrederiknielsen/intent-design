import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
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
  children?: ReactNode;
};

export function Decision({ title, open, when, answer, suggestion, why, replaces, actions, children }: DecisionProps) {
  return <div className={cx('in-decision', open && 'is-open', open && !!when && 'is-asking')}>
    {when && <div className="in-decision-head">{open ? <Status tone="you">Open</Status> : <Status tone="done">Decided</Status>}<span data-slot="in-row-meta" className="in-row-meta">{when}</span></div>}
    <p className="in-decision-title">{title}</p>
    {answer && <p className="in-decision-suggestion">{answer}</p>}{suggestion && <p className="in-decision-suggestion"><span>{'The agent would choose: '}</span>{suggestion}</p>}
    {why && <p className="in-decision-why">{why}</p>}{replaces && <p className="in-decision-why">{'Replaces: '}<s>{replaces}</s></p>}
    {actions && <div className="in-decision-actions">{actions}</div>}{children && <div className="in-decision-form">{children}</div>}
  </div>;
}
