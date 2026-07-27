# Full Body 5x Tracker

A single-file, phone-first workout tracker for [Jeff Nippard's High Frequency Full Body program](https://jeffnippard.com) (5x/week, 10 weeks: two 4-week blocks + deload + AMRAP testing). Built for personal use because logging sets in the Google Sheets mobile app mid-workout is miserable.

**Live app:** https://antduran.github.io/PT_Program/

## Using it

Open the link on your phone (Safari on iOS), then **Share → Add to Home Screen**. It launches full-screen like a native app. On first run, set your units and 1RMs for squat, bench, deadlift, and OHP — the app computes all %1RM working weights from those.

All data stays on your device (browser localStorage). Nothing you log is sent anywhere or visible at the public URL — every visitor gets their own empty copy. Use **More → Download full backup** periodically; backups are stamped with the app version and date.

## Features

Per-set weight/reps/RPE logging with tap-to-check sets and auto-fill · last-session numbers on every exercise · countdown rest timer with chime · plate calculator (tap any underlined weight) · screen wake lock · exercise substitutions (program-approved alternatives), skip, and move-to-another-day · cycle-at-a-glance grid · progression charts (top set + estimated 1RM) · cycle summaries and next-cycle 1RM suggestions · multi-cycle support · bodyweight log · CSV export for spreadsheets · JSON backup/restore · light/dark.

## Architecture

One self-contained HTML file (`index.html`) — no build step, no dependencies, no backend. The 10-week program (exercises, sets, reps, RPE targets, %1RM loads, rest, cues) is embedded as JSON; the current app version is shown at the bottom of the More tab. See [CHANGELOG.md](CHANGELOG.md) for release history; releases are git-tagged (`v3.0.0`, …).

## Credit & content notice

The training program itself — exercise selection, set/rep/RPE schemes, coaching cues — is the work of **Jeff Nippard** and is included here solely for personal use in tracking my own training. It is his copyrighted product: buy it at [jeffnippard.com](https://jeffnippard.com). This repo's tracker code is my own; the program content is not mine to license, so this project is **not** open for reuse with the program data included.
