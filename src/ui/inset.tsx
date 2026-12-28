import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export type InsetProps = { className?: string; children?: ReactNode };

/** Room around what does not go from edge to edge. */
export function Inset({ className, children }: InsetProps) { return <div data-slot="in-inset" className={cx('in-inset px-in-6 pt-in-6 max-md:px-in-4 max-md:pt-in-4', className)}>{children}</div>; }
