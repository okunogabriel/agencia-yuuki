import * as esbuild from 'esbuild';
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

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

await esbuild.build({
  entryPoints: ['src/studio.js'],
  bundle: true,
  minify: true,
  format: 'esm',
  target: ['es2020'],
  outfile: 'public/studio.bundle.js',
  loader: { '.json': 'json' },
});
console.log('Built public/studio.bundle.js');

const tailwindBin = path.join('node_modules', '.bin', 'tailwindcss');
execFileSync(
  tailwindBin,
  ['-c', 'tailwind.config.cjs', '-i', 'src/tailwind.css', '-o', 'public/tailwind.min.css', '--minify'],
  { stdio: 'inherit' }
);
console.log('Built public/tailwind.min.css');
