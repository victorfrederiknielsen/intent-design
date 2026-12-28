import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export type Message = { id?: string | number; who: ReactNode; when?: ReactNode; text: ReactNode; /** You said it. */ mine?: boolean; /** What it is about, such as a link. */ about?: ReactNode };
export type TalkProps = { messages: readonly Message[]; label?: string; /** Of the list. Each message is `[&>li]:`. */ className?: string };

/** The classes of who says something, when, and what about, for Talk and for Flow. Each element needs its own data-slot too. */
export const TALK = {
  head: 'in-talk-head flex items-baseline gap-in-2 text-in-small',
  who: 'font-semibold',
  when: 'in-row-meta ml-0 text-in-tiny font-normal text-in-ink-soft',
  about: 'in-talk-about text-in-small text-in-ink-soft',
};
// own measure px-[var(--gutter,var(--space-6))]: the sides of what it is in, such as a conversation in the middle of a page, or else those of the page.
const MESSAGE = 'flex flex-col gap-in-1 border-b border-in-line px-[var(--gutter,var(--space-6))] py-in-3';
// own measure max-w-[var(--measure)]: how long a line may be to read well.
const WORDS = 'max-w-[var(--measure)] text-in-text whitespace-pre-wrap wrap-anywhere';

/** What was said, oldest first. */
export function Talk({ messages, label, className }: TalkProps) {
  return <ol aria-label={label || 'Conversation'} data-slot="in-talk" className={cx('in-talk', className)}>{messages.map((m, i) => <li key={m.id || i} data-slot="in-talk-message" data-mine={m.mine || undefined} className={cx(MESSAGE, m.mine && 'bg-in-band')}>
    <div data-slot="in-talk-head" className={TALK.head}><strong data-slot="in-talk-who" className={TALK.who}>{m.who}</strong><span data-slot="in-row-meta" className={TALK.when}>{m.when}</span></div>{m.about && <div data-slot="in-talk-about" className={TALK.about}>{m.about}</div>}<p data-slot="in-talk-text" className={WORDS}>{m.text}</p>
  </li>)}</ol>;
}
