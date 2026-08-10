import type { Block } from 'tesseract.js';
import { OcrTextBlock } from '../../shared/models/ocr-text-block';

// Tesseract already groups nearby lines into paragraphs, which is a good enough proxy for "one speech bubble"
// for now - a real bubble-shape clustering pass can replace this later without touching anything downstream.
export function blocksToTextBlocks(blocks: Block[] | null, sourceImageUrl: string): OcrTextBlock[] {
  const paragraphs = (blocks ?? []).flatMap((block) => block.paragraphs);

  return paragraphs
    .filter((paragraph) => paragraph.text.trim().length > 0)
    .map((paragraph) => ({
      text: paragraph.text.trim(),
      boundingBox: {
        x: paragraph.bbox.x0,
        y: paragraph.bbox.y0,
        width: paragraph.bbox.x1 - paragraph.bbox.x0,
        height: paragraph.bbox.y1 - paragraph.bbox.y0,
      },
      sourceImageUrl,
    }));
}
