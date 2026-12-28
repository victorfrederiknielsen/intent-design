import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { IconButton } from './button';
import { FITS, FLOATS, Modal } from './modal';

export type DialogProps = {
  title: string;
  /** Without it the dialog is drawn in place, as a sample. */
  open?: boolean | null;
  onClose?: () => void;
  /** The buttons under it. */
  actions?: ReactNode;
  /** It stands at the side of the page, with room to read. */
  side?: boolean;
  /** At the side: what it belongs to. */
  over?: ReactNode;
  className?: string;
  children?: ReactNode;
};

const BOX = 'in-dialog flex flex-col gap-in-3 p-in-6';
// own measure w-[calc(var(--unit)*112)]: a question reads well in it, in a few lines.
const MIDDLE = 'w-[calc(var(--unit)*112)]';
// own measure w-[calc(var(--unit)*140)]: room to read before you answer, with the page still in sight beside it.
const SIDE = 'w-[calc(var(--unit)*140)] pt-in-3';
// From the top of the window to the bottom, so only the line beside the page is left.
const AT_SIDE = 'mr-0 my-0 h-full max-h-none rounded-none border-y-0 border-r-0';

export function Dialog({ title, open, onClose, actions, side, over, className, children }: DialogProps) {
  const look = cx(BOX, side ? SIDE : MIDDLE);
  const inside = <>
    {side && <div data-slot="in-dialog-out" className="-mr-in-2 flex items-center">{over && <span data-slot="in-row-meta" className="in-row-meta ml-0">{over}</span>}<span data-slot="in-spacer" className="in-spacer" /><IconButton icon="x" label="Close" onClick={() => onClose?.()} /></div>}
    <h2 data-slot="in-dialog-title" className={side ? 'text-in-prose-2 font-semibold leading-in-tight' : 'text-in-text font-semibold'}>{title}</h2>
    <div data-slot="in-dialog-body" className={cx('in-dialog-body flex flex-col', side ? 'gap-in-4' : 'gap-in-3 text-in-ink-soft')}>{children}</div>
    {actions && <div data-slot="in-dialog-actions" className="flex justify-end gap-in-2">{actions}</div>}
  </>;
  if (open === undefined) return <div role="dialog" aria-label={title} data-slot="in-dialog" className={cx(FLOATS, look, 'max-w-full', className)}>{inside}</div>;
  return open ? <Modal label={title} onClose={onClose} fields={side} data-slot="in-dialog" className={cx(FLOATS, FITS, look, 'overflow-y-auto', side && AT_SIDE, className)}>{inside}</Modal> : null;
}
