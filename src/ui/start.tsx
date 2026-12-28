import type { ReactNode } from 'react';
import { Place } from './source';

export type StartGroup = { title: string; items: readonly { id?: string | number; text: ReactNode; action?: ReactNode }[] };
export type StartProps = {
  /** One question. */
  title: ReactNode;
  /** The field under it. */
  children?: ReactNode;
  /** What comes of it. */
  text?: ReactNode;
  /** Other ways in, or what has to be there first. */
  groups?: readonly (StartGroup | null | undefined | false)[];
};

/** Where something begins with your own words. */
export function Start({ title, children, text, groups }: StartProps) {
  return <div className="in-start"><h2>{title}</h2>{children}{text && <p className="in-start-text">{text}</p>}
    {(groups || []).map((g) => g && g.items.length > 0 && <section key={g.title} className="in-start-group"><h3>{g.title}</h3><ul>{g.items.map((x, i) => <li key={x.id || i}><span>{x.text}</span>{x.action}</li>)}</ul></section>)}
  </div>;
}

export type UnreadProps = { url?: string | null; title: string; text?: ReactNode; action?: ReactNode; /** The field for its words. */ children?: ReactNode };

/** A page that cannot be read from here. Its words can still come along. */
export function Unread({ url, title, text, action, children }: UnreadProps) {
  return <section className="in-unread" aria-label={title}><div className="in-unread-head"><Place url={url} /><strong>{title}</strong><span data-slot="in-spacer" className="in-spacer" />{action}</div>{text && <p>{text}</p>}{children}</section>;
}
