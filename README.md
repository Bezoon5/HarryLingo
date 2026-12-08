# HarryLingo V10: Full V9 game + Offline PWA

This release merges the full V9 HTML gameplay with the offline PWA infrastructure. It retains the V9 storage key `harrylingo_v9` to preserve progress on the same site origin.

## Features

- All original V9 curriculum, games, adventures, bosses, rhythm, stories, guided conversations, GCSE exercises, collections, outfits, and progress.
- PWA manifest, icon and service worker.
- 164 bundled synthetic Spanish MP3s for offline fallback.
- **Recommended audio: Natural device Spanish voice** in Settings. On iPhone this may sound better than eSpeak, but offline availability depends on the installed voice.
- **Bundled offline audio** in Settings works without a network but remains robotic.
- **Custom replacement**: replace a corresponding MP3 file with a licensed, higher-quality recording without changing `audio-map.js`, then increment the cache version in `sw.js`.

## Install

Upload the contents of this ZIP to the root of `Bezoon5/HarryLingo`, then enable GitHub Pages (main branch, root). Open `https://bezoon5.github.io/HarryLingo/` in Safari and use Share > Add to Home Screen. First visit online to cache the app and MP3s.

For desktop testing, serve the folder with `python -m http.server 8765` and open `http://localhost:8765`.

## Important

The natural device voice is not a downloaded voice pack. Natural offline audio requires a local Spanish voice on the device or licensed prerecorded speech. The old synthetic clips are included only as a fallback. This package does not use an AI API or upload learning data.

Visual in this file was generated with Microsoft Copilot.
