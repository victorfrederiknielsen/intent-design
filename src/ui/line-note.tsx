import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export type LineNoteProps = { /** `fail` is announced at once, the others when there is a pause, and without one it is only there. */ tone?: 'info' | 'you' | 'fail' | null; /** What you can do about it, such as a TextButton. */ action?: ReactNode; children?: ReactNode };

export function LineNote({ tone, action, children }: LineNoteProps) {
  return <div role={tone === 'fail' ? 'alert' : tone ? 'status' : undefined} className={cx('in-linenote', tone && `in-linenote-${tone}`)}><span>{children}</span>{action}</div>;
}
