import { execSync } from 'node:child_process';
import { cp, copyFile, mkdir, rm } from 'node:fs/promises';
import { build } from 'esbuild';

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

// base-href is relative because this build gets served from dist-extension/options/,
// not from the site root ng build assumes by default
execSync('npx ng build --base-href ./', { stdio: 'inherit' });
await cp('dist/manga-translate/browser', `${outDir}/options`, { recursive: true });

await copyFile('manifest.json', `${outDir}/manifest.json`);

console.log(`Extension build ready in ./${outDir}`);
