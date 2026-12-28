import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Switch, type SwitchProps } from './switch';

export type SettingProps = Omit<SwitchProps, 'children'> & {
  title: string;
  /** What it does. */
  text?: ReactNode;
  /** What more there is to know. */
  meta?: ReactNode;
};

// own measure flex-[0_1_calc(var(--unit)*160)]: a sentence that reads well, and on a wide page the switch stays near its words.
const WORDS = 'min-w-0 flex-[0_1_calc(var(--unit)*160)]';

/** Something you turn on or off, with what it is. */
export function Setting({ title, text, meta, className, ...rest }: SettingProps) {
  return (
    <div data-slot="in-setting" className={cx('in-setting flex items-start gap-in-6 border-b border-in-line px-in-6 py-in-3 max-md:px-in-4', className)}>
      <div data-slot="in-setting-words" className={WORDS}><strong data-slot="in-setting-title" className="text-in-text font-semibold">{title}</strong>{text && <p data-slot="in-setting-text" className="text-in-ink-soft">{text}</p>}{meta && <span data-slot="in-setting-meta" className="text-in-tiny font-normal text-in-ink-soft">{meta}</span>}</div>
      <Switch {...rest}><span data-slot="in-heard" className="in-heard sr-only">{title}</span></Switch>
    </div>
  );
}
