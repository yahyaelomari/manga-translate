# Manga Translate

A Chrome/Brave extension that reads manga chapters on scanlation sites and shows hover translations of the English speech bubbles in the languages you choose.

## The Story

I'm learning Spanish right now, and to unwind after study sessions I read manga. It's the thing I do to switch my brain off. Except it stopped feeling like a break a while ago. I'd finish a chapter and feel like I'd spent an hour doing nothing: no language practice, no skill building, just scrolling. At the same time, I had Angular sitting on my "need to learn" list. I already know Spring Boot, and pairing it with Angular on my CV is the obvious full-stack combo recruiters look for. Two separate obligations, both nagging at me, neither one fun on its own.

Then it clicked: what if the "waste of time" activity and the "should really get around to it" skill could just be the same project? Build the thing in Angular, and make it read the manga for me, pulling the English text out of the bubbles and putting Spanish (and French, since I'm at it) right next to it. Reading stops being passive the moment there's a translation staring back at you that you can silently check yourself against before you even look. I'm not trading manga time for study time anymore, the manga is the study time. And I walk away with a real Angular and browser-extension project for my portfolio, not just a tutorial app. Two birds, one stone, one repo.

## The Project

**What it is:** a Chrome (Brave-tested) extension. It watches for manga chapter pages on scanlation sites, reads the English speech-bubble text directly off the page images, translates it into whichever languages you've configured, and shows the translation on hover, without touching or replacing the original art.

**Why it has to work the way it does:** scanlation pages are just images. The "English speech" is pixels, not selectable text, so there's no DOM text to scrape. The only way in is OCR: read the pixels, get bounding boxes, translate what's inside them, and anchor a tooltip to that region.

**Architecture (Manifest V3, three distinct runtime contexts):**
- **Content script**, injected into the manga site tab. Filters real chapter images from clutter (by size heuristic), runs Tesseract.js OCR client-side as images scroll into view, clusters nearby OCR'd lines into rough "bubble" regions, calls a free translation API per configured language, and renders a Shadow-DOM hover tooltip stacking all your target languages together, isolated so the host site's CSS can't bleed into it.
- **Background service worker**: lightweight message relay and install lifecycle; no DOM, so no Angular here.
- **Options page, the actual Angular app.** This is where Angular earns its keep: managing site profiles (URL regex plus which sites you've added beyond the default), target-language selection, and overlay preferences, built with standalone components, feature folders, and dedicated services, not one giant component file.

**Supporting pieces:** an esbuild script bundles the content script and background worker (they're plain TypeScript; Angular's framework doesn't make sense in a context with no DOM or a page you don't control), a shared chrome.storage settings service, and an IndexedDB cache so a chapter you've already read never re-runs OCR or re-hits the translation API.

**Scope, deliberately:** personal use only, sideloaded as an unpacked extension, not published to the Web Store, since scanlation content is unlicensed and that's a different can of worms than wanting to read your own manga in two languages.

**Where it stands:** commit #1 is done and confirmed working: the manifest, the background/content-script skeletons, and the esbuild pipeline, verified live on asurascans.com. Remaining work builds up the actual OCR, translate, overlay pipeline and the options UI around it.

## Setup

### Prerequisites
- Node.js 22+ and npm
- Chrome or Brave

### Install
```bash
git clone <this-repo-url>
cd manga-translate
npm install
```

### Build and load the extension
```bash
npm run build:extension
```
This bundles the content script and background service worker with esbuild and copies `manifest.json` into `dist-extension/`.

Then in the browser:
1. Open `chrome://extensions` (or `brave://extensions` in Brave).
2. Enable **Developer mode**.
3. Click **Load unpacked** and select the `dist-extension/` folder.
4. Visit a matching manga site and check the page console for `Manga Translate: content script loaded on ...`.

The site(s) the extension runs on are currently hardcoded in the `content_scripts.matches` array in `manifest.json` (an in-extension site-profile UI to manage this is planned). Edit that array and re-run the build to point it at a different domain.

### Developing the options app
The settings UI is a standalone Angular app under `src/app`. To run it on its own during development:
```bash
npm start
```
Then open `http://localhost:4200`.

Run unit tests with:
```bash
npm test
```
