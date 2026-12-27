import { useMemo, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { build } from './written';

// registry: .in-md :where(a, h2, h3, h4, p, ul, ol, li, strong, em, del, code, pre, blockquote, hr, thead, tbody, tr, th, td)
export type MarkdownProps = { /** Made from Markdown by the app. Nothing in it is trusted. */ html?: string | null; /** Smaller, for a part of a page. */ size?: 'block' | null; /** Without `html`: what is written in the app itself. */ children?: ReactNode };

export function Markdown({ html, size, children }: MarkdownProps) {
  const made = useMemo(() => html ? Array.from(new DOMParser().parseFromString(html, 'text/html').body.childNodes, build) : null, [html]);
  return <div className={cx('in-md', size === 'block' && 'in-md-block')}>{made || children}</div>;
}
