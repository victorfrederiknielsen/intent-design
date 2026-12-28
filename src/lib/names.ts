import type { ExperimentalParseClassNameParam } from 'tailwind-merge';

// The conditions of a part, as in names.css. They say when its own state counts, and an app that gives that state means all of it.
const CONDITION = /^(?:(?:group|peer)-)?part-(?:can-hover|not-disabled)(?:\/|$)/;

/** The names of the design system that tailwind-merge cannot know by itself. Without them it takes text-in-small for a colour, and keeps both p-in-2 and p-4.
    An app that joins classes itself gives them to its own cn(): `extendTailwindMerge(NAMES)`. The same names as in names.css. A colour needs no name here.
    With them goes how to read a state of a part: part-hover: is hover:, so the hover of an app takes the place of the one of the part. Give NAMES whole, not only what is in `extend`. */
export const NAMES = {
  experimentalParseClassName({ className, parseClassName }: ExperimentalParseClassNameParam) {
    const parsed = parseClassName(className);
    return { ...parsed, modifiers: parsed.modifiers.filter((m) => !CONDITION.test(m)).map((m) => m.replace(/^((?:group|peer)-)?part-/, '$1')) };
  },
  extend: {
    theme: {
      text: ['in-tiny', 'in-small', 'in-text', 'in-strong', 'in-prose-in', 'in-prose', 'in-prose-2', 'in-prose-1'],
      font: ['in-face', 'in-read', 'in-mono'],
      spacing: ['in-0.5', 'in-1', 'in-1.5', 'in-2', 'in-3', 'in-4', 'in-5', 'in-6', 'in-8', 'in-12', 'in-16', 'in-control', 'in-control-sm', 'in-control-xs', 'in-header-height', 'in-bar-height', 'in-sidebar', 'in-rail', 'in-aside', 'in-mark', 'in-lift'],
      container: ['in-measure'],
      radius: ['in-sm', 'in-md', 'in-lg', 'in-2xl', 'in-full'],
      shadow: ['in-raise', 'in-lift', 'in-sink', 'in-md', 'in-lg'],
      ease: ['in-slide'],
    },
    classGroups: { duration: [{ duration: ['in-fast', 'in-slide'] }] },
  },
};
