import { Children, isValidElement, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { follow, type Follow } from '../lib/follow';

export type RowProps = { title: ReactNode; /** Beside the title. */ meta?: ReactNode; /** A Source with words of its own: where it is kept, such as its pull request. The title is then the link to the row, and this is a second one. */ source?: ReactNode; /** A Status. */ status?: ReactNode; /** What it asks or says. */ reason?: ReactNode; /** The reason is what went wrong. */ failed?: boolean; age?: ReactNode; /** It is the one you look at. */ current?: boolean; href?: string; onClick?: Follow };

export function Row({ title, meta, source, status, reason, failed, age, current, href, onClick }: RowProps) {
  const way = { ...follow({ href }, onClick), 'aria-current': current ? 'true' as const : undefined }, beside = meta && <span className="in-row-meta">{meta}</span>;
  const rest = <>{status && <span className="in-row-status">{status}</span>}{reason && <span className={cx('in-row-reason', failed && 'is-fail')}>{reason}</span>}{age && <span className="in-row-age">{age}</span>}</>;
  // A link cannot stand in a link.
  if (source) return <div className={cx('in-row has-source', current && 'is-current')}>
    <span className="in-row-main"><span className="in-row-name"><a {...way} className="in-row-title in-row-link">{title}</a>{beside}</span>{source}</span>{rest}
  </div>;
  return <a {...way} className="in-row">
    <span className="in-row-main"><span className="in-row-title">{title}</span>{beside}</span>{rest}
  </a>;
}

export type RowsProps = { /** What is in the list, read out. */ label?: string; /** Each one a Row, with or without a source. */ children?: ReactNode };

// registry: .in-rows-list > :where(li)
/** A list of rows that share their columns. How it is laid out follows from its own width. */
export function Rows({ label, children }: RowsProps) {
  // Each item has the key of its row, so a row that moves stays the same element and keeps the focus. toArray gives every element a key; plain text has none.
  const items = Children.toArray(children).map((row, i) => <li key={isValidElement(row) ? row.key : i}>{row}</li>);
  return <div className="in-rows in-room"><div className="in-room-in"><ul aria-label={label} className="in-rows-list">{items}</ul></div></div>;
}
