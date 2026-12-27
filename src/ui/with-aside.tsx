import type { ReactNode } from 'react';

export type WithAsideProps = { /** What stands beside it, such as AsideSections. */ aside: ReactNode; /** What the aside is, read out. */ label?: string; children?: ReactNode };

export function WithAside({ aside, label, children }: WithAsideProps) {
  return <div className="in-withaside"><div className="in-withaside-main">{children}</div><aside aria-label={label} className="in-aside">{aside}</aside></div>;
}

export type AsideSectionProps = { title?: ReactNode; children?: ReactNode };

export function AsideSection({ title, children }: AsideSectionProps) {
  return <section className="in-aside-section">{title && <h3>{title}</h3>}{children}</section>;
}
