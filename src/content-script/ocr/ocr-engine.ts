import { OEM, createWorker } from 'tesseract.js';
import type { Page, Worker as TesseractWorker } from 'tesseract.js';

let workerPromise: Promise<TesseractWorker> | undefined;

// One worker for the whole page's lifetime - re-initializing per image would re-download/re-init the engine every time
function getWorker(): Promise<TesseractWorker> {
  workerPromise ??= createWorker('eng', OEM.LSTM_ONLY, {
    // Bundled locally: a content script can't spawn a Worker from a CDN URL under most page CSPs,
    // which is what tesseract.js does by default. Language data is left on the default CDN (see getWorker
    // call site) since that's a plain fetch(), not a Worker load, so it isn't blocked the same way.
    workerPath: chrome.runtime.getURL('tesseract/worker.min.js'),
    corePath: chrome.runtime.getURL('tesseract/core/'),
  });
  return workerPromise;
}

export async function recognizeEnglishText(image: HTMLImageElement): Promise<Page> {
  const worker = await getWorker();
  const { data } = await worker.recognize(image, {}, { blocks: true });
  return data;
}
