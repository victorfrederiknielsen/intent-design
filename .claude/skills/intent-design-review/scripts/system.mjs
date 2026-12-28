// Reads the system from its own files, so nothing here can fall behind it.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
export const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

const React = {
  createElement: (type, props, ...children) => ({ type, props: { ...props, children } }),
  Fragment: 'fragment', useState: (v) => [v, () => {}], useId: () => 'id', memo: (part) => part, createContext: () => ({}),
};
const window = { React };
const context = vm.createContext({ window, React, ReactDOM: {}, URL });
for (const f of ['theme.js', 'components.js', 'content.js']) vm.runInContext(read(f), context, { filename: f });

export const { Theme, Intent, Guide } = window;
export const css = read('system.css');
export const tokens = new Set([...css.replace(/\\/g, '').matchAll(/(--[\w.-]+)\s*:/g)].map((m) => m[1]));
// A part has classes of Tailwind, so what it can be stands in its code.
const button = read('src/ui/button.tsx'), forms = (name, part = button) => new Set([...part.match(new RegExp(`\\n  ${name}\\?: ([^;]+);`))[1].matchAll(/'(\w+)'/g)].map((m) => m[1]));
export const sizes = forms('size');
export const variants = forms('variant');
// The tones that each part takes, as `Status` has others than `LineNote`. Read from the types in its file, also of what it is given in a list.
const tone = read('src/lib/tone.ts').match(/type Tone = ([^;]+);/)[1];
const words = (type) => [...type.matchAll(/'(\w+)'/g)].map((m) => m[1]), typed = (source) => [...source.matchAll(/\btone\?: ([^;}]+)/g)].map((m) => m[1]);
const note = typed(read('src/ui/line-note.tsx')).flatMap(words);
export const tonesOf = new Map(fs.readdirSync(path.join(ROOT, 'src/ui')).filter((f) => f.endsWith('.tsx')).flatMap((f) => {
  const source = read(`src/ui/${f}`), types = typed(source), all = new Set(types.flatMap((t) => /\bTone\b/.test(t) ? words(tone) : /LineNoteProps/.test(t) ? note : words(t)));
  return types.length ? [...source.matchAll(/^export function ([A-Z]\w*)/gm)].map((m) => [m[1], all]) : [];
}));
export const tones = new Set([...tonesOf.values()].flatMap((l) => [...l]));
