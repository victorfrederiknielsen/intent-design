// Writes components.js from src/. With --check it only says whether the file is what src/ gives now, so a change in src/ cannot be forgotten in it.
import fs from 'node:fs';
import { build } from 'vite';

const file = new URL('components.js', import.meta.url), made = [await build({ logLevel: 'warn' })].flat()[0].output[0].code;
if (!process.argv.includes('--check')) fs.writeFileSync(file, made);
else if (made === fs.readFileSync(file, 'utf8')) console.log('components.js is what src/ gives');
else { console.log('components.js differs from src/: run `npm run build`, and commit it'); process.exit(1); }
