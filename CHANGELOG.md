# Changelog

Every change gets a version number. The game shows the current one at the bottom of the screen, and each version has a git tag.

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
