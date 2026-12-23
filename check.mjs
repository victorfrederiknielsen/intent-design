import fs from 'fs';eval(fs.readFileSync(new URL('theme.js',import.meta.url),'utf8'));let bad=0
for(const t of Theme.THEMES){const r=Theme.check(t.values);const f=r.filter(x=>!x.ok);bad+=f.length;const w=r.map(x=>({...x,m:x.is/x.least})).sort((a,b)=>a.m-b.m)[0];console.log(f.length?'FAIL':'ok  ',t.name.padEnd(18),`closest: ${w.text} on ${w.on} ${w.is.toFixed(2)} (needs ${w.least})`,f.map(x=>`${x.text}/${x.on} ${x.is.toFixed(2)}`).join(' '))}
const css=fs.readFileSync(new URL('system.css',import.meta.url),'utf8');for(const r of Theme.RELATIONS){const l=`--${r[0]}: color-mix(in oklab, var(--${r[2]}) ${r[1]}%, var(--${r[3]}));`;if(!css.includes(l)){bad++;console.log('system.css differs from theme.js:',l)}}
const raw=css.slice(css.indexOf('box-sizing')).match(/#[0-9a-f]{3,8}\b|oklch\([^)]*\)|rgba?\([^)]*\)/g);if(raw){bad++;console.log('a part holds a fixed colour:',raw)}
process.exit(bad?1:0)
