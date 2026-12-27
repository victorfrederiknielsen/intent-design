import type { ReactNode } from 'react';
import { follow, type Follow } from '../lib/follow';

export type PageHeaderProps = { title: ReactNode; /** The name of the page above this one, and the way to it. */ up?: ReactNode; upHref?: string; onUp?: Follow; /** Stands at the end. */ right?: ReactNode; children?: ReactNode };

export function PageHeader({ title, up, upHref, onUp, right, children }: PageHeaderProps) {
  return <header className="in-header">
    {up ? <><a className="in-crumb" {...follow({ href: upHref }, onUp)}>{up}</a><span aria-hidden className="in-slash">/</span><h1 className="in-crumb-title">{title}</h1></> : <h1 className="in-title">{title}</h1>}
    {children}<span className="in-spacer" />{right}
  </header>;
}
