import { execSync } from 'node:child_process';
import { cp, copyFile, mkdir, rm } from 'node:fs/promises';
import { build } from 'esbuild';

const outDir = 'dist-extension';

// LSTM-only variants match tesseract.js's own default engine (OEM.LSTM_ONLY, see ocr-engine.ts).
// All three SIMD tiers are bundled since actual browser support can only be feature-detected at runtime.
const TESSERACT_CORE_FILES = [
  'tesseract-core-lstm.wasm.js',
  'tesseract-core-lstm.wasm',
  'tesseract-core-simd-lstm.wasm.js',
  'tesseract-core-simd-lstm.wasm',
  'tesseract-core-relaxedsimd-lstm.wasm.js',
  'tesseract-core-relaxedsimd-lstm.wasm',
];

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });
await mkdir(`${outDir}/tesseract/core`, { recursive: true });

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

await copyFile('node_modules/tesseract.js/dist/worker.min.js', `${outDir}/tesseract/worker.min.js`);
for (const file of TESSERACT_CORE_FILES) {
  await copyFile(`node_modules/tesseract.js-core/${file}`, `${outDir}/tesseract/core/${file}`);
}

await copyFile('manifest.json', `${outDir}/manifest.json`);

console.log(`Extension build ready in ./${outDir}`);
