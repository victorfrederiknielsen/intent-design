import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { cx } from '../lib/cx';
import type { IconName } from '../lib/icons';
import { Icon } from './icon';

type Look = {
  /** default: the one thing most people came to do. outline: everything else. ghost: the way out. */
  variant?: 'default' | 'outline' | 'ghost';
  /** For a page, a bar or a line. */
  size?: 'md' | 'sm' | 'xs';
};
type AsButton = ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AsLink = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type Press = AsButton | AsLink;

/** With `href` it is a real link. */
export type ButtonProps = Look & { icon?: IconName } & Press;

// What you press is rounded and raised, has a clear edge, rises to the pointer and sinks when pressed.
// A colour changes on every :hover, also on a touch screen, so it is not `hover:`, which asks for a pointer. Only what moves asks for one.
const BUTTON = 'in-btn inline-flex items-center justify-center whitespace-nowrap rounded-in-md border font-medium shadow-in-raise transition-[background-color,box-shadow,transform] duration-in-fast ease-[ease] hover:not-disabled:shadow-in-lift hover:not-disabled:transform-[translateY(calc(-1*var(--lift)))] active:not-disabled:[box-shadow:none] active:not-disabled:transform-[translateY(var(--lift))] disabled:cursor-default disabled:opacity-50 disabled:[box-shadow:none] aria-pressed:border-in-active aria-pressed:text-in-active-ink aria-pressed:shadow-[inset_0_0_0_1px_var(--active)]';
const VARIANTS = {
  default: 'border-transparent bg-in-press text-in-press-ink [&:hover:not(:disabled)]:bg-in-press-over',
  outline: 'border-in-raised-edge bg-in-raised [&:hover:not(:disabled)]:bg-in-raised-over',
  ghost: 'in-btn-ghost border-[color:light-dark(var(--line),transparent)] bg-in-hover [&:hover:not(:disabled)]:bg-in-fill',
};
const SIZES = {
  md: 'h-in-control gap-in-2 px-[calc(var(--unit)*3.5)] text-in-text',
  sm: 'in-btn-sm h-in-control-sm gap-in-2 px-in-3 text-in-small',
  xs: 'in-btn-xs h-in-control-xs gap-in-1.5 px-[calc(var(--unit)*2.5)] text-in-tiny',
};

/** The classes of a Button, for an element that cannot be one, such as the link of a router. Give that element data-slot="in-btn" too. */
export function buttonLook({ variant, size }: Look = {}): string {
  return cx(BUTTON, VARIANTS[variant || 'default'], SIZES[size || 'md']);
}

/** A link when it has an address, else a button. */
function Press(rest: Press) {
  return rest.href ? <a {...(rest as AsLink)} /> : <button type="button" {...(rest as AsButton)} />;
}

export function Button({ variant, size, icon, className, children, ...rest }: ButtonProps) {
  return <Press {...rest} data-slot="in-btn" className={cx(buttonLook({ variant, size }), className)}>{icon && <Icon name={icon} size={size === 'xs' ? 14 : 16} />}{children}</Press>;
}

/** With `href` it is a real link. */
export type TextButtonProps = Press;

export function TextButton({ className, ...rest }: TextButtonProps) {
  return <Press {...rest} data-slot="in-textbtn" className={cx('in-textbtn text-in-small text-in-ink-soft underline underline-offset-3 [&:hover]:text-in-ink [&:hover]:decoration-2 disabled:cursor-default disabled:opacity-50', className)} />;
}

/** With `href` it is a real link. */
export type IconButtonProps = { icon: IconName; /** Read out, and shown under the pointer. */ label: string } & (Omit<AsButton, 'children'> | Omit<AsLink, 'children'>);

// An icon alone is a small mark: only the icon, in the ink, the same in every theme. A ground comes under the pointer.
export function IconButton({ label, icon, className, ...rest }: IconButtonProps) {
  return <Press {...rest} data-slot="in-iconbtn" aria-label={label} title={label} className={cx('in-iconbtn grid size-in-control-sm shrink-0 place-items-center rounded-in-md text-in-ink transition-[background-color] duration-in-fast ease-[ease] [&:hover:not(:active)]:bg-in-fill active:bg-in-lit-over', className)}><Icon name={icon} /></Press>;
}
