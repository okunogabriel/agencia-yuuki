import * as esbuild from 'esbuild';
import { mkdirSync } from 'node:fs';

mkdirSync('public', { recursive: true });

await esbuild.build({
  entryPoints: ['src/portal.js'],
  bundle: true,
  minify: true,
  format: 'esm',
  target: ['es2020'],
  outfile: 'public/portal.bundle.js',
  loader: { '.json': 'json' },
});

console.log('Built public/portal.bundle.js');
