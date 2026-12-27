import type { ReactNode } from 'react';

export type InsetProps = { children?: ReactNode };

/** Room around what does not go from edge to edge. */
export function Inset({ children }: InsetProps) { return <div className="in-inset">{children}</div>; }
