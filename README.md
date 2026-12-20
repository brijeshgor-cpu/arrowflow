# ArrowFlow

A minimal arrow puzzle game in one HTML file.

Each line on the grid ends in an arrow. Tap a line and it slides out the way it points, but only if nothing is in its path. If another line blocks it, you lose one of your three lives. Clear every line to finish the level.

## Play

Open `index.html` in any browser. There's no build step and nothing to install.

To host it for free, turn on GitHub Pages (Settings → Pages → Deploy from branch → `main`, folder `/`).

## Versions

See [CHANGELOG.md](CHANGELOG.md). The current version shows at the bottom of the screen.

## Features

- 100 levels in six tiers (Warm-up, Easy, Medium, Hard, Expert, Master); grids grow from 5×7 to 10×15 with longer chains of blockers
- 3 lives per level; unlimited hints in the warm-up, then 3 per level
- Every level can be solved: a line is only added if its way out is clear of the lines placed before it
- Full-screen, minimal design: slim header with level and lives, progress bar and move counter, icon dock (Restart, Hint, Skip)
- Level-cleared and out-of-lives sheets with a 3-star rating (one per life left), moves and best level
- One-time tip on the first level; light vibration on Android for moves and mistakes
- Lines slide out along their own path when cleared
- Light and dark mode, keyboard play (Tab to a line, Enter to move it), reduced-motion support
- Remembers the level you reached on that device
