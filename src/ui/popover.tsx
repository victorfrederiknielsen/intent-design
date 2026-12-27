import { cloneElement, useId, useRef, useState, type ButtonHTMLAttributes, type FocusEvent, type KeyboardEvent, type MouseEvent, type ReactElement, type ReactNode } from 'react';
import { TOP, usePlaced, type Placed } from '../lib/placed';

export type Trigger = ReactElement<ButtonHTMLAttributes<HTMLButtonElement>>;

export type PopoverProps = {
  label: string;
  /** A Button or IconButton. Without one it is drawn in place, as a sample. */
  trigger?: Trigger;
  align?: 'start' | 'end';
  children?: ReactNode;
};

function PopoverBox({ id, label, children, ...placed }: Placed & { id: string; label: string; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null), { button, close } = placed;
  usePlaced(ref, placed, () => { const box = ref.current!; (box.querySelector<HTMLElement>('button, a[href], input, textarea, select') || box).focus(); });
  function key(e: KeyboardEvent) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); button.focus(); close(); } }
  // The way out goes back to the page, not to its end, where the top layer stands.
  function leave(e: FocusEvent) { if (e.relatedTarget && !ref.current!.contains(e.relatedTarget as Node) && e.relatedTarget !== button) close(); }
  return <div ref={ref} id={id} role="dialog" aria-label={label} {...TOP} tabIndex={-1} className="in-menu in-popover" onKeyDown={key} onBlur={leave}>{children}</div>;
}

/** A few words and one thing to do, beside the button that opens it. */
export function Popover({ label, trigger, align, children }: PopoverProps) {
  const [open, set] = useState(false), id = useId(), wrap = useRef<HTMLSpanElement>(null);
  if (!trigger) return <div role="group" aria-label={label} className="in-menu in-popover">{children}</div>;
  function press(e: MouseEvent<HTMLButtonElement>) { trigger!.props.onClick?.(e); if (open) e.currentTarget.focus(); set(!open); }
  return <span ref={wrap} className="in-menu-anchor">
    {cloneElement(trigger, { 'aria-haspopup': 'dialog', 'aria-expanded': open, 'aria-controls': open ? id : undefined, onClick: press })}
    {open && <PopoverBox id={id} label={label} align={align} button={wrap.current!.querySelector<HTMLElement>('button, a')!} close={() => set(false)}>{children}</PopoverBox>}
  </span>;
}
