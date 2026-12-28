import type { ReactNode } from 'react';

export type Message = { id?: string | number; who: ReactNode; when?: ReactNode; text: ReactNode; /** You said it. */ mine?: boolean; /** What it is about, such as a link. */ about?: ReactNode };
export type TalkProps = { messages: readonly Message[]; label?: string };

/** What was said, oldest first. */
export function Talk({ messages, label }: TalkProps) {
  return <ol className="in-talk" aria-label={label || 'Conversation'}>{messages.map((m, i) => <li key={m.id || i} className={m.mine ? 'is-mine' : undefined}>
    <div className="in-talk-head"><strong>{m.who}</strong><span data-slot="in-row-meta" className="in-row-meta">{m.when}</span></div>{m.about && <div className="in-talk-about">{m.about}</div>}<p>{m.text}</p>
  </li>)}</ol>;
}
