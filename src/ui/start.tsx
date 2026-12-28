import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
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
  className?: string;
};

// One column in the middle, a little above the middle of the screen.
// own measure w-[min(100%_-_var(--space-6)*2,calc(var(--unit)*170))]: as wide as a text you write, with the sides of the page beside it.
// own measure pt-[14vh]: a share of the screen, so that the question stands where you look first.
const LOOK = 'in-start mx-auto grid w-[min(100%_-_var(--space-6)*2,calc(var(--unit)*170))] gap-in-4 pt-[14vh] pb-in-12 [&>*]:min-w-0';
// own measure flex-[1_1_calc(var(--unit)*60)]: a sentence still reads well at this width, so with less room the button goes under it.
const WORDS = 'min-w-0 flex-[1_1_calc(var(--unit)*60)] wrap-anywhere';

/** Where something begins with your own words. */
export function Start({ title, children, text, groups, className }: StartProps) {
  return <div data-slot="in-start" className={cx(LOOK, className)}><h2 data-slot="in-start-title" className="text-in-prose-1 font-semibold leading-in-tight text-balance">{title}</h2>{children}{text && <p data-slot="in-start-text" className="in-start-text text-in-ink-soft">{text}</p>}
    {(groups || []).map((g) => g && g.items.length > 0 && <section key={g.title} data-slot="in-start-group" className="in-start-group mt-in-6"><h3 data-slot="in-start-name" className="pb-in-2 text-in-small font-semibold">{g.title}</h3><ul data-slot="in-start-list" className="border-b border-in-line">{g.items.map((x, i) => <li key={x.id || i} data-slot="in-start-item" className="flex flex-wrap items-center gap-x-in-3 gap-y-in-2 border-t border-in-line py-in-3"><span data-slot="in-start-words" className={WORDS}>{x.text}</span>{x.action}</li>)}</ul></section>)}
  </div>;
}

export type UnreadProps = { url?: string | null; title: string; text?: ReactNode; action?: ReactNode; className?: string; /** The field for its words. */ children?: ReactNode };

/** A page that cannot be read from here. Its words can still come along. */
export function Unread({ url, title, text, action, className, children }: UnreadProps) {
  return <section aria-label={title} data-slot="in-unread" className={cx('in-unread grid gap-in-3 border border-in-line bg-in-ground p-in-4', className)}><div data-slot="in-unread-head" className="in-unread-head flex items-center gap-in-2"><Place url={url} /><strong data-slot="in-unread-title">{title}</strong><span data-slot="in-spacer" className="in-spacer" />{action}</div>{text && <p data-slot="in-unread-text" className="text-in-ink-soft">{text}</p>}{children}</section>;
}
