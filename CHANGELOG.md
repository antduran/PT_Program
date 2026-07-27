# Full Body 5x Tracker — Changelog

Versioning: MAJOR.MINOR.PATCH — major = data-format or program changes, minor = new features, patch = fixes/tweaks. The running version is shown at the bottom of the More tab and stamped into JSON backups.

## v3.1.0 — 2026-07-27
- New: reorder exercises within a workout. Tap **Reorder** at the top of the workout to switch to compact rows with a drag handle and up/down arrows; **Done** returns to the full cards. Order is saved per session (covers program exercises and moved-in extras) and defaults to program order — earlier sessions are untouched. Reordering never changes the program or other weeks.

## v3.0.1 — 2026-07-27
- Fix: "Move to another day" no longer offers workouts that are already complete (this week's days and next week's same-day alike). If every other workout is complete, the sheet explains the options instead.

## v3.0.0 — 2026-07-26
First versioned release. Adds on top of v2:
- Plate calculator (tap underlined target load, or exercise ⋯ menu); configurable bar weight; closest-real-load hint for impossible weights
- Rest timer counts down from prescribed rest, chime + vibrate at zero (sound toggle in More), overage shown in green
- Screen wake lock while the app is open (toggle in More)
- Cycle-at-a-glance grid in History (10 wks × 5 days, ✓/◐, tap to jump); day chips show ◐ when started
- Bodyweight log in Progress: daily entry, trend chart, recent list, own CSV export
- Version shown in More tab; backups named and stamped with version + date

## v2 (unversioned) — 2026-07-26
- Substitute exercise (program-approved suggestions from the PDF, free text, recently used)
- Move exercise to another day (tagged both sides, undoable)
- Skip exercise; workout completion accounts for skips/moves
- CSV export gained Status column

## v1 (unversioned) — 2026-07-26
- Initial app: 10-week program embedded, per-set weight/reps/RPE logging, %1RM loads from per-cycle 1RMs, last-time chips, rest timer (count-up), history, progression charts (top set + e1RM), cycle summaries, suggested 1RMs, multi-cycle, CSV/JSON export & restore, light/dark.
