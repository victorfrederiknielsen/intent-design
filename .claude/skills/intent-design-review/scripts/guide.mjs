// Prints the rules as text. No names: every goal and foundation. Names: the pages of those parts. "all": everything.
import { Guide, Intent, Theme, read, tones, variants, sizes } from './system.mjs';

const names = process.argv.slice(2).map((n) => n.toLowerCase());
const all = names.includes('all');
const list = (label, items) => items?.length && console.log(`${label}:\n${items.map((i) => `  - ${i}`).join('\n')}`);

if (!names.length || all) {
  for (const r of Guide.RULES) {
    console.log(`\n## ${r.t} [${r.id}]\nGoal: ${r.g}\nWhy: ${r.why}`);
    list('How', r.parts.map(([t, text]) => `${t}. ${text}`));
    console.log(`Do: ${r.yes[0]}\nDon't: ${r.no[0]}`);
  }
  console.log('\n## Foundations');
  // The words of these pages are written inside the drawing code, so take the strings from there.
  const views = read('site.js').split('var VIEW = {')[1].split('function BasePage')[0];
  for (const b of Guide.BASE) {
    const body = views.split(`\n  ${b.view}: function`)[1].split(/\n  \w+: function/)[0];
    const lead = body.match(/h\('p', null, '([^']+)'/)[1];
    console.log(`\n### ${b.t}: ${b.g}\n${lead}`);
    list('How', [...body.matchAll(/h\(Sec, \{ t: '([^']+)', p: '([^']+)'/g)].map((m) => `${m[1]}. ${m[2]}`));
    list('Measures', [...(body.match(/h\('table'[\s\S]*/)?.[0] ?? '').matchAll(/\['([^']+)', '([^']+)'\]/g)].map((m) => `${m[1]}: ${m[2]}`));
  }
  list('\nTones between ground and ink', Theme.RELATIONS.slice(0, 7).map((r) => `--${r[0]}: ${r[4]}`));
  list('States', Object.entries(Theme.STATES).map(([k, v]) => `--${k}: ${v}`));
  console.log(`\nValues: tone ${[...tones].join(' ')} | variant ${[...variants].join(' ')} | size ${[...sizes].join(' ')}`);
  console.log(`Icons: ${Intent.iconNames.join(' ')}`);
  console.log(`\nParts: ${Guide.PARTS.map((p) => p.n).join(' ')}`);
}
for (const n of names.filter((n) => n !== 'all' && !Guide.PARTS.some((p) => p.n.toLowerCase() === n || p.id === n))) {
  console.log(`\nNo page for "${n}". Parts: ${Guide.PARTS.map((p) => p.n).join(' ')}`);
  process.exitCode = 1;
}
for (const p of Guide.PARTS.filter((p) => all || names.includes(p.n.toLowerCase()) || names.includes(p.id))) {
  console.log(`\n## ${p.n} [${p.id}]${p.isNew ? ' (first proposal)' : ''}\nGoal: ${p.g}`);
  list('Forms', p.v?.map(([t, text]) => `${t}: ${text}`));
  list('Use it for', p.use);
  list('Not for', p.not);
  if (p.yes) console.log(`Do: ${p.yes[0]}\nDon't: ${p.no[0]}`);
  list('Relates', p.r.map(([a, b]) => `${a}: ${b}`));
  list('For everyone', p.a);
  console.log(`Serves: ${p.rules.join(', ')}`);
}
if (all) for (const s of Guide.SCREENS) { console.log(`\n## Screen: ${s.t} (draft)\nGoal: ${s.g}`); list('Order', s.notes.map(([a, b]) => `${a}: ${b}`)); }
