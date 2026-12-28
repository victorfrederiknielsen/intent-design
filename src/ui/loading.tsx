import type { ReactNode } from 'react';
import { useLate, type Moment } from '../lib/time';
import { Working } from './working';

export type LoadingProps = { /** Counts how long, for what can take more than a few seconds. */ since?: Moment | null; /** Shows it at once, not after a second. */ now?: boolean; /** Instead of “Loading”. */ children?: ReactNode };

/** The page itself waits for something. It shows after a second, so what is quick never blinks. */
export function Loading({ since, now, children }: LoadingProps) {
  const late = useLate(true);
  return <div role="status" data-slot="in-loading" className="in-loading flex items-center gap-in-2 text-in-small text-in-ink-soft">{(late || now) && <><Working since={since} />{children || 'Loading'}</>}</div>;
}
