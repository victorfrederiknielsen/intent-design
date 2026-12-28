import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { cx } from '../lib/cx';

export type ModalProps = {
  label: string;
  onClose?: () => void;
  /** Another place for the focus to go back to. */
  back?: () => HTMLElement | null | undefined;
  /** Also closes when you press beside it. */
  loose?: boolean;
  /** The focus starts in the first field. */
  fields?: boolean;
  /** The name of the part that it is, so that an installed copy puts it back first. */
  'data-slot'?: string;
  className?: string;
  children?: ReactNode;
};

/** The ground of what floats over everything else, for Dialog, Palette and LargePicture. */
export const FLOATS = 'rounded-in-md border border-in-line bg-in-ground shadow-in-lg';
/** What lies over the page is never larger than the window, with a little of the page around it. */
// own measure max-w-[calc(100%-2*var(--space-4))]: the window, with the page beside it.
// own measure max-h-[calc(100%-2*var(--space-4))]: the window, with the page above and below.
export const FITS = 'max-w-[calc(100%-2*var(--space-4))] max-h-[calc(100%-2*var(--space-4))]';
// In the middle, which the reset of a page can take away.
const LOOK = 'm-auto text-in-ink backdrop:bg-in-veil';

/** The browser's own modal: the page behind cannot be reached, and the focus goes back where it was. */
export function Modal({ label, onClose, back: other, loose, fields, 'data-slot': slot = 'in-modal', className, children }: ModalProps) {
  // Where you were is read before anything is drawn: a field with autoFocus has the focus before the effect runs.
  const ref = useRef<HTMLDialogElement>(null), close = useRef(onClose), [from] = useState(() => document.activeElement as HTMLElement | null);
  close.current = onClose;
  useLayoutEffect(() => {
    const el = ref.current!;
    let leaving = false, began = false;
    const ask = () => close.current?.();
    // The app decides whether it closes, so its state and the screen stay the same.
    function cancel(e: Event) { if (e.target === el) { e.preventDefault(); ask(); } }
    // In strict mode it closes and opens again at once, and hears of the first only when it is open.
    function closed(e: Event) { if (e.target === el && !leaving && !el.open) ask(); }
    function tab(e: KeyboardEvent) {
      if (e.key !== 'Tab' || e.defaultPrevented) return;
      const all = [...el.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea, summary, [tabindex]')].filter((n) => !(n as HTMLButtonElement).disabled && n.tabIndex >= 0 && n.getClientRects().length);
      const first = all[0], last = all[all.length - 1];
      if (!first || !last) return e.preventDefault();
      const at = document.activeElement;
      if (at === (e.shiftKey ? first : last) || !el.contains(at) || at === el) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
    }
    function beside(e: MouseEvent) { const b = el.getBoundingClientRect(); return e.target === el && (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom); }
    // Both ends of the press, so that selecting text out of the box does not close it.
    function down(e: MouseEvent) { began = beside(e); }
    function press(e: MouseEvent) { if (loose && began && beside(e)) ask(); }
    el.addEventListener('cancel', cancel); el.addEventListener('close', closed); el.addEventListener('keydown', tab); el.addEventListener('pointerdown', down); el.addEventListener('click', press);
    el.showModal();
    // At the side the way out comes first, so the focus goes on to what you came to fill in.
    if (fields) el.querySelector<HTMLElement>('input, textarea, select')?.focus();
    return () => {
      leaving = true; if (el.open) el.close();
      el.removeEventListener('cancel', cancel); el.removeEventListener('close', closed); el.removeEventListener('keydown', tab); el.removeEventListener('pointerdown', down); el.removeEventListener('click', press);
      const to = other?.() || from;
      if (to && to.isConnected && to !== document.body) to.focus();
    };
  }, []);
  return <dialog ref={ref} aria-label={label} data-slot={slot} className={cx(LOOK, className)}>{children}</dialog>;
}
