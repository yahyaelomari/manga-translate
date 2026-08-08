import { build } from 'esbuild';
import { mkdir, copyFile, rm } from 'node:fs/promises';

const outDir = 'dist-extension';

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

await build({
  entryPoints: [
    'src/background/background.ts',
    'src/content-script/content-script.ts',
  ],
  outdir: outDir,
  entryNames: '[name]',
  bundle: true,
  format: 'iife',
  target: 'chrome110',
  sourcemap: true,
});

await copyFile('manifest.json', `${outDir}/manifest.json`);

console.log(`Extension build ready in ./${outDir}`);
