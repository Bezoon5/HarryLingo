HARRYLINGO OFFLINE PWA
======================

https://bezoon5.github.io/HarryLingo/

This is a standalone offline-ready learning package with 164 pre-generated
Spanish MP3 audio recordings and a Progressive Web App manifest/service worker.
The audio is synthetic (eSpeak NG Spanish) and may sound robotic.

IMPORTANT: This is a smaller standalone PWA learning edition, not a full
port of every feature in the earlier V9 single-HTML game. Earlier V9 saved
progress is not automatically imported. It contains a selection of Year 7-12
vocabulary lessons, flashcards, listening practice, rhythm chants and progress.

INSTALL ON WINDOWS (CHROME OR EDGE)
1. Unzip the complete folder. Keep audio, icons and files together.
2. Double-click START_HARRYLINGO_WINDOWS.bat. Python 3 must be installed.
   If Python is not installed, use any local HTTP server serving this folder.
3. Open http://localhost:8765 in Chrome or Edge.
4. Once loaded, use browser menu > Install HarryLingo / Apps > Install.
5. Let the first load finish before going offline. The app caches every MP3.
6. Test: disconnect internet, close and reopen the installed app, then play audio.

PHONE / TABLET
A local file or ZIP is not directly installable as a PWA on mobile.
Host this unzipped folder on an HTTPS website, visit it once while online,
then choose Add to Home Screen / Install from the browser menu.
After installation and first caching, core content and audio work offline.

NOTE ON AUDIO
164 bundled MP3 files are included; no external TTS provider is required
for those phrases. Unbundled custom phrases may fall back to the browser's
speech engine and may require internet. Speech recognition is not included.

PROGRESS
Saved in browser storage for this PWA origin. Use Settings > Export
progress to back up before clearing site data or changing devices.

Visual in this file was generated with Microsoft Copilot.
