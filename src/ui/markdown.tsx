import { useMemo, type ReactNode } from 'react';
import { useBrowser } from '../lib/browser';
import { cx } from '../lib/cx';
import { build } from './written';

// registry: .in-md :where(:is(a, h2, h3, h4, p, ul, ol, li, strong, em, del, code, pre, blockquote, hr, thead, tbody, tr, th, td):not([class]))
export type MarkdownProps = { /** Made from Markdown by the app. Nothing in it is trusted. */ html?: string | null; /** Smaller, for a part of a page. */ size?: 'block' | null; /** Without `html`: what is written in the app itself. */ children?: ReactNode };

export function Markdown({ html, size, children }: MarkdownProps) {
  // Only a browser can read html, so a server sends the room for it without the words.
  const page = useBrowser(), made = useMemo(() => html && page ? Array.from(new DOMParser().parseFromString(html, 'text/html').body.childNodes, build) : null, [html, page]);
  return <div className={cx('in-md', size === 'block' && 'in-md-block')}>{made || children}</div>;
}
