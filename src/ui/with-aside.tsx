import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export type WithAsideProps = { /** What stands beside it, such as AsideSections. */ aside: ReactNode; /** What the aside is, read out. */ label?: string; className?: string; children?: ReactNode };

// own measure flex-[999_1_calc(var(--unit)*130)]: with less than this beside the aside, that goes below. It takes nearly all that is left.
const MAIN = 'in-withaside-main flex min-w-0 flex-[999_1_calc(var(--unit)*130)] flex-col';
// How it finds out whether it stands beside or below is in with-aside.css.
// own measure flex-[1_1_calc(var(--unit)*75)]: a name and a value fit in it, and below it is as wide as the page.
const ASIDE = 'in-aside min-w-0 flex-[1_1_calc(var(--unit)*75)] text-in-small';

export function WithAside({ aside, label, className, children }: WithAsideProps) {
  return <div data-slot="in-withaside" className={cx('in-withaside flex flex-1 flex-wrap content-stretch', className)}><div data-slot="in-withaside-main" className={MAIN}>{children}</div><aside aria-label={label} data-slot="in-aside" className={ASIDE}>{aside}</aside></div>;
}

export type AsideSectionProps = { title?: ReactNode; className?: string; children?: ReactNode };

export function AsideSection({ title, className, children }: AsideSectionProps) {
  return <section data-slot="in-aside-section" className={cx('in-aside-section flex flex-col gap-in-2 border-b border-in-line px-in-6 py-in-3 max-md:px-in-4', className)}>{title && <h3 data-slot="in-aside-title" className="text-in-small font-semibold">{title}</h3>}{children}</section>;
}
