// A saved translation for one image+language pair, so re-reading a chapter skips OCR and re-translating
export interface TranslationCacheEntry {
  sourceImageUrl: string;
  sourceText: string;
  targetLanguage: string;
  translatedText: string;
  cachedAt: number;
}
