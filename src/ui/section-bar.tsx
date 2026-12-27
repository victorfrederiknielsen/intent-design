import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export type SectionBarProps = { title: ReactNode; count?: ReactNode; /** Stands at the end. */ right?: ReactNode; className?: string; children?: ReactNode };

export function SectionBar({ title, count, right, className, children }: SectionBarProps) {
  return <div className={cx('in-bar', className)}>
    <h2 className="in-bar-title">{title}{count !== undefined && <span className="in-bar-count">{count}</span>}</h2>{children}
    {right !== undefined && <><span className="in-spacer" /><span className="in-bar-right">{right}</span></>}
  </div>;
}
