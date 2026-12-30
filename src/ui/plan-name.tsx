import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export type PlanNameProps = {
  /** Such as Stack #12. Without one only `about` stands there. */
  title?: ReactNode;
  /** The heading that the title is, among those of the page. */
  level?: 2 | 3 | 4;
  /** Quiet words after it, such as the repository. */
  about?: ReactNode;
  /** It has the ground of what waits for you, as the rows below it. */
  asks?: boolean;
  /** What you press, at the end: one Button of the size xs. */
  children?: ReactNode;
  className?: string;
};

// own measure min-h-[calc(var(--control-xs)+var(--space-4))]: a button and the room around it, also when there is none, so nothing below it moves when one comes or goes.
const ROW = 'in-plan-name flex min-h-[calc(var(--control-xs)+var(--space-4))] items-center gap-in-3 px-in-6 text-in-text max-md:px-in-4';
// One line, which ends in dots where there is no room. What is cut off begins further out, so the focus ring of a link in it is whole.
const WORDS = '-m-in-1 min-w-0 flex-1 truncate p-in-1';

/** The name of the rows below it, such as those of a stack, with what you can do with all of them. */
export function PlanName({ title, level = 2, about, asks, children, className }: PlanNameProps) {
  const Heading = `h${level}` as 'h2', whole = [title, about].filter(Boolean);
  return <div data-slot="in-plan-name" className={cx(ROW, asks && 'is-asking bg-in-asks-ground', className)}>
    <div data-slot="in-plan-name-words" className={WORDS} title={whole.every((x) => typeof x === 'string') ? whole.join(' ') || undefined : undefined}>{title && <Heading data-slot="in-plan-name-title" className="inline text-in-small font-semibold">{title}</Heading>}{title && about ? ' ' : null}{about && <span data-slot="in-plan-name-about" className={cx('text-in-ink-soft', title && 'ml-in-1')}>{about}</span>}</div>
    {children && <div data-slot="in-plan-name-end" className="flex shrink-0 items-center gap-in-2">{children}</div>}
  </div>;
}
