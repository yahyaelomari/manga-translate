import { SiteProfile } from '../shared/models/site-profile';
import { SITE_PROFILES_STORAGE_KEY } from '../shared/storage-keys';
import { recognizeEnglishText } from './ocr/ocr-engine';
import { blocksToTextBlocks } from './ocr/text-clustering';
import { findActiveSiteProfile, onChapterImageReady } from './scanner/image-scanner';

console.log('Manga Translate: content script loaded on', window.location.href);

async function main(): Promise<void> {
  const result = await chrome.storage.sync.get({
    [SITE_PROFILES_STORAGE_KEY]: [] as SiteProfile[],
  });
  const profiles = result[SITE_PROFILES_STORAGE_KEY] as SiteProfile[];

  const activeProfile = findActiveSiteProfile(profiles, window.location.href);
  if (!activeProfile) {
    console.log('Manga Translate: no site profile matches this page, not scanning.');
    return;
  }

  console.log(`Manga Translate: active profile "${activeProfile.name}", scanning for chapter images.`);

  onChapterImageReady(activeProfile, async (image) => {
    console.log('Manga Translate: detected chapter image', image.src);
    const page = await recognizeEnglishText(image);
    const textBlocks = blocksToTextBlocks(page.blocks, image.src);
    console.log(`Manga Translate: OCR found ${textBlocks.length} text block(s) on`, image.src, textBlocks);
  });
}

main();
