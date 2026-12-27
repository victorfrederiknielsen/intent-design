import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

// Makes components.js, the one file for a page without a build step. React and ReactDOM come from that page. build.mjs writes it.
export default defineConfig({
  publicDir: false,
  resolve: { alias: { 'react/jsx-runtime': fileURLToPath(new URL('src/jsx-runtime.ts', import.meta.url)) } },
  build: {
    write: false, minify: false, target: 'es2022',
    lib: { entry: 'src/global.ts', formats: ['iife'], name: 'IntentParts', fileName: () => 'components.js' },
    rollupOptions: { external: ['react', 'react-dom', 'react-dom/client'], output: { globals: { react: 'React', 'react-dom': 'ReactDOM', 'react-dom/client': 'ReactDOM' }, banner: '/* Built from src/ with `npm run build`. Do not change it here. */' } },
  },
});
