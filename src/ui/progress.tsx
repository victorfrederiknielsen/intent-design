import { cx } from '../lib/cx';

export type ProgressProps = { done: number; total: number; /** Read out. */ label?: string };

export function Progress({ done, total, label }: ProgressProps) {
  const width = total > 0 ? Math.min(100, Math.round(done / total * 100)) : 0;
  return <span className="in-progress">
    <span role="progressbar" aria-label={label || 'Progress'} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} className="in-progress-track"><span className={cx('in-progress-bar', done >= total && 'is-done')} style={{ width: `${width}%` }} /></span>
    <span className="in-progress-text">{`${done} of ${total}`}</span>
  </span>;
}
