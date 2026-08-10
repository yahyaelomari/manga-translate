import { SiteProfile } from '../../shared/models/site-profile';

export function findActiveSiteProfile(
  profiles: SiteProfile[],
  url: string,
): SiteProfile | undefined {
  return profiles.find((profile) => new RegExp(profile.urlPattern).test(url));
}

// Calls back with every <img> on the page that clears the profile's size floor, once it's actually loaded
export function onChapterImageReady(
  profile: SiteProfile,
  callback: (image: HTMLImageElement) => void,
): void {
  for (const image of Array.from(document.querySelectorAll('img'))) {
    if (image.complete) {
      checkImage(image, profile, callback);
    } else {
      image.addEventListener('load', () => checkImage(image, profile, callback), { once: true });
    }
  }
}

function checkImage(
  image: HTMLImageElement,
  profile: SiteProfile,
  callback: (image: HTMLImageElement) => void,
): void {
  if (image.naturalWidth >= profile.minImageWidthPx && image.naturalHeight >= profile.minImageHeightPx) {
    callback(image);
  }
}
