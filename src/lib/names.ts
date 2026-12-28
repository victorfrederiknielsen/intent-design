/** The names of the design system that tailwind-merge cannot know by itself. Without them it takes text-in-small for a colour, and keeps both p-in-2 and p-4.
    An app that joins classes itself gives them to its own cn(): `extendTailwindMerge(NAMES)`. The same names as in names.css. A colour needs no name here. */
export const NAMES = {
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
