// Reads the system from its own files, so nothing here can fall behind it.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
export const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

const React = {
  createElement: (type, props, ...children) => ({ type, props: { ...props, children } }),
  Fragment: 'fragment', useState: (v) => [v, () => {}], useId: () => 'id',
};
const window = { React };
const context = vm.createContext({ window, React });
for (const f of ['theme.js', 'components.js', 'content.js']) vm.runInContext(read(f), context, { filename: f });

export const { Theme, Intent, Guide } = window;
export const css = read('system.css');
export const tokens = new Set([...css.replace(/\\/g, '').matchAll(/(--[\w.-]+)\s*:/g)].map((m) => m[1]));
const kinds = (prefix) => new Set([...css.matchAll(new RegExp(`\\.${prefix}-([a-z]+)\\b`, 'g'))].map((m) => m[1]));
export const sizes = new Set(['md', 'sm', 'xs']);
export const variants = new Set([...kinds('in-btn')].filter((v) => !sizes.has(v)));
export const tones = new Set([...kinds('in-tone'), ...kinds('in-badge'), ...kinds('in-linenote')]);
