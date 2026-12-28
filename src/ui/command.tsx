import { useEffect, useRef, useState } from 'react';
import { cx } from '../lib/cx';
import { Icon } from './icon';

export type CommandProps = { /** What is copied. */ children: string; /** For a page, or for a bar or a line. */ size?: 'md' | 'xs'; className?: string };

// It is raised, rises to the pointer and sinks when pressed, as a Button does.
const LOOK = 'in-command group/command inline-flex max-w-full items-stretch rounded-in-md border border-in-raised-edge bg-in-raised shadow-in-raise transition-[background-color,box-shadow,transform] duration-in-fast ease-[ease] part-hover:bg-in-raised-over part-can-hover:part-hover:shadow-in-lift part-can-hover:part-hover:transform-[translateY(calc(-1*var(--lift)))] part-active:[box-shadow:none] part-active:transform-[translateY(var(--lift))]';
const CODE = 'min-w-0 self-center font-in-mono font-normal leading-in-normal wrap-anywhere select-text';
const DO = 'in-command-do flex shrink-0 items-center font-medium whitespace-nowrap text-in-ink-soft group-part-hover/command:text-in-ink';

/** A command is there to be copied, so the whole of it is one button. */
export function Command({ children, size, className }: CommandProps) {
  const small = size === 'xs', [said, set] = useState<'' | 'Copied' | 'Not copied'>(''), code = useRef<HTMLElement>(null), timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  function say(v: 'Copied' | 'Not copied') { set(v); clearTimeout(timer.current); timer.current = setTimeout(() => set(''), v === 'Copied' ? 2000 : 6000); }
  function copy() {
    Promise.resolve().then(() => navigator.clipboard.writeText(children)).then(() => say('Copied'), () => { if (code.current) getSelection()?.selectAllChildren(code.current); say('Not copied'); });
  }
  return <>
    <button type="button" data-slot="in-command" data-size={small ? 'xs' : undefined} className={cx(LOOK, small ? 'min-h-in-control-xs' : 'min-h-in-control', className)} aria-label={`Copy ${children}`} title={said === 'Not copied' ? 'It is selected: copy it with your keyboard' : said || 'Copy'} onClick={copy}><code ref={code} data-slot="in-command-code" className={cx(small ? 'px-in-2 py-in-0.5 text-in-tiny' : 'px-in-3 py-in-1 text-in-text', CODE)}>{children}</code><span data-slot="in-command-do" className={cx(DO, small ? 'gap-in-1 pr-in-2 text-in-tiny' : 'gap-in-2 pr-in-3 text-in-small')}><Icon name={said === 'Copied' ? 'check' : said ? 'x' : 'copy'} size={small ? 14 : 16} />{said === 'Not copied' && said}</span></button>
    <span role="status" data-slot="in-heard" className="in-heard sr-only">{said === 'Not copied' ? 'Not copied. It is selected: copy it with your keyboard.' : said}</span>
  </>;
}
