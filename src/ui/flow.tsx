import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { IconName } from '../lib/icons';
import type { Moment } from '../lib/time';
import { Icon } from './icon';
import { LineNote, type LineNoteProps } from './line-note';
import { mark, WORKS } from './mark';
import { TALK } from './talk';

type Id = { id?: string | number };
/** What you said. */
export type FlowMine = Id & { mine: true; when?: ReactNode; about?: ReactNode; text: ReactNode };
/** What it says. */
export type FlowSays = Id & { says: ReactNode };
/** What happened to the session itself. */
export type FlowNote = Id & { note: ReactNode; tone?: LineNoteProps['tone']; action?: ReactNode };
/** What it does. Without a title there is only the sign. */
export type FlowAct = Id & {
  icon?: IconName;
  title?: ReactNode;
  meta?: ReactNode;
  tone?: 'fail' | null;
  /** It does this now. */
  now?: boolean;
  /** When that began. */
  since?: Moment | null;
  open?: boolean;
  /** Opens under it. */
  body?: ReactNode;
  /** What a helper does, instead of `body`. */
  items?: readonly FlowItem[];
  /** The name of the items. */
  label?: string;
};
export type FlowItem = FlowMine | FlowSays | FlowNote | FlowAct;
export type FlowProps = { items: readonly FlowItem[]; label?: string };

/** Everything that happens while an agent works, in one flow, oldest first. */
export function Flow({ items, label }: FlowProps) {
  return <ol className="in-flow" aria-label={label || 'What happens'}>{items.map((x, i) => <li key={x.id || i}>{item(x)}</li>)}</ol>;
}

function item(x: FlowItem) {
  if ('mine' in x && x.mine) return <div className="in-flow-mine"><div data-slot="in-talk-head" className={TALK.head}><strong data-slot="in-talk-who" className={TALK.who}>You</strong><span data-slot="in-row-meta" className={TALK.when}>{x.when}</span></div>{x.about && <div data-slot="in-talk-about" className={TALK.about}>{x.about}</div>}<p>{x.text}</p></div>;
  if ('says' in x && x.says) return <div className="in-flow-says">{x.says}</div>;
  if ('note' in x && x.note) return <LineNote tone={x.tone || 'info'} action={x.action}>{x.note}</LineNote>;
  const a = x as FlowAct, inner = a.items && a.items.length ? <Flow label={a.label || 'What the helper does'} items={a.items} /> : a.body, look = cx('in-flow-line', a.now && 'is-now', a.tone === 'fail' && 'is-fail');
  const line = <>{a.now ? mark([WORKS, 'Now'], a.since) : <Icon name={a.icon!} size={14} />}<span className="in-flow-title">{a.title}</span>{a.meta && <span data-slot="in-row-meta" className="in-row-meta">{a.meta}</span>}</>;
  return inner ? <details open={a.open || undefined} className="in-flow-act"><summary className={look}>{line}<Icon name="chevron-right" size={12} className="in-chevron" /></summary>{inner}</details> : <div className="in-flow-act"><div className={look}>{line}</div></div>;
}
