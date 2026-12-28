// Writes components.js and system.css from src/. With --check it only says whether they are what src/ gives now, so a change in src/ cannot be forgotten in them.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import tailwind from '@tailwindcss/postcss';
import postcss from 'postcss';
import { build } from 'vite';

const at = (f) => new URL(f, import.meta.url), read = (f) => fs.readFileSync(at(f), 'utf8');
const parts = fs.readdirSync(at('src/ui')).filter((f) => f.endsWith('.css')).sort().map((f) => `src/ui/${f}`);
// Tailwind sees only its own file, and no CSS of ours: that stays as it is written.
const from = fileURLToPath(at('src/css/tailwind.css')), classes = (await postcss([tailwind({ base: fileURLToPath(at('src')), optimize: false })]).process(read('src/css/tailwind.css'), { from })).css;
const made = {
  'components.js': [await build({ logLevel: 'warn' })].flat()[0].output[0].code,
  // The order of the layers comes first, so a layer keeps its place wherever it is filled. Within a layer the later file wins, so an app loads this one before its own CSS. What stands in no layer wins from all of them:
  // the values of the theme, and the CSS of the parts that have no classes yet. That CSS won from what a page says of every element before, and it still does.
  // The helpers for a page can change how a part stands in it, so they come last.
  'system.css': `/* Built from src/ with \`npm run build\`. Do not change it here. */\n@layer properties, theme, base, components, utilities;\n${[...['src/css/theme.css', 'src/css/base.css'].map(read), classes, ...['src/css/shared.css', ...parts, 'src/css/page.css'].map(read)].join('\n')}`,
};
for (const [file, text] of Object.entries(made)) {
  if (!process.argv.includes('--check')) fs.writeFileSync(at(file), text);
  else if (text === read(file)) console.log(`${file} is what src/ gives`);
  else { console.log(`${file} differs from src/: run \`npm run build\`, and commit it`); process.exitCode = 1; }
}
