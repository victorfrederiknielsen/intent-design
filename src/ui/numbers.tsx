import { Children, isValidElement, type ReactNode } from 'react';

export type NumbersItem = {
  /** What it counts. Each has a name of its own. */
  name: string;
  /** As you write it, such as “$20.00”. null is not known: it shows a question mark, and `about` says why. */
  value: ReactNode;
  /** A Trend: how it went, day by day. */
  trend?: ReactNode;
  /** A few words under it: one text, or several beside each other, such as a Key for each part of it. */
  about?: ReactNode;
};
export type NumbersProps = { /** What they are the numbers of, read out. */ label?: string; items: readonly (NumbersItem | null | undefined | false)[] };

/** The figures of a period, side by side in one band. How many stand beside each other follows from its own width. */
export function Numbers({ label, items }: NumbersProps) {
  const all = items.filter((n): n is NumbersItem => !!n);
  if (!all.length) return null;
  return <div className="in-room"><div className="in-room-in"><dl aria-label={label} className="in-numbers">{all.map((n) => {
    const about = Children.toArray(n.about);
    return <div key={n.name} className="in-number">
      <dt className="in-number-name">{n.name}</dt>
      <dd className="in-number-value"><span className="in-number-is">{n.value ?? <><span aria-hidden className="in-number-unknown">?</span><span className="in-heard">not known</span></>}</span>{n.trend}</dd>
      {about.length > 0 && <dd className="in-number-about">{about.map((x, i) => <span key={isValidElement(x) ? x.key : i} className="in-number-word">{x}</span>)}</dd>}
    </div>;
  })}</dl></div></div>;
}
