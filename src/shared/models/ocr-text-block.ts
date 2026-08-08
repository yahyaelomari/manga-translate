// Where a text block sits on the page image, in image pixel coordinates
export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

// A cluster of OCR'd English text (one rough "bubble") that translation and the hover tooltip both key off
export interface OcrTextBlock {
  text: string;
  boundingBox: BoundingBox;
  sourceImageUrl: string;
}
