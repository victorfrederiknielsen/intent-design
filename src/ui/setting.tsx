import type { ReactNode } from 'react';
import { Switch, type SwitchProps } from './switch';

export type SettingProps = Omit<SwitchProps, 'children'> & {
  title: string;
  /** What it does. */
  text?: ReactNode;
  /** What more there is to know. */
  meta?: ReactNode;
};

/** Something you turn on or off, with what it is. */
export function Setting({ title, text, meta, ...rest }: SettingProps) {
  return (
    <div className="in-setting">
      <div className="in-setting-words"><strong>{title}</strong>{text && <p>{text}</p>}{meta && <span className="in-row-meta">{meta}</span>}</div>
      <Switch {...rest}><span className="in-heard">{title}</span></Switch>
    </div>
  );
}
