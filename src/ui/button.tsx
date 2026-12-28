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
// A colour changes on every :hover, also on a touch screen, and only what moves asks for a pointer. A state of a part has `part-` in front, see names.css, so that one an app gives wins.
const BUTTON = 'in-btn inline-flex items-center justify-center whitespace-nowrap rounded-in-md border font-medium shadow-in-raise transition-[background-color,box-shadow,transform] duration-in-fast ease-[ease] part-can-hover:part-not-disabled:part-hover:shadow-in-lift part-can-hover:part-not-disabled:part-hover:transform-[translateY(calc(-1*var(--lift)))] part-not-disabled:part-active:[box-shadow:none] part-not-disabled:part-active:transform-[translateY(var(--lift))] part-disabled:cursor-default part-disabled:opacity-50 part-disabled:[box-shadow:none] part-aria-pressed:border-in-active part-aria-pressed:text-in-active-ink part-aria-pressed:shadow-[inset_0_0_0_1px_var(--active)]';
const VARIANTS = {
  default: 'border-transparent bg-in-press text-in-press-ink part-not-disabled:part-hover:bg-in-press-over',
  outline: 'border-in-raised-edge bg-in-raised part-not-disabled:part-hover:bg-in-raised-over',
  ghost: 'in-btn-ghost border-[color:light-dark(var(--line),transparent)] bg-in-hover part-not-disabled:part-hover:bg-in-fill',
};
const SIZES = {
  md: 'h-in-control gap-in-2 px-in-4 text-in-text',
  sm: 'in-btn-sm h-in-control-sm gap-in-2 px-in-3 text-in-small',
  xs: 'in-btn-xs h-in-control-xs gap-in-1 px-in-2 text-in-tiny',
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

/** The classes of a TextButton, for an element that cannot be one, such as the link of a router. Give that element data-slot="in-textbtn" too. */
export const TEXT_BUTTON = 'in-textbtn text-in-small text-in-ink-soft underline underline-offset-3 part-hover:text-in-ink part-hover:decoration-2 part-disabled:cursor-default part-disabled:opacity-50';

/** With `href` it is a real link. */
export type TextButtonProps = Press;

export function TextButton({ className, ...rest }: TextButtonProps) {
  return <Press {...rest} data-slot="in-textbtn" className={cx(TEXT_BUTTON, className)} />;
}

/** With `href` it is a real link. */
export type IconButtonProps = { icon: IconName; /** Read out, and shown under the pointer. */ label: string } & (Omit<AsButton, 'children'> | Omit<AsLink, 'children'>);

// An icon alone is a small mark: only the icon, in the ink, the same in every theme. A ground comes under the pointer.
// In a bar one that is on has a colour, and one that waits for you, which has the class is-due.
export function IconButton({ label, icon, className, ...rest }: IconButtonProps) {
  return <Press {...rest} data-slot="in-iconbtn" aria-label={label} title={label} className={cx('in-iconbtn grid size-in-control-sm shrink-0 place-items-center rounded-in-md text-in-ink transition-[background-color] duration-in-fast ease-[ease] part-not-disabled:part-hover:bg-in-fill part-not-disabled:part-active:bg-in-lit-over part-disabled:cursor-default part-disabled:opacity-50 [&:where([data-slot=in-bar]_*)]:part-aria-pressed:bg-in-fill [&:where([data-slot=in-bar]_*)]:part-aria-pressed:text-in-active-ink [&:where([data-slot=in-bar]_.is-due)]:text-in-active-ink', className)}><Icon name={icon} /></Press>;
}
