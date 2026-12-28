import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';
import { NAMES } from './names';

const merge = extendTailwindMerge(NAMES);

/** Joins the names of classes, and leaves out what is not there. Of two Tailwind classes that say the same, the last one stays. So put the class that an app gives at the end. */
export function cx(...names: ClassValue[]): string {
  return merge(clsx(names));
}
