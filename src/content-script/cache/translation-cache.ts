import { TranslationCacheEntry } from '../../shared/models/translation-cache-entry';

const DB_NAME = 'manga-translate-cache';
const DB_VERSION = 1;
const STORE_NAME = 'translations';

function cacheKey(sourceImageUrl: string, targetLanguage: string): string {
  return `${sourceImageUrl}::${targetLanguage}`;
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE_NAME);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// Keeps OCR + translation results around so re-reading a chapter is instant instead of redoing both
export class TranslationCache {
  private readonly dbPromise = openDatabase();

  async getCachedTranslation(
    sourceImageUrl: string,
    targetLanguage: string,
  ): Promise<TranslationCacheEntry | undefined> {
    const db = await this.dbPromise;
    return new Promise((resolve, reject) => {
      const request = db
        .transaction(STORE_NAME, 'readonly')
        .objectStore(STORE_NAME)
        .get(cacheKey(sourceImageUrl, targetLanguage));
      request.onsuccess = () => resolve(request.result as TranslationCacheEntry | undefined);
      request.onerror = () => reject(request.error);
    });
  }

  async putCachedTranslation(entry: TranslationCacheEntry): Promise<void> {
    const db = await this.dbPromise;
    return new Promise((resolve, reject) => {
      const request = db
        .transaction(STORE_NAME, 'readwrite')
        .objectStore(STORE_NAME)
        .put(entry, cacheKey(entry.sourceImageUrl, entry.targetLanguage));
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }
}
