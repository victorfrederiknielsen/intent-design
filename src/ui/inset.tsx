import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export type InsetProps = { className?: string; children?: ReactNode };

// own measure px-[var(--gutter,var(--space-6))]: the sides of what it is in, such as a conversation in the middle of a page, or else those of the page.
const LOOK = 'in-inset px-[var(--gutter,var(--space-6))] pt-in-6 max-md:px-in-4 max-md:pt-in-4';

/** Room around what does not go from edge to edge. */
export function Inset({ className, children }: InsetProps) { return <div data-slot="in-inset" className={cx(LOOK, className)}>{children}</div>; }
