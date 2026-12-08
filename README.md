# HarryLingo

Duolingo-style **Spanish and French** for Years 7–12 (KS3, GCSE, A level). Ad-free, works offline, no accounts.

**Play:** https://bezoon5.github.io/HarryLingo/

## What's new in v14

- Illustrated Spanish and French scenes on the language chooser, the two course cards and each home screen.
- The version number and a **Check for update** link at the bottom of the home screens. The app also checks when it opens, when you come back to it, when it's back online and every 5 minutes, and shows an **Update now** banner (never during a lesson).
- `CHANGELOG.md` with a link to each version (`versions/v13`, `versions/v14`).

## What's new in v13

- **A real example sentence for every word** (240 per language). It shows on the new-word card and in the 📖 Words list, with a speaker button.
- **New exercises built from those sentences**: fill the gap, translate by tapping words, write it in the target language, and listen-and-build.
- **💡 Grammar tips** for each of the 30 units. They appear before Lesson 1, and the 💡 Tips button on each unit reopens them.
- **Gender colours**: nouns show blue for masculine and pink for feminine (with a label on the new-word card). Turn it off in Settings.
- **Six new dialogues per language** instead of four shared lines: three stories and three GCSE-style roleplays, each with its own content and translations.
- Content lives in `content-es.js` and `content-fr.js`. French content was written by Claude and should be checked by a French teacher.

## What's new in v12

- **Language chooser** every time the app opens: pick Spanish or French. The 🌍 button switches at any time.
- **French course** mirroring the Spanish one: the same 30 units across Years 7–12, the same lessons, hearts, games, adventure, stories, exam centre and parent report.
- **Separate progress for each language** (XP, streak, gems, hearts, lesson path and word memory). Spanish keeps its existing save, so nothing is lost. Dark mode is shared.
- French accents keyboard, `œ`/`oe` and missing-accent tolerance, French voice ranking (Thomas, Audrey, Google français…) and French voice setup help.
- Languages live in `lang-es.js` and `lang-fr.js`. To add another language (German, Italian…) copy one of those files, then add it to `LANG_ORDER` in `app.js` and the two `<script>` lines in `index.html` and `sw.js`.

## What's in v11

- **Lesson path** for every year: each unit has Lesson 1, Lesson 2, a listening/typing Practice, and a Unit test that earns a trophy.
- **Seven question types:** new-word cards, meaning and "how do you say" multiple choice, listen and pick, listen and type, typed translation (with an accent keyboard), word-tile sentence building, and tap-the-pairs matching.
- Duolingo-style **Check / Continue bar**, sound effects, combo counter, mistakes come back at the end of the lesson.
- **Hearts** (lose one per mistake, +1 every 30 min, practise to earn one back, or refill with gems). They can be switched off in Settings.
- **Daily goal ring**, streaks with **streak freezes**, gem shop.
- **Fix my mistakes**, spaced-repetition **Memory review** and a 3-stage **Daily mission**.
- All the V10 extras are still there: games, adventure map, stories, rhythm, exam centre, grammar, parent dashboard.
- **Natural voices:** the robotic eSpeak clips are gone. HarryLingo picks the best Spanish voice on the device and explains how to install a free natural one (Settings → Spanish voice).

Spanish progress is kept in the browser under the same key as V9/V10 (`harrylingo_v9`); French uses `harrylingo_fr_v1`, so nothing is lost when upgrading. Units finished in V10 show as complete on the new path.

## Getting a natural voice

- **iPhone/iPad:** Settings → Accessibility → Spoken Content → Voices → Spanish → Mónica or Paulina → download *Enhanced* or *Premium*. Works offline.
- **Android:** Settings → Text-to-speech → Speech Services by Google → Install voice data → Spanish (Spain).
- **Windows:** Edge's "Natural" voices are best (online). For offline use: Settings → Time & language → Speech → Add voices → Spanish.
- **Optional:** to use real recordings, add MP3s to `audio/` and list them in `audio-map.js`. They play before the device voice.

## Releasing an update

1. Change the code. Set `VERSION` in `app.js`, `version` in `version.json` and `CACHE` in `sw.js` to the new number.
2. Copy the release files into `versions/vNN/` (without `sw.js`) and add a row to `CHANGELOG.md`.
3. Merge to `main`. GitHub Pages publishes it, and open copies show an "Update now" banner.

Local testing: `python -m http.server 8765` (or `START_HARRYLINGO_WINDOWS.bat`), then open http://localhost:8765.
