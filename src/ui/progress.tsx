import { cx } from '../lib/cx';

export type ProgressProps = { done: number; total: number; /** Read out. */ label?: string; className?: string };

// own measure w-[calc(var(--unit)*16)]: short enough for a row, and an eighth of it can still be seen.
const TRACK = 'in-progress-track h-in-2 w-[calc(var(--unit)*16)] overflow-hidden bg-in-fill';

export function Progress({ done, total, label, className }: ProgressProps) {
  const width = total > 0 ? Math.min(100, Math.round(done / total * 100)) : 0;
  return <span data-slot="in-progress" className={cx('in-progress inline-flex items-center gap-in-2', className)}>
    <span role="progressbar" aria-label={label || 'Progress'} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} data-slot="in-progress-track" className={TRACK}><span data-slot="in-progress-bar" className={cx('in-progress-bar block h-full', done >= total ? 'bg-in-ink-faint' : 'bg-in-active')} style={{ width: `${width}%` }} /></span>
    <span data-slot="in-progress-text" className="in-progress-text text-in-small whitespace-nowrap text-in-ink-soft tabular-nums">{`${done} of ${total}`}</span>
  </span>;
}
