import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { follow, type Follow } from '../lib/follow';

export type RowProps = { title: ReactNode; /** Beside the title. */ meta?: ReactNode; /** A Status. */ status?: ReactNode; /** What it asks or says. */ reason?: ReactNode; /** The reason is what went wrong. */ failed?: boolean; age?: ReactNode; /** It is the one you look at. */ current?: boolean; href?: string; onClick?: Follow };

export function Row({ title, meta, status, reason, failed, age, current, href, onClick }: RowProps) {
  return <a {...follow({ href }, onClick)} aria-current={current ? 'true' : undefined} className="in-row">
    <span className="in-row-main"><span className="in-row-title">{title}</span>{meta && <span className="in-row-meta">{meta}</span>}</span>
    {status && <span className="in-row-status">{status}</span>}{reason && <span className={cx('in-row-reason', failed && 'is-fail')}>{reason}</span>}{age && <span className="in-row-age">{age}</span>}
  </a>;
}
