import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { IconName } from '../lib/icons';
import { Icon } from './icon';

// Tools where a text may be kept. The address alone says which: nothing is asked of them. The marks are from Simple Icons.
const PLACES = [
  { name: 'Linear', host: 'linear.app', d: 'M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z' },
  { name: 'GitHub', host: 'github.com', d: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12' }
];

export type PlaceFound = { name: string; /** The path of its mark, or null when it has none here. */ mark: string | null };

/** The name and mark of an address, or null when it is not a page on the web. */
export function placeOf(url: string | null | undefined): PlaceFound | null {
  let u: URL;
  try { u = new URL(url!); } catch { return null; }
  if (!/^https?:$/.test(u.protocol)) return null;
  const host = u.hostname.toLowerCase(), known = PLACES.find((x) => host === x.host || host.endsWith(`.${x.host}`));
  return { name: known ? known.name : host, mark: known ? known.d : null };
}

/** A mark, or an icon for what has none. label: its name, when no word beside it says the same. */
export function markOf(at: PlaceFound, { size = 16, label, slot, icon, className }: { size?: number; label?: string; slot: string; icon: IconName; className?: string }) {
  if (!at.mark) return <Icon name={icon} size={size} label={label} className={className} />;
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" data-slot={slot} className={cx('in-icon block shrink-0', slot, className)} aria-hidden={label ? undefined : true} role={label ? 'img' : undefined} aria-label={label}>{label && <title>{label}</title>}<path d={at.mark} /></svg>;
}
const placeMark = (at: PlaceFound, size?: number, label?: string, className?: string) => markOf(at, { size, label, slot: 'in-place', icon: 'link-2', className });

export type PlaceProps = { url: string | null | undefined; size?: number };

/** Only the mark of where something is kept. */
export function Place({ url, size }: PlaceProps) {
  const at = placeOf(url);
  return at && placeMark(at, size, `Kept in ${at.name}`);
}

/** The classes of a link with a mark of 14 in front, for Source and AgentLink. The link has data-slot="in-source" and its words "in-source-word". The words stand on the line of the sentence that the link is in, and the mark in their middle. */
export const SOURCE = {
  small: 'in-source group/source inline-flex items-baseline is-small gap-in-1 whitespace-nowrap text-in-small font-normal text-in-ink [&:where(strong>*)]:font-semibold',
  mark: 'self-center',
  word: 'underline underline-offset-3 group-part-hover/source:decoration-2',
};

export type SourceProps = { url: string | null | undefined; title?: string; /** Words instead of “Open in GitHub”, such as web#412. Then it is small enough for the end of a line. */ className?: string; children?: ReactNode };

/** The way to where something is kept. */
export function Source({ url, title, className, children }: SourceProps) {
  const at = placeOf(url);
  return at && <a data-slot="in-source" className={cx(children ? SOURCE.small : 'in-source group/source inline-flex items-center gap-in-2 font-medium', className)} href={url!} title={title} target="_blank" rel="noopener noreferrer">{children ? placeMark(at, 14, undefined, SOURCE.mark) : placeMark(at)}<span data-slot="in-source-word" className={SOURCE.word}>{children || `Open in ${at.name}`}</span></a>;
}
