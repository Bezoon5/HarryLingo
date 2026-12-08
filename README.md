# HarryLingo

Duolingo-style Spanish for Years 7–12 (KS3, GCSE, A level). Ad-free, works offline, no accounts.

**Play:** https://bezoon5.github.io/HarryLingo/

## What's in v11

- **Lesson path** for every year: each unit has Lesson 1, Lesson 2, a listening/typing Practice, and a Unit test that earns a trophy.
- **Seven question types:** new-word cards, meaning and "how do you say" multiple choice, listen and pick, listen and type, typed translation (with an accent keyboard), word-tile sentence building, and tap-the-pairs matching.
- Duolingo-style **Check / Continue bar**, sound effects, combo counter, mistakes come back at the end of the lesson.
- **Hearts** (lose one per mistake, +1 every 30 min, practise to earn one back, or refill with gems). They can be switched off in Settings.
- **Daily goal ring**, streaks with **streak freezes**, gem shop.
- **Fix my mistakes**, spaced-repetition **Memory review** and a 3-stage **Daily mission**.
- All the V10 extras are still there: games, adventure map, stories, rhythm, exam centre, grammar, parent dashboard.
- **Natural voices:** the robotic eSpeak clips are gone. HarryLingo picks the best Spanish voice on the device and explains how to install a free natural one (Settings → Spanish voice).

Progress is kept in the browser under the same key as V9/V10 (`harrylingo_v9`), so nothing is lost when upgrading. Units finished in V10 show as complete on the new path.

## Getting a natural voice

- **iPhone/iPad:** Settings → Accessibility → Spoken Content → Voices → Spanish → Mónica or Paulina → download *Enhanced* or *Premium*. Works offline.
- **Android:** Settings → Text-to-speech → Speech Services by Google → Install voice data → Spanish (Spain).
- **Windows:** Edge's "Natural" voices are best (online). For offline use: Settings → Time & language → Speech → Add voices → Spanish.
- **Optional:** to use real recordings, add MP3s to `audio/` and list them in `audio-map.js`. They play before the device voice.

## Releasing an update

1. Change the code. Set `VERSION` in `app.js`, `version` in `version.json` and `CACHE` in `sw.js` to the new number.
2. Merge to `main`. GitHub Pages publishes it, and open copies show an "Update now" banner.

Local testing: `python -m http.server 8765` (or `START_HARRYLINGO_WINDOWS.bat`), then open http://localhost:8765.
