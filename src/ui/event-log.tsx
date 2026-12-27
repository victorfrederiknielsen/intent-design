import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import type { IconName } from '../lib/icons';
import { Icon } from './icon';

export type LogEvent = { /** When, as text. */ at?: ReactNode; icon?: IconName; tone?: 'running' | 'you' | 'fail'; text?: ReactNode; code?: ReactNode; /** Stands at the end. */ end?: ReactNode; divider?: undefined };
export type EventLogProps = { events: readonly (LogEvent | { /** Words between two events, such as a day. */ divider: ReactNode })[]; label?: string };

export function EventLog({ events, label }: EventLogProps) {
  return <ol className="in-log" aria-label={label || 'Events'}>{events.map((e, i) => e.divider ? <li key={i} className="in-log-divider"><span>{e.divider}</span></li> : row(e as LogEvent, i))}</ol>;
}
function row(e: LogEvent, i: number) {
  return <li key={i} className={cx('in-log-row', e.tone && `in-log-${e.tone}`)}><time>{e.at}</time><Icon name={e.icon || 'circle'} size={14} /><span className="in-log-text">{e.text}{e.code && <code>{e.code}</code>}</span><span className="in-log-end">{e.end}</span></li>;
}
