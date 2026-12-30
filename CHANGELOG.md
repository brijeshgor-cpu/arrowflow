# Changelog

Every change gets a version number. The game shows the current one in Settings, and each version has a git tag.

## App name (2026-12-31): Pointivo on the App Store

- Renamed again: the iPhone app is Pointivo (App Store: "Pointivo: Arrow Puzzle"), because Arrowcalm already exists on Google Play. Pages moved to bg27studios.com/pointivo/; the old addresses redirect.

## App name (2026-12-31): Arrowcalm on the App Store

- The iPhone app is called Arrowcalm (App Store: "Arrowcalm: Arrow Puzzle"), because ArrowFlow was already taken there. The web game keeps the name ArrowFlow.
- Support and privacy pages moved to bg27studios.com/arrowcalm/.

## v1.28 (2026-12-31): No leaderboard in the iPhone app

- The iPhone app has no online leaderboard and never contacts a server: finishing the daily puzzle shows your time, best time and streak. This keeps the App Store privacy label at "Data Not Collected".
- The web version keeps the leaderboard.

## Leaderboard (2026-12-31): nickname filter

- The daily leaderboard refuses offensive nicknames (swear words, slurs, sexual terms, and disguised spellings like "f u c k" or "sh1t") and names that could pass for ArrowFlow, BG27 or Apple. Ordinary names such as Scunthorpe, Essex or Dickens still work.
- Offensive names already on a board show as "Player". Reported names can be removed without an update.

## v1.27 (2026-12-30): Ready for the iPhone app

- The iPhone app (in `app/`) is built from the same game. In the app, levels 1–20 and the daily puzzle are free, and one purchase unlocks levels 21–500. Restore purchase is in Settings.
- The web version is unchanged and stays fully free.
- In the app: real vibration on taps, saves copied to the app's own storage, no test runs.
- Small phones (320 px wide) hide the tier name in the header so it no longer runs into the lives.

## v1.26 (2026-12-21): Line spacing

- Settings → Line spacing: Normal (default, unchanged), Roomy or Extra. Boards are shown with squares of at least 26, 36 or 46 px, so there is more room between lines for bigger fingers. Lines keep their thickness.
- Bigger spacing means more scrolling on large boards. Board size and pinch still work, and the choice is saved on the device. Stars and daily times are unaffected.

## v1.25 (2026-12-21): Better on phones

- Android back button (and browser back or swipe back): closes Settings, Stats or the leaderboard, then goes from the board to the menu. On the menu it leaves the game as usual.
- Bigger touch areas: the music switch and the line colour swatches respond to taps just outside them (about 44 px).
- On narrow phones, Track and Lines get full-width rows, so the five tracks fit on one line and the eight colours sit in one row. Settings buttons are taller.
- The nickname box scrolls into view above the keyboard.
- No long-press callout on the board, no text resizing when an iPhone is turned sideways, and Android can add it to the home screen as a full-screen app.

## v1.24 (2026-12-21): Lull added, Bloom retired
- **Lull**, a new track: a soft, rounded flute-like tone with a gentle wobble, drifting down in slow phrases from high to low over a warm low drone, in C major. Every phrase is generated fresh, so it never repeats.
- **Bloom** is removed (Rain went in v1.23). The tracks are now Drift, Tide, Glow, Night and Lull. If Rain or Bloom was your track, you're moved to Drift.
- All five tracks sit within about 4 dB of each other in loudness.

## v1.23 (2026-12-21): Bloom replaces Rain
- **Bloom**, a new track in Rain's place: a garden morning with light birdsong (two birds, one higher), a soft breeze that rises and falls, and slow harp plucks that open each bar with a rolled chord.
- If Rain was your track, you now get Bloom.
- Bloom's loudness matches the other tracks.

## v1.22 (2026-12-21): five distinct music tracks
- The four extra tracks shared Drift's recipe (pads, bass, random bells) and sounded alike. Each now has its own instruments, all slow and calm:
  - **Drift** (default): unchanged.
  - **Rain:** rainfall with a soft low body and the odd drip, and a slow felt piano.
  - **Tide:** waves rolling in and out twice every 14 seconds over a deep open drone, with a distant gliding call now and then.
  - **Glow:** a warm electric-piano arpeggio at a slow walking pace, a soft bass on beats one and three, and a faint record crackle.
  - **Night:** crickets, a low hush of strings and a breathy flute playing short phrases.
- The tracks' loudness is evened out (within about 4 dB of each other, the new ones a little softer than Drift).
- Move sounds still follow the chosen track's key.

## v1.21 (2026-12-21): line colours
- **Settings → Lines:** pick the colour of the lines: Default (black in light mode, white in dark), Red, Orange, Amber, Green, Blue, Purple or Pink. Each colour has its own shade for light and dark mode. Saved on the device.
- Default looks exactly as before.
- With a colour picked, the hinted and pressed line shows in black or white so it stands out. With red lines, a wrong tap flashes black or white instead of red.

## v1.20 (2026-12-21): 500 levels
- **Classic now has 500 levels.** Two new tiers: **Legend** (251–375) and **Mythic** (376–500).
- Levels 1–250 are unchanged, and so are the dailies. Saves, stars and stats carry over. If you had already cleared level 250, you continue at 251.
- 251–500 follow the same rules: difficulty from depth (longer chains of lines blocking each other), and two shaped boards in every ten levels, each shape about once every 50 levels.
- A 25×40 board runs out of room at about 60 steps, so from 251 the board grows a little, to 29×46 at level 500:

  | Level | Board | Lines | Steps (longest blocker chain) |
  |---|---|---|---|
  | 250 | 25×40 | 122 | 56 |
  | 300 | 26×42 | 123 | 60 |
  | 375 | 27×43 | 145 | 64 |
  | 435 | 28×45 | 152 | 67 |
  | 495 | 29×46 | 159 | 73 |

## v1.19 (2026-12-21): difficulty from depth, not size
- **Deeper puzzles:** the generator now tracks, for every line, how long the chain of lines blocking it is. From level 6 it increasingly prefers lines that extend the longest chains and keep each step narrow, so later levels need more tracing of what blocks what.
- **Boards stop growing at level 100** (25×40, about 100–115 lines). Levels 100–250 get harder through depth instead of size, with much less scrolling on a phone.
- The chain of moves to clear a board is longer, and far more steps leave only one line free:

  | | v1.18 | v1.19 |
  |---|---|---|
  | Level 100 | 25×40, 95 lines, 28 steps, 17% with one free line | 25×40, 102 lines, 46 steps, 38% |
  | Level 200 | 33×53, 152 lines, 39 steps, 11% | 25×40, 114 lines, 51 steps, 40% |
  | Level 245 | 45×45, 168 lines, 45 steps, 14% | 31×31, 104 lines, 53 steps, 46% |
  | Daily | 25×41, 99 lines, 31 steps, 20% | 25×41, 113 lines, 50 steps, 33% |

  (Averages of 5 boards. A step means clearing every free line at once, so the step count is the longest chain of blockers.)
- **Daily:** the new rules start with Daily #2 (21 Dec). Daily #1 keeps its board and leaderboard.
- Every classic level from 6 has a new board, so a level in progress starts fresh. Your unlocked level, stars and stats are kept.
- The leaderboard server was updated to match.

## v1.18 (2026-12-21): shaped boards
- **Shaped boards** in both modes: heart, diamond, circle, ring, cross, hourglass, two blocks, arch, steps and wave. The lines and the dot grid fill only the shape.
  - **Classic:** from level 6, two levels in every ten, at random places in each ten. Every shape turns up about once every 50 levels (48 shaped levels in all).
  - **Daily:** about one day in four or five, from puzzle #2. Today's puzzle (#1) is unchanged.
  - Shaped boards are a little bigger to make room for the shape, with somewhat fewer lines (about 50–115). Decoys still apply.
- About one classic level in five changed (the shaped ones). A save on one of those levels starts the level fresh.
- The leaderboard server was updated to rebuild shaped dailies.

## v1.17 (2026-12-21): main menu, daily at level 70–120
- **Main menu**, shown when the game opens and from the new menu button (top left; a red dot means today's daily is waiting):
  - **Classic:** a short description, your tier and your save ("Level 40 saved: 5 of 81 lines cleared, 3 lives left"), with Continue or Play and "Start level N again".
  - **Daily puzzle:** a short description, today's number and status (not played, in progress with your time, or done with your time and rank), Play/Continue/See results, the leaderboard and your streak.
  - **Settings** and **Stats**.
  - The daily timer pauses while the menu is open (it hides the board).
- **Daily difficulty:** now a random level-70 to level-120 difficulty each day (was 150–250). Boards are about 24×35 to 26×45 with 85–125 lines. Still generated from its own seeds and board shapes, never a classic level.
  - Today's puzzle (#1) changed with this; a daily in progress on the old board starts fresh.
  - The leaderboard Worker was redeployed with the same generator.
- The calendar icon in the header is replaced by the menu.

## v1.16 (2026-12-21): daily puzzle, global leaderboard, stats, calmer clears, five music tracks
- **Daily puzzle** (calendar icon in the header; a red dot means today's is waiting):
  - one new board a day for everyone, by UTC date (midnight UK time in winter);
  - always at least level-150 difficulty (each day picks 150–250 at random), from its own seeds and board shapes, so it's never a classic level;
  - played against the clock, with no lives and no hints: each blocked tap adds 10 seconds;
  - the timer runs only while the game is on screen, and your daily progress saves like the levels do;
  - tap the calendar again (or "Back to level N" in Settings) to return to your levels.
- **Global daily leaderboard** (trophy icon in the daily, and after you finish): fastest time first. Today and Yesterday tabs.
  - Pick a nickname the first time you post. It's claimed for your device, like Word Rush.
  - The server rebuilds the day's board, replays your taps and checks the time, so made-up times are refused.
  - You need a connection when you open the daily for it to be ranked; one time per nickname per puzzle.
  - Runs on a new Cloudflare Worker, `bg27-arrowflow` (see `worker/`).
- **Your stats** (Settings): level reached and progress through the tiers, stars earned, three-star levels, lines cleared,
  tap accuracy, hints used, time played; daily days played, best and average time, current and best streak, best rank.
  Stars count from this version on.
- **Calmer clears:**
  - lines glide out slowly with an ease-in-out and fade gently;
  - the dots fill in along the line's path behind it;
  - clearing a level sends a slow ripple of light across the dot grid before the results card;
  - softer, slower level-clear chime.
- **Five music tracks** (Settings → Track), all generated live, crossfading when you switch:
  - Drift: the original;
  - Rain: minor and mellow over soft rain;
  - Tide: slow swells over the sound of the sea;
  - Glow: warm electric-piano chords;
  - Night: sparse music box in a minor key.
  Move sounds follow the track's key.

## v1.15 (2026-12-21): softer move sound
- The sound when a line slides out is softer:
  - less than half as loud (about 8 dB quieter), level with the music's own bell notes;
  - a gentler start (25 ms fade-in instead of 5 ms), so no click;
  - more muffled (filtered at 1.5 kHz instead of 2.6 kHz);
  - no jumps up an extra octave every fifth move: notes stay in one comfortable range of the same pentatonic scale.
- The blocked and level-cleared sounds are unchanged.

## v1.14 (2026-12-21): play offline
- A service worker (`sw.js`) keeps a copy of the game, its icons and fonts on the device after the first visit. It then plays with no connection: in the browser, from the home-screen app, or in airplane mode.
- Online, the page still checks for a new version first (waiting at most 4 seconds), so updates arrive as before.
- Settings shows "Ready to play offline" once the copy is saved.
- Saved progress was already on the device, so it works offline too.

## v1.13 (2026-12-21): save and continue
- The level in progress saves itself after every move: lines cleared, lives, moves and hints used.
- Close the app or reload and you continue exactly where you left off, with a "Welcome back: level N, X of Y lines cleared" note.
- Restart starts the level fresh. Clearing a level or running out of lives clears the save.
- Test runs (`?level=N`) never touch your saved game.
- If a future update changes a level's layout, the old save for that level is ignored and the level starts fresh (each save carries the board's fingerprint).

## v1.12 (2026-12-21): app icon
- New app icon: a dark tile with the dot grid, one winding green line and two white lines, each ending in an arrowhead.
- Used for the browser tab, "Add to Home Screen" on iPhone (`apple-touch-icon`, 180 px), and Android and desktop installs (`manifest.webmanifest`, 192 px and 512 px). Opened from the home screen, the game runs full screen with no browser bar.
- Source: `icons/icon.svg`. PNG sizes are in `icons/`, including a 1024 px version for an App Store listing.

## v1.11 (2026-12-21): much harder from level 20, dot grid on every board
- Dot grid on every board, in all sizes. Dots mark empty squares, and a line's squares show dots once it's cleared, so you can see each line's way out.
- Decoys: the generator keeps open corridors in front of many blocked lines, so they look free but a line further down blocks them. You now have to follow each arrow's whole path instead of glancing at the square in front of it.
  - share of lines that look free but are blocked: about 1% before; now about 20% at level 20, 33% at 50, 50% from level 75 on;
  - average gap between a blocked arrow and its blocker: 0.1 squares before, now about 2–2.5 from level 75;
  - freeing a line now frees lines about 5–6 squares away, not the one right next to it, so you can't just follow a chain.
- Boards grow sooner: level 100 is 25×40 with about 107 lines (was 24×38 with 98).
- From level 20 each level is the trickier of two generated boards.
- All 250 levels can still be solved; each builds in under 90 ms.

## v1.10 (2026-12-20): try any level
- Add `?level=N` to the address to try any level (for example `?level=100`). It shows "· test" next to the tier.
- A test run never changes your saved level, unlocked levels or best level. Clearing it offers "Back to your level N".

## v1.9 (2026-12-20): full-screen board, Settings, themes
- The board takes almost the whole screen. The header is one slim row: level and tier, lives, and three small icons (Hint with a count badge, Restart, Settings).
- Settings (gear icon) holds:
  - Music on/off;
  - Theme: Auto, Light or Dark (remembered on the device);
  - Board size: smaller, fit, bigger;
  - Next level (when it's unlocked);
  - the version number.
- Removed the bottom button bar, the "lines left" and move counters, and the version line. A thin progress line stays under the header. Moves still show on the level-cleared card.
- Big boards keep grid squares of at least 26 px and scroll instead of shrinking:
  - phones in portrait fill the screen width; level 100 is about 632×996 px, level 250 about 944×1516 px;
  - scroll with one finger; a scroll never moves a line (a tap only counts if the finger barely moved and the board didn't scroll);
  - pinch to resize, or ctrl/⌘ + scroll wheel on a computer.
- A hint scrolls the board so the line it points out is in the middle.

## v1.8 (2026-12-20): 250 levels, much bigger boards, zoom
- 250 levels. Tiers: Beginner (1–5), Challenging (6–30), Hard (31–70), Expert (71–120), Master (121–180), Grandmaster (181–250).
- Boards and line counts rise sharply from level 6:
  - level 6: 14×22, about 56 lines (was 10×16, about 28);
  - level 100: 24×38, about 98 lines;
  - level 250: 36×58, about 207 lines, 97% full.
- Clearing takes about 20–55 rounds of moves after the beginner levels. Every level can be solved, and each builds in under 50 ms.
- Zoom and pan for big boards:
  - pinch with two fingers, drag with one finger when zoomed in, or use the mouse wheel;
  - +, − and whole-board buttons sit under the board, shown only when a board needs them;
  - you can zoom in until a grid square is about 44 px.
- A hint scrolls the zoomed view to the line it points out.
- Faster checks for blocked lines and hints, so boards with hundreds of lines stay smooth.

## v1.7 (2026-12-20): thin lines, dense challenge boards
- Thin lines (1.2–1.8 px on screen) with small solid arrowheads, on every board size. The dot grid is hidden on big boards.
- Levels 1–5 are Beginner: small boards, mostly free lines.
- From level 6 it gets much harder. The board jumps to 10×16, packed about 90% full with long, winding lines.
- The board keeps growing to 22×35 by level 100, with about 80 lines and 97% full.
- Lines go straight more often and run up to 30 cells, so they snake across the board. A second pass fills leftover gaps with short lines.
- Trickiness is strong from level 6 and at full strength by level 25. Usually only 1–4 lines can move at the start.
- Tiers renamed: Beginner, Challenging, Hard, Expert, Master, Grandmaster.
- Taps always pick the nearest line, which is more accurate on dense boards.

## v1.6 (2026-12-20): much harder sooner, relaxing music
- Difficulty split in two:
  - Puzzle trickiness ramps quickly after the warm-up: about half strength by level 12 and full by level 30.
  - Board size and line count keep growing to level 100.
- Level 12 now has about 24 lines on 7×10, about 2 free at the start and about 12 rounds to clear. It was about 18 lines, 7 free and 5 rounds.
- Level 100: about 46 lines on 12×17, 95% full.
- Original ambient music, generated live in the browser with no audio files:
  - slow soft-pad chords and a quiet bass;
  - wandering bell notes, with echo and reverb.
- Soft sounds for moving a line, a blocked line and clearing a level.
- Music button in the dock. It's on by default and starts on your first tap, because browsers block sound until you interact. Your choice is remembered, and the music pauses when the app is in the background.

## v1.5 (2026-12-20): more arrows, bigger boards, real puzzles
- Harder now means more lines on a bigger board: about 10 lines on a 5×7 grid at level 1, rising to about 44 on 12×17 at level 100. Boards go from about 70% full to about 93% full.
- New level generator. It keeps a solving order and inserts each new line after every line in its way out, and before every line it blocks. Lines can now depend on each other in both directions, so boards are tangled but always solvable.
- On harder levels it tries up to 30 options for each line and keeps the one that:
  - starts out blocked;
  - blocks other lines;
  - has a long way out, so it looks free while a far line is in the way;
  - doesn't point straight off the edge.
- Result: at level 1 about 6 lines can move at the start and the board clears in about 3 rounds. By level 100, only 1–5 lines can move at the start and clearing takes 20 or more rounds.

## v1.4 (2026-12-20): 100 levels, harder curve, smoother taps
- 100 levels in six tiers, shown above the level number: Warm-up (1–5), Easy (6–20), Medium (21–40), Hard (41–65), Expert (66–90), Master (91–100).
- Difficulty rises steadily after the warm-up: the grid grows from 5×7 to 10×15, the board gets fuller, and new lines are placed in the way of free ones, which builds longer chains of blockers. Clearing the board takes 2–3 rounds of moves early on and 8–10 by level 100. Every level can still be solved.
- 3 lives on every level. Hints are unlimited in the warm-up, then 3 per level.
- Next only moves to levels you've already unlocked. Clearing level 100 shows a finish screen.
- Smoother taps: the board can no longer scroll, so iPhone Safari stops cancelling taps that move slightly. Taps allow up to 22 px of drift, and a tap Safari still cancels is counted if it was short.
- Smoother slide: lines start moving at once and glide to a stop, and long slides are shorter.

## v1.3 (2026-12-20): version at the bottom
- The version number moved from the header to a small line under the controls.

## v1.2 (2026-12-20): smoother tapping
- Taps work while another line is still sliding out. Before, the game ignored taps for up to about 0.8 s after each move, so a quick second tap had to be repeated.
- Taps register when the finger lifts, with up to 14 px of drift allowed. A longer swipe is ignored.
- A tap that lands just off a line, up to about half a cell away, picks the nearest line.
- The line lights up the moment your finger touches it.
- Double-tap zoom is turned off for the whole page.
- Version number shown in the header.

## v1.1 (2026-12-20): modern, minimal redesign
- Full-screen layout; slim header with level, lives, progress bar and move counter.
- Thinner lines with open chevron arrowheads.
- Icon dock for Restart, Hint and Skip.
- Result sheets with a 3-star rating, moves and best level.
- First-level tip, vibration on Android, home-screen settings.

## v1.0 (2026-12-20): first release
- Arrow puzzle with generated levels that are always solvable, three lives, hint, restart and next level.
