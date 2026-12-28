import { useMemo, type ReactNode } from 'react';
import { useBrowser } from '../lib/browser';
import { cx } from '../lib/cx';
import { build } from './written';

// registry: .in-md :where(:is(a, h2, h3, h4, p, ul, ol, li, strong, em, del, code, pre, blockquote, hr, thead, tbody, tr, th, td):not([class]))
export type MarkdownProps = { /** Made from Markdown by the app. Nothing in it is trusted. */ html?: string | null; /** Does nothing any more, as there is one size for what you read. It stays so that an app that gives it still builds. */ size?: 'block' | null; className?: string; /** Without `html`: what is written in the app itself. */ children?: ReactNode };

/** The classes of a text that you read, for Markdown and for Document. What is in it has no classes, as it comes from text: that look is in markdown.css. Each element needs its own data-slot too. */
// own measure max-w-[var(--measure)]: how long a line may be to read well.
export const MD = 'in-md max-w-[var(--measure)] font-in-read text-in-prose leading-in-wide text-in-ink wrap-anywhere';

export function Markdown({ html, className, children }: MarkdownProps) {
  // Only a browser can read html, so a server sends the room for it without the words.
  const page = useBrowser(), made = useMemo(() => html && page ? Array.from(new DOMParser().parseFromString(html, 'text/html').body.childNodes, build) : null, [html, page]);
  return <div data-slot="in-md" className={cx(MD, className)}>{made || children}</div>;
}
