import type { ExperimentalParseClassNameParam } from 'tailwind-merge';

// The conditions of a part, as in names.css. They say when its own state counts, and an app that gives that state means all of it.
const CONDITION = /^(?:(?:group|peer|has)-)?part-(?:can-hover|not-disabled)(?:\/|$)/;

// What an app writes for the state of a part: hover for part-hover. The `aria-current` of Tailwind is only for "true", so for every kind of current an app writes aria-[current].
const theirs = (state: string) => state.replace(/^((?:group|peer|has)-)?part-(aria-current(?=\/|$))?/, (_, of = '', current) => of + (current ? 'aria-[current]' : ''));

/** The names of the design system that tailwind-merge cannot know by itself. Without them it takes text-in-small for a colour, and keeps both p-in-2 and p-4.
    An app that joins classes itself gives them to its own cn(): `extendTailwindMerge(NAMES)`. The same names as in names.css. A colour needs no name here.
    With them goes how to read a state of a part: part-hover: is hover:, so the hover of an app takes the place of the one of the part. Give NAMES whole, not only what is in `extend`. */
export const NAMES = {
  experimentalParseClassName({ className, parseClassName }: ExperimentalParseClassNameParam) {
    const parsed = parseClassName(className);
    return { ...parsed, modifiers: parsed.modifiers.filter((m) => !CONDITION.test(m)).map(theirs) };
  },
  extend: {
    theme: {
      text: ['in-tiny', 'in-small', 'in-text', 'in-prose', 'in-prose-2', 'in-prose-1'],
      leading: ['in-tight', 'in-normal', 'in-wide'],
      font: ['in-face', 'in-read', 'in-mono'],
      spacing: ['in-0.5', 'in-1', 'in-2', 'in-3', 'in-4', 'in-6', 'in-8', 'in-12', 'in-control', 'in-control-sm', 'in-control-xs'],
      container: ['in-narrow', 'in-middle', 'in-wide'],
      radius: ['in-sm', 'in-md', 'in-full'],
      shadow: ['in-raise', 'in-lift', 'in-sink', 'in-md', 'in-lg'],
      ease: ['in-slide'],
    },
    classGroups: { duration: [{ duration: ['in-fast', 'in-slide'] }] },
  },
};
