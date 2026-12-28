// Writes components.js, system.css and src/css/app.css from src/. With --check it only says whether they are what src/ gives now, so a change in src/ cannot be forgotten in them.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwind from '@tailwindcss/postcss';
import postcss from 'postcss';
import { build } from 'vite';

const at = (f) => new URL(f, import.meta.url), read = (f) => fs.readFileSync(at(f), 'utf8');
// Our CSS, in its order. Both files below come from this list, so a new part is in both. The helpers for a page can change how a part stands in it, so they come last.
const first = ['src/css/theme.css', 'src/css/base.css'], parts = fs.readdirSync(at('src/ui')).filter((f) => f.endsWith('.css')).sort().map((f) => `src/ui/${f}`), then = ['src/css/shared.css', ...parts, 'src/css/page.css'];
// The order of the layers comes first, so a layer keeps its place wherever it is filled. What stands in no layer wins from all of them: the values of the theme, and the CSS of the parts that have no classes yet.
// That CSS won from what a page says of every element before, and it still does.
const top = (more) => `/* Built from src/ with \`npm run build\`. Do not change it here.${more} */\n@layer properties, theme, base, components, utilities;\n`;
// Tailwind sees only its own file, and no CSS of ours: that stays as it is written.
const wind = read('src/css/tailwind.css'), from = fileURLToPath(at('src/css/tailwind.css')), classes = (await postcss([tailwind({ base: fileURLToPath(at('src')), optimize: false })]).process(wind, { from })).css;
const made = {
  'components.js': [await build({ logLevel: 'warn' })].flat()[0].output[0].code,
  // For an app without Tailwind: the classes are ready-made.
  'system.css': `${top('')}@import url('fonts/fonts.css');\n${[...first.map(read), classes, ...then.map(read)].join('\n')}`,
  // For an app with Tailwind: the same without the classes, and our names and where the classes are. Two files of classes cannot be put in order, so the Tailwind of the app makes them all.
  'src/css/app.css': `${top('\n   For an app with a Tailwind of its own: import it after Tailwind, and do not load system.css. See README.md.')}${['fonts/fonts.css', ...first, ...then].map((f) => `@import '${path.posix.relative('src/css', f).replace(/^(?!\.)/, './')}';\n`).join('')}${wind.match(/^@(import '\.|source ).*\n/gm).join('')}`,
};
for (const [file, text] of Object.entries(made)) {
  if (!process.argv.includes('--check')) fs.writeFileSync(at(file), text);
  else if (text === read(file)) console.log(`${file} is what src/ gives`);
  else { console.log(`${file} differs from src/: run \`npm run build\`, and commit it`); process.exitCode = 1; }
}
