# PT_Program — Full Body 5x Tracker

Phone-first workout tracker for Jeff Nippard's High Frequency Full Body program (5x/week, 10 weeks). Single-file HTML app, no backend, no dependencies. Live at **https://antduran.github.io/PT_Program/** via GitHub Pages (push to main → live in ~1 min). Anthony uses it on iPhone (Safari, Add to Home Screen) during real workouts.

## Architecture — read this before editing

- **`app_template.html` is the source of truth.** It contains all HTML/CSS/JS with two placeholders: `__PROGRAM_JSON__` (the 10-week program data) and `__VERSION__` / `__BUILDDATE__`.
- **`program.json`** is the program extracted from Jeff Nippard's official tracking spreadsheet: 10 weeks × 5 workouts × exercises with sets/reps/RPE/%1RM/rest/cues. Weeks 1–4 Block 1, 5–8 Block 2 (top sets/back-offs), 9 deload, 10 AMRAPs. Treat as read-only unless the program itself changes.
- **`index.html` is a build artifact — never edit it directly.** Build with `python3 build.py <version>`, which emits `index.html` (deploy copy) plus `fullbody5x-tracker-v<version>.html` (versioned archive).
- Everything stays in ONE file: inline CSS/JS, no CDN imports, no frameworks. This is deliberate (works offline-ish, trivially portable).

## Versioning & release rules (non-negotiable)

1. Semver: patch = fix/tweak, minor = new feature, major = data-format or program change.
2. Every user-visible change: bump version in the build command, add a CHANGELOG.md entry.
3. Commit message `vX.Y.Z`, tag `vX.Y.Z`, `git push --tags origin main`.
4. The running version shows at the bottom of the **More** tab — that's how Anthony verifies a deploy landed on his phone.

## Git workflow

- **`main` auto-deploys** — a push to `main` goes live on GitHub Pages in ~1 min, so `main` must only ever receive *tested* merges. Never push work-in-progress to it.
- **Non-trivial work happens on a feature branch**: `feat/<slug>` for features, `fix/<slug>` for fixes. Open a PR — the Playwright smoke test runs on every PR (`.github/workflows/smoke.yml`) and must be green before the branch merges.
- **Version + changelog + tag happen at merge**: bump the version (rebuild via `build.py`), add the CHANGELOG.md entry, and tag `vX.Y.Z` as part of landing the change (see the release rules above).
- **Trivial patches** (typo, doc tweak, tiny CSS nudge) may go **direct to `main`** — but only after the smoke test passes locally.

## Data safety (most important constraint)

All user data lives in `localStorage` key **`hffb5x-v1`** on Anthony's phone. It contains real logged workouts he cannot re-create. Never rename the key, never change schema shape without a migration in `load()` (see the existing pattern: missing fields get defaulted there). When in doubt, add fields, don't repurpose them. JSON backups stamp `appVersion`. State shape: `{settings:{units,theme,bar,wake,sound}, cycles:[{start,oneRMs}], sessions:[{cycle,week,day,date,ex:{idx:{sets:[{w,r,rpe,ck}],done,skip,sub,moved,note}},extra:[…]}], bw:[{date,w}], ui:{week,day,cycle}}`.

## Conventions

- Mobile-first, 390px viewport is the design target; big tap targets (44px checkboxes); bottom tab nav (Workout / History / Progress / More).
- Charts are hand-rolled SVG. Follow the existing style: 2px lines, r=4 dots with a 2px surface-colored ring, solid hairline gridlines, clean y-ticks, legend for ≥2 series (none for 1), crosshair + tooltip built with `textContent` (never innerHTML for user data), a table-view fallback. Series colors are CSS vars `--series-1` (blue) / `--series-2` (orange), validated for colorblind safety in light and dark — don't invent new chart colors.
- Light/dark via CSS custom properties + `prefers-color-scheme` + manual `data-theme` toggle. Add any new colors in all three scopes.
- Exercise identity across weeks uses `normKey()` (strips [TOPSET]/[BACK OFF] prefixes). History matching, charts, and "last time" chips depend on it.
- iOS quirks that already bit us: no `navigator.vibrate`; WebAudio needs a user-gesture unlock (handled); localStorage doesn't survive in file-preview contexts (that's why it's hosted); background tabs suspend timers (rest timer computes from timestamps for this reason).

## Testing

`test-smoke.mjs` runs a Playwright end-to-end pass (setup → log sets → move/skip/sub flows → charts → export → persistence). Setup once: `npm i playwright && npx playwright install chromium`. Run: `node test-smoke.mjs`. Requirements before any release: zero console/page errors, and eyeball the screenshots it drops (`shot-*.png`) for layout breakage at 390px in light AND dark.

## Backlog (agreed with Anthony, in rough priority)

- Warm-up pyramid calculator on main lifts (PDF scheme: bar×15, 50%×8, 60%×4, 70%×3, 80%×2, 85%×1 of working load)
- Service worker for true offline + proper PWA manifest/home-screen icon (adds files to repo — fine)
- PR detection ("new best e1RM" flag in the moment)
- Backup nudge when no export in ~2 weeks
- Push notifications for rest timer (bigger lift; iOS web push requires the PWA bits first)

## Content notice

The program data is Jeff Nippard's copyrighted work, included for personal use only. Keep the repo unlicensed (no MIT/GPL), keep the README credit section intact, and never publish the tracker for reuse with the program data embedded.
