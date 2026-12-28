import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { IconButton } from './button';
import { Modal } from './modal';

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
  children?: ReactNode;
};

export function Dialog({ title, open, onClose, actions, side, over, children }: DialogProps) {
  const look = cx('in-dialog', side && 'is-side');
  const inside = <>
    {side && <div className="in-dialog-out">{over && <span data-slot="in-row-meta" className="in-row-meta">{over}</span>}<span data-slot="in-spacer" className="in-spacer" /><IconButton icon="x" label="Close" onClick={() => onClose?.()} /></div>}
    <h2>{title}</h2>
    <div className="in-dialog-body">{children}</div>
    {actions && <div className="in-dialog-actions">{actions}</div>}
  </>;
  if (open === undefined) return <div role="dialog" aria-label={title} className={look}>{inside}</div>;
  return open ? <Modal label={title} onClose={onClose} fields={side} className={look}>{inside}</Modal> : null;
}
