import { cloneElement, useId, useRef, useState, type ButtonHTMLAttributes, type FocusEvent, type KeyboardEvent, type MouseEvent, type ReactElement, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { TOP, usePlaced, type Align, type Placed } from '../lib/placed';
import { ANCHOR, MENU, OVER } from './menu';

export type Trigger = ReactElement<ButtonHTMLAttributes<HTMLButtonElement>>;

export type PopoverProps = {
  label: string;
  /** A Button or IconButton. Without one it is drawn in place, as a sample. */
  trigger?: Trigger;
  /** `beside` is for a button at the bottom of a sidebar. */
  align?: Align;
  /** Of what opens. */
  className?: string;
  children?: ReactNode;
};

// own measure w-[calc(var(--unit)*64)]: a few words read well in it, and it still stands beside its button.
const BOX = 'in-popover w-[calc(var(--unit)*64)] max-w-full p-in-3 [&>*+*]:mt-in-2';

function PopoverBox({ id, label, className, children, ...placed }: Placed & { id: string; label: string; className?: string; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null), { button, close } = placed;
  usePlaced(ref, placed, () => { const box = ref.current!; (box.querySelector<HTMLElement>('button, a[href], input, textarea, select') || box).focus(); });
  function key(e: KeyboardEvent) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); button.focus(); close(); } }
  // The way out goes back to the page, not to its end, where the top layer stands.
  function leave(e: FocusEvent) { if (e.relatedTarget && !ref.current!.contains(e.relatedTarget as Node) && e.relatedTarget !== button) close(); }
  return <div ref={ref} id={id} role="dialog" aria-label={label} {...TOP} tabIndex={-1} data-slot="in-popover" className={cx(MENU.box, OVER, BOX, className)} onKeyDown={key} onBlur={leave}>{children}</div>;
}

/** A few words and one thing to do, beside the button that opens it. */
export function Popover({ label, trigger, align, className, children }: PopoverProps) {
  const [open, set] = useState(false), id = useId(), wrap = useRef<HTMLSpanElement>(null);
  if (!trigger) return <div role="group" aria-label={label} data-slot="in-popover" className={cx(MENU.box, BOX, className)}>{children}</div>;
  function press(e: MouseEvent<HTMLButtonElement>) { trigger!.props.onClick?.(e); if (open) e.currentTarget.focus(); set(!open); }
  return <span ref={wrap} data-slot="in-menu-anchor" className={ANCHOR}>
    {cloneElement(trigger, { 'aria-haspopup': 'dialog', 'aria-expanded': open, 'aria-controls': open ? id : undefined, onClick: press })}
    {open && <PopoverBox id={id} label={label} align={align} className={className} button={wrap.current!.querySelector<HTMLElement>('button, a')!} close={() => set(false)}>{children}</PopoverBox>}
  </span>;
}
