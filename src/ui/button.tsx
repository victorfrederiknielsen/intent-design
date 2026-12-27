import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { cx } from '../lib/cx';
import type { IconName } from '../lib/icons';
import { Icon } from './icon';

type Look = {
  /** default: the one thing most people came to do. outline: everything else. ghost: the way out. */
  variant?: 'default' | 'outline' | 'ghost';
  /** For a page, a bar or a line. */
  size?: 'md' | 'sm' | 'xs';
  icon?: IconName;
};
type AsButton = ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AsLink = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/** With `href` it is a real link. */
export type ButtonProps = Look & (AsButton | AsLink);

export function Button({ variant, size, icon, className, children, ...rest }: ButtonProps) {
  const look = cx('in-btn', `in-btn-${variant || 'default'}`, `in-btn-${size || 'md'}`, className);
  const inside = <>{icon && <Icon name={icon} size={size === 'xs' ? 14 : 16} />}{children}</>;
  return rest.href ? <a {...(rest as AsLink)} className={look}>{inside}</a> : <button type="button" {...(rest as AsButton)} className={look}>{inside}</button>;
}

export type TextButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export function TextButton({ className, ...rest }: TextButtonProps) {
  return <button type="button" {...rest} className={cx('in-textbtn', className)} />;
}

export type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & { icon: IconName; /** Read out, and shown under the pointer. */ label: string };

export function IconButton({ label, icon, className, ...rest }: IconButtonProps) {
  return <button type="button" {...rest} aria-label={label} title={label} className={cx('in-iconbtn', className)}><Icon name={icon} /></button>;
}
