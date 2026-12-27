import type { MouseEvent } from 'react';

export type Follow = (e: MouseEvent<HTMLAnchorElement>) => void;

/** What a link takes. Without an address it does nothing but call back. */
export function follow(to: { href?: string }, call?: Follow) {
  return { href: to.href || '#', onClick: (e: MouseEvent<HTMLAnchorElement>) => { if (!to.href) e.preventDefault(); call?.(e); } };
}
