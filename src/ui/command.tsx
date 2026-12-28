import { useEffect, useRef, useState } from 'react';
import { cx } from '../lib/cx';
import { Icon } from './icon';

export type CommandProps = { /** What is copied. */ children: string; /** For a page, or for a bar or a line. */ size?: 'md' | 'xs' };

/** A command is there to be copied, so the whole of it is one button. */
export function Command({ children, size }: CommandProps) {
  const [said, set] = useState<'' | 'Copied' | 'Not copied'>(''), code = useRef<HTMLElement>(null), timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  function say(v: 'Copied' | 'Not copied') { set(v); clearTimeout(timer.current); timer.current = setTimeout(() => set(''), v === 'Copied' ? 2000 : 6000); }
  function copy() {
    Promise.resolve().then(() => navigator.clipboard.writeText(children)).then(() => say('Copied'), () => { if (code.current) getSelection()?.selectAllChildren(code.current); say('Not copied'); });
  }
  return <>
    <button type="button" data-size={size === 'xs' ? 'xs' : undefined} className={cx('in-command', size === 'xs' && 'is-xs')} aria-label={`Copy ${children}`} title={said === 'Not copied' ? 'It is selected: copy it with your keyboard' : said || 'Copy'} onClick={copy}><code ref={code}>{children}</code><span className="in-command-do"><Icon name={said === 'Copied' ? 'check' : said ? 'x' : 'copy'} size={size === 'xs' ? 14 : 16} />{said === 'Not copied' && said}</span></button>
    <span role="status" data-slot="in-heard" className="in-heard">{said === 'Not copied' ? 'Not copied. It is selected: copy it with your keyboard.' : said}</span>
  </>;
}
