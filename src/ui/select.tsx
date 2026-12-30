import type { SelectHTMLAttributes } from 'react';
import { choice, type Choice } from '../lib/choice';
import { cx } from '../lib/cx';
import { Icon } from './icon';

export type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children' | 'className' | 'size'> & {
  label: string;
  options: readonly Choice[];
  /** For a page, for a header, a bar or a line, or for a thin bar: as high as a Button of that size. */
  size?: 'md' | 'sm' | 'xs';
  /** Only its words, for inside something that is raised itself. */
  quiet?: boolean;
  /** Of the whole control, with its ground, its edge and its width. */
  className?: string;
};

// What you press is raised, as a Button is. When it is disabled it fades, as a Button does, and nothing here moves or changes. Only the browser knows that, as a fieldset around it can say so too.
const RAISED = 'border-in-raised-edge bg-in-raised shadow-in-raise transition-[background-color,box-shadow,transform] duration-in-fast ease-[ease] [&:where(:has(:disabled))]:[box-shadow:none] [&:where(:not(:has(:disabled)))]:part-hover:bg-[light-dark(var(--raised),var(--raised-over))] part-can-hover:[&:where(:not(:has(:disabled)))]:part-hover:shadow-in-lift part-can-hover:[&:where(:not(:has(:disabled)))]:part-hover:transform-[translateY(calc(-1*var(--lift)))] [&:where(:not(:has(:disabled)))]:part-active:[box-shadow:none] [&:where(:not(:has(:disabled)))]:part-active:transform-[translateY(var(--lift))]';
const QUIET = 'border-transparent bg-transparent [&:where(:not(:has(:disabled)))]:part-hover:bg-in-hover';
// own measure min-w-[calc(var(--unit)*36)]: so that a few of them under each other look alike. A small one is as wide as its longest choice, and stays that wide beside a long title.
const WIDE = 'min-w-[calc(var(--unit)*36)]';

export function Select({ options, label, size, quiet, className, ...rest }: SelectProps) {
  const thin = size === 'xs', sized = thin || size === 'sm', small = sized || quiet;
  return (
    <span data-slot="in-select" data-size={sized ? size : undefined} className={cx('in-select relative inline-flex items-center rounded-in-md border has-part-disabled:opacity-50', small ? cx('min-w-0', thin ? 'h-in-control-xs' : 'h-in-control-sm') : cx('h-in-control', WIDE), sized && 'max-w-full shrink-0', quiet ? QUIET : RAISED, className)}>
      {/* The whole control fades, so not its words once more, as a browser does by itself. */}
      <select {...rest} data-slot="in-select-box" aria-label={label} className={cx('size-full appearance-none opacity-100 rounded-[inherit] border-0 bg-transparent [&_option]:bg-in-ground [&_option]:text-in-ink', thin ? 'text-in-tiny' : small ? 'text-in-small' : 'text-in-text', quiet && 'field-sizing-content', quiet || thin ? 'pr-in-6 pl-in-2' : 'pr-in-8 pl-in-3')}>
        {options.map((option) => { const o = choice(option); return <option key={o.value} value={o.value}>{o.label}</option>; })}
      </select>
      <Icon name="chevron-down" size={thin ? 14 : 16} className={cx('pointer-events-none absolute text-in-ink-soft', thin ? 'right-in-1' : small ? 'right-in-2' : 'right-in-3')} />
    </span>
  );
}
