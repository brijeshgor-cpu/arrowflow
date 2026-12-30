# ArrowFlow

A minimal arrow puzzle game in one HTML file.

Each line on the grid ends in an arrow. Tap a line and it slides out the way it points, but only if nothing is in its path. If another line blocks it, you lose one of your three lives. Clear every line to finish the level.

## Play

Open `index.html` in any browser. There's no build step and nothing to install.

To host it for free, turn on GitHub Pages (Settings → Pages → Deploy from branch → `main`, folder `/`).

To try any level without changing your progress, add `?level=N` to the address, e.g. `https://brijeshgor-cpu.github.io/arrowflow/?level=100`.

On a phone, open it in the browser and choose Share → Add to Home Screen. It gets the ArrowFlow icon and opens full screen like an app. On Android, choose Add to Home screen or Install app from the browser menu; the back button closes sheets and returns to the menu.

## Versions

See [CHANGELOG.md](CHANGELOG.md). The current version shows in Settings.

## Features

- 500 levels in eight tiers (Beginner, Challenging, Hard, Expert, Master, Grandmaster, Legend, Mythic): 5 beginner levels, then dense boards of long winding lines from 14×22 (about 60 lines) growing to 25×40 (about 100 lines) by level 100. After that the board stops growing and difficulty comes from depth: longer chains of lines blocking each other, with often only one line free at a time. From 251 the board grows a little again, to 29×46 at level 500, to make room for longer chains
- Main menu with Classic (and your save), Daily puzzle, Settings and Stats
- Daily puzzle (level 70–120 difficulty, new every day, separate from the classic levels) with a global fastest-time leaderboard (`worker/`; web only, the iPhone app shows your own times)
- Your stats: progress, stars, accuracy, time played, daily streaks and best rank
- Shaped boards: two classic levels in every ten (from level 6), and about one daily in five, are a heart, diamond, circle, ring, cross, hourglass, two blocks, arch, steps or wave
- Decoy corridors: from level 20 many lines look free but are blocked further down their way out
- Dot grid on every board showing empty squares
- Full-screen board: squares stay at least 26 px and big boards scroll; pinch (or ctrl/⌘ + wheel) to resize
- 3 lives per level; unlimited hints in the warm-up, then 3 per level
- Every level can be solved: the generator keeps a solving order and only adds a line where it fits into that order
- Minimal design: one slim header row with level, lives and icons for Hint, Restart and Settings, plus a thin progress line
- Level-cleared and out-of-lives sheets with a 3-star rating (one per life left), moves and best level
- One-time tip on the first level; light vibration on Android for moves and mistakes
- Lines slide out along their own path when cleared
- Five relaxing ambient tracks generated live in the browser, each with its own sound (Drift: pads and bells; Tide: waves over a deep drone; Glow: slow electric-piano arpeggio; Night: crickets and flute; Lull: a soft flute tone drifting down over a warm drone; no audio files), soft sound effects
- Auto, Light or Dark theme and eight line colours in Settings, Line spacing (Normal, Roomy, Extra) for easier taps, keyboard play (Tab to a line, Enter to move it), reduced-motion support
- Plays offline after the first visit (service worker in `sw.js`)
- Saves automatically: the level you reached and the level in progress (lines cleared, lives, hints), so you can close it and continue later on that device

## iPhone app

`app/` wraps the same game for the App Store, named **Arrowcalm** there (the build swaps the name), with Capacitor, built in the cloud by Codemagic (`codemagic.yaml`). In the app, levels 1–20 and the daily puzzle are free and one purchase unlocks the rest. Steps: `docs/APP_STORE.md`; listing text: `docs/STORE_LISTING.md`; screenshots: `node tools/store-shots.cjs`; test: `node test/app.e2e.cjs`.
