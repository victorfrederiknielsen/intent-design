import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { follow, type Follow } from '../lib/follow';

export type PageHeaderProps = { title: ReactNode; /** The name of the page above this one, and the way to it. */ up?: ReactNode; upHref?: string; onUp?: Follow; /** Stands at the end. */ right?: ReactNode; className?: string; children?: ReactNode };

// own measure min-h-[var(--header-height)]: the header of every page is as high, whatever is in it.
const LOOK = 'in-header flex min-h-[var(--header-height)] items-center gap-in-2 border-b border-in-line px-in-6 max-md:px-in-4';

export function PageHeader({ title, up, upHref, onUp, right, className, children }: PageHeaderProps) {
  return <header data-slot="in-header" className={cx(LOOK, className)}>
    {up ? <><a data-slot="in-crumb" className="whitespace-nowrap text-in-small text-in-ink-soft part-hover:text-in-ink part-hover:underline" {...follow({ href: upHref }, onUp)}>{up}</a><span aria-hidden data-slot="in-slash" className="text-in-edge">/</span><h1 data-slot="in-crumb-title" className="mr-in-2 min-w-0 truncate text-in-small font-semibold">{title}</h1></> : <h1 data-slot="in-title" className="truncate text-in-text font-semibold">{title}</h1>}
    {children}<span data-slot="in-spacer" className="flex-1" />{right}
  </header>;
}
