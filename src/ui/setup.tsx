import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export type SetupRow = {
  id?: string | number;
  title: ReactNode;
  /** With numbers the order counts, and it is an ordered list. */
  number?: ReactNode;
  /** What you set, beside the name. */
  choices?: ReactNode;
  /** A second line, for what happens otherwise. */
  more?: { label: ReactNode; choice: ReactNode };
  /** What you should know about what is set. */
  note?: ReactNode;
  /** Moving it or taking it out. */
  actions?: ReactNode;
  /** A form that opens under it. */
  detail?: ReactNode;
};

export type SetupProps = { rows: readonly SetupRow[]; label?: string };

/** How something goes, one line for each thing that you can set. */
export function Setup({ rows, label }: SetupProps) {
  const order = rows.some((r) => r.number), ends = rows.some((r) => r.actions), List = order ? 'ol' : 'ul';
  return <List className={cx('in-setup', order && 'is-order')} aria-label={label}>{rows.map((r, i) => <li key={r.id || i} className="in-setup-row">
    <div className="in-setup-name">{order && <span aria-hidden className="in-setup-number">{r.number}</span>}<strong>{r.title}</strong></div>
    <div className="in-setup-choices">{r.choices}</div>{ends && <div className="in-setup-actions">{r.actions}</div>}
    {r.more && <div className="in-setup-more"><span>{r.more.label}</span>{r.more.choice}</div>}{r.note && <p className="in-setup-more">{r.note}</p>}{r.detail && <div className="in-setup-detail">{r.detail}</div>}
  </li>)}</List>;
}
