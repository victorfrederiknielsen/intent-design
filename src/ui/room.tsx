import type { ReactNode } from 'react';

/** Around a part that asks how wide it is itself, and not the window. What stands in it has --side, the room at its left and right. */
export function Room({ children }: { children?: ReactNode }) {
  return <div data-slot="in-room" className="in-room"><div data-slot="in-room-in" className="in-room-in @container whitespace-normal">{children}</div></div>;
}
