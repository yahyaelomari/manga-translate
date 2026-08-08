// A manga site the extension knows about, and how to tell a real chapter image apart from clutter on it
export interface SiteProfile {
  id: string;
  name: string;
  urlPattern: string;
  minImageWidthPx: number;
  minImageHeightPx: number;
}
