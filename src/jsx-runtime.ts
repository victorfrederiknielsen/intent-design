/* The page brings React as one global, and that has no JSX runtime. So a part is made with createElement there. */
import { createElement, Fragment, type ElementType, type ReactNode } from 'react';

export { Fragment };
export function jsx(type: ElementType, { children, ...props }: { children?: ReactNode }, key?: string) {
  return createElement(type, key === undefined ? props : { ...props, key }, ...(children === undefined ? [] : [children]));
}
export function jsxs(type: ElementType, { children, ...props }: { children: ReactNode[] }, key?: string) {
  return createElement(type, key === undefined ? props : { ...props, key }, ...children);
}
