# Cursor return — HQ-CURSOR-2026-12-31-001 / INITIAL-1

- Task ID: HQ-CURSOR-2026-12-31-001
- Issue: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/290
- PR: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/pull/291
- Cycle: INITIAL-1
- Starting main SHA: `e120d6d85d32ae8d3be5c13ddfcee691d7a5dc9f`
- Branch: `cursor/hq-cursor-2026-12-31-001-sticky-story-frame`
- VALIDATED_IMPLEMENTATION_HEAD: `11dd9e15c9d4c41c4357e406e9378b450bdfd53f`
- EVIDENCE_RETURN_HEAD: `6e14a9df99a606546a2cef1860352b4c5e885bc1`
- Self-merge: NO
- Executor result: VERIFIED_FOR_HQ_REVIEW

Durable Issue status was not written. Native Issue-write and PR-body update actions are unavailable. This artifact is transport/evidence only.

## Scope implemented

Isolated successor of merged prototype 010 at `design-prototypes/HQ-CURSOR-2026-12-31-001/`.

- Copied 010 home, Household Ledger, navigation cards, and directional press/scroll/swipe/back/edge behaviour, including the Ctrl-wheel exemption.
- Climate Change & Injustice remains closed until deliberately opened.
- In the climate story, a PSI-native picture window stays in place while nearby narrative sections scroll. The picture changes with already-approved 007 visuals: warming mechanism, living things, unequal contribution/burden range bars, then the already-approved work and reef drawings.
- Ordinary reading remains available. Reduced motion swaps pictures without a dissolve. A short viewport keeps the original static story flow.
- The accepted 007 story block remains embedded byte-identically. Facts, captions, and sources are unchanged.
- No `app/**`, backup-branch, deploy/stable, source-registry, AP, contract, hosting, Render, or release change.
- Prior prototypes 003–010 unchanged. Backup and deploy/stable remain `9c097fb3ca40cfe24dbf687e315be8015ba14c58`.
- No Apple media, branding, or product assets.

## Changed implementation files

- `design-prototypes/HQ-CURSOR-2026-12-31-001/README.md`
- `design-prototypes/HQ-CURSOR-2026-12-31-001/build.mjs`
- `design-prototypes/HQ-CURSOR-2026-12-31-001/package.json`
- `design-prototypes/HQ-CURSOR-2026-12-31-001/vite.config.ts`
- `design-prototypes/HQ-CURSOR-2026-12-31-001/index.html`
- `design-prototypes/HQ-CURSOR-2026-12-31-001/src/hero.tsx`
- `design-prototypes/HQ-CURSOR-2026-12-31-001/src/main.tsx`
- `design-prototypes/HQ-CURSOR-2026-12-31-001/src/preview.css`
- `design-prototypes/HQ-CURSOR-2026-12-31-001/src/story-frame.tsx`

Lease claim commit: `d27523effa3880e4ce836287bc1ba3b95e0f72f7`.

HTML SHA-256: `bf87cab85e3aaaf33f160296d50814ab4c80319020a5c4c8427ec7bacc9f4ad0`  
HTML bytes: `765969` (under 1 MB)  
007 story-block SHA-256: `1ae33ec890c5f8544c151552b2faa6309a67f7966ad0bd45a5c19772acdceac4`  
Preserved 010 HTML SHA-256: `bbca97987132ab487ebce5d6781c52790d873a3325be62c8f8ef4753b6df0f2b`  
Preserved 009 HTML SHA-256: `0729fd176ae0a4d7ffe3e19958c1260a5eab5800d63c6c514585de356ee70a98`  
Preserved 007 HTML SHA-256: `f8f576a4483a2bc532e158dd2f8e58d1e5cc2ae8377b45b3b4728417e651c474`

## Validation toolchain

- Isolated preview rebuild: Node `v24.24.0`, Vite `8.2.2`, app dependencies from locked `npm ci --ignore-scripts` with npm `11.19.0`
- Browser: Google Chrome `159.0.8154.112`, headless, `file://` URL
- Live-app comparison: existing app built with `npm run build` and served by `HOST=127.0.0.1 PORT=8081 node scripts/start-public-profile.mjs`
- npm used for locked install: `11.19.0`
- Lock SHA-256: `104703239f43470938d2c8f57e6996f0b9be51ee38e8db897ea22c826cd83188` unchanged
- Install command: `npm ci --ignore-scripts` in `app/` → exit 0
- App `npm test` / `npm run typecheck`: not required; no app files touched; not claimed
- App `npm run build`: run only to serve the existing homepage for ledger comparison; exit 0
- Isolated preview rebuild exit 0; story hash check exit 0
- Rebuild of the validated implementation head reproduced HTML SHA-256 `bf87cab85e3aaaf33f160296d50814ab4c80319020a5c4c8427ec7bacc9f4ad0`

## Checks actually run on the validated implementation head

Opened `file:///agent/repos/PLANETARY-SELF-INQUIRY/design-prototypes/HQ-CURSOR-2026-12-31-001/index.html` at 320×720, 390×844, and 1280×800. Chrome checks: 127/127 passed.

- Horizontal overflow: 0 on home and climate
- On open, ledger and climate panels are hidden
- Home-end cards Household Ledger and Climate Change & Injustice are visible
- Press, downward wheel, and rightward wheel open the matching 010 destinations
- Default Household `17.3 t` and Each of the four `4.34 t` on preview and live app
- Non-sensitive test input on both preview and live app: Mumbai, Plant, 0 flights, 0 km, 2000 kWh → `8.62 t` / `2.16 t`
- Reset restored defaults on both preview and live app
- Climate return and Back / Home work
- Handler-level Ctrl-wheel at home: hash stayed `#home`, `defaultPrevented=false`
- Desktop consecutive stuck-frame positions kept the same bounding box while stage content changed
- Forward scroll advanced warming → living → burden; backward scroll restored warming
- Chart range labels and `0%` / `50%` / `100%` scale remained inside the frame
- Ordinary reading restores the original in-flow 007 illustrations
- Short 390×560 viewport uses ordinary static flow
- Reduced motion reports no dissolve
- Direct `#climate-injustice` opens the climate panel and brings that section into view
- Source links and Sources and learn more remain usable
- Climate panel native scroll is not trapped
- Network requests other than `file://`: none
- Page errors: none
- 007 story block in the delivered HTML remains byte-identical to the accepted 007 prototype

## Screenshots

- `INITIAL-1-home-end-{320,390,1280}.png`
- `INITIAL-1-frame-warming-{320,390,1280}.png`
- `INITIAL-1-frame-living-{320,390,1280}.png`
- `INITIAL-1-frame-burden-{320,390,1280}.png`
- `INITIAL-1-frame-back-warming-{320,390,1280}.png`
- `INITIAL-1-plain-reading-{320,390,1280}.png`
- `INITIAL-1-short-viewport-390.png`
- `INITIAL-1-reduced-motion-1280.png`

## Preserved gaps

- No human-comprehension result
- No deployment, hosting, or production adoption
- Journey and Principles are explained, not executed
- Phone inquiry shows the existing homepage bridge; `/smartphone` is not runnable here
- Current app name fields default to `You`, `The one beside you`, `A child`, `A parent`, matching the live homepage
- Physical trackpad pinch / browser-zoom and physical swipe remain pending beyond the handler-level Ctrl-wheel and synthetic wheel tests
- Compact mobile picture window uses a stacked warming flow; ordinary reading keeps the 010/007 in-flow layout
- Routine CI is path-filtered to `app/**` and `.github/workflows/app-routine.yml`; hosted check runs on the implementation and return heads were 0. This return does not claim hosted CI passed. ROUTINE_CI: NOT_APPLICABLE

## Discrepancies

None against the authorized preview scope.

## Executor result

VERIFIED_FOR_HQ_REVIEW
