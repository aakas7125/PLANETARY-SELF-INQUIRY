# Cursor return — HQ-CURSOR-2026-12-31-003 / INITIAL-1

- Task ID: HQ-CURSOR-2026-12-31-003
- Issue: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/294
- PR: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/pull/295
- Cycle: INITIAL-1
- Starting main SHA: `7e748a5a545b0280bb9bf14ecb02b63a5e8ca35a`
- Branch: `cursor/hq-cursor-2026-12-31-003-vertical-lazy-loading`
- VALIDATED_IMPLEMENTATION_HEAD: `314f36cff6da192ebf7686efac305af01402e17a`
- EVIDENCE_RETURN_HEAD: `2e7dc77a012eb644aaec242ea81d28c525179006`
- Self-merge: NO
- Executor result: VERIFIED_FOR_HQ_REVIEW

Durable Issue status was not written. Native Issue-write and PR-body update actions are unavailable. This artifact is transport/evidence only.

## Scope implemented

Isolated successor preview at `design-prototypes/HQ-CURSOR-2026-12-31-003/`, copied from merged `design-prototypes/HQ-CURSOR-2026-12-31-002/`.

- Protect Four remains the immediate first page, with one destination pair, labelled name inputs, quiet footer, and the existing palette.
- Ordinary continuous vertical scrolling below Protect Four reveals Household Ledger, then Dependencies, then Framework, then the closing reflection. No extra edge gesture is required to swap whole panels.
- Lower sections stay unmounted on fresh load and mount when they approach the viewport or a direct hash/click asks for them. Once mounted they stay mounted.
- Climate Change & Injustice remains a deliberate separate choice, including rightward navigation and the accepted picture-frame story.
- Helper labels were updated only where the old extra-gesture wording no longer matched actual behaviour.
- File preview lazy behaviour is deferred mounting/rendering. The standalone HTML still contains the full bundle; initial downloaded bytes are not reduced.
- Eventual app adoption could use dynamic `import()` and native lazy image loading. `app/**` was not changed.
- No backup, deploy/stable, source-registry, AP, contract, hosting, Render, or release change.
- Prior prototypes 002, 001, 010, and 007 unchanged. Backup and deploy/stable remain `9c097fb3ca40cfe24dbf687e315be8015ba14c58`.

## Changed implementation files

- `design-prototypes/HQ-CURSOR-2026-12-31-003/README.md`
- `design-prototypes/HQ-CURSOR-2026-12-31-003/build.mjs`
- `design-prototypes/HQ-CURSOR-2026-12-31-003/index.html`
- `design-prototypes/HQ-CURSOR-2026-12-31-003/package.json`
- `design-prototypes/HQ-CURSOR-2026-12-31-003/vite.config.ts`
- `design-prototypes/HQ-CURSOR-2026-12-31-003/src/hero.tsx`
- `design-prototypes/HQ-CURSOR-2026-12-31-003/src/main.tsx`
- `design-prototypes/HQ-CURSOR-2026-12-31-003/src/preview.css`
- `design-prototypes/HQ-CURSOR-2026-12-31-003/src/story-frame.tsx`

Lease claim commit: `2f04b4d9f4b323b18bb19ddc3d33621f7ce28b3c`.

HTML SHA-256: `5f3d3a7102f8a0913131ae10723a22e4f539a6da400fd8c845948dbea39aa29e`  
HTML bytes: `770464`  
007 story-block SHA-256: `1ae33ec890c5f8544c151552b2faa6309a67f7966ad0bd45a5c19772acdceac4`  
Preserved 002 HTML SHA-256: `16a6398363488faa968098f2b25b3789844605eac5da770d875572e369384f34`  
Preserved 001 HTML SHA-256: `bf87cab85e3aaaf33f160296d50814ab4c80319020a5c4c8427ec7bacc9f4ad0`  
Preserved 010 HTML SHA-256: `bbca97987132ab487ebce5d6781c52790d873a3325be62c8f8ef4753b6df0f2b`  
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

## Checks actually run on the validated implementation head

Opened `file:///agent/repos/PLANETARY-SELF-INQUIRY/design-prototypes/HQ-CURSOR-2026-12-31-003/index.html` at 320×720, 390×844, and 1280×800. Chrome checks: 83/83 passed.

Fresh-load DOM / instrumentation:

- Protect Four title and four default name values present
- `#ledger`, `#proof`, `#framework`, `#close`, calculator text, and climate `article.story` absent
- `window.__PSI_LAZY__.mounts` all false
- lazy-slot tops at 1280: ledger 1068, dependencies 1228, framework 1388, close 1548 against viewport 800
- exactly one home destination nav and two destination cards

Ordinary scroll:

- uninterrupted wheel scroll mounted ledger, then dependencies, then framework
- no panel swap; ledger default `17.3 t` / `4.34 t`
- names remained the default store values after scrolling
- scrolling back up left sections mounted; no remount events after the first mount

Direct navigation and persistence:

- destination card click opened ledger
- browser Back returned home
- `#proof` mounted ledger and dependencies
- `#story` opened the climate story with picture-window mode at 1280
- typed names Ada/Ben/Cara/Dev persisted across ledger/home
- preview and live app: Mumbai / Plant / 0 flights / 0 km / 2000 kWh → `8.62 t` / `2.16 t`
- preview reset restored `17.3 t` / `4.34 t`
- hash landings placed `#ledger`, `#proof`, `#framework`, and `#close` just below the sticky header at 320, 390, and 1280

Other:

- horizontal overflow 0
- keyboard Tab moved focus
- handler-level Ctrl-wheel left hash `#home` and `defaultPrevented=false`
- reduced-motion climate story opened
- short 390×500 viewport kept Protect Four usable and ledger unmounted
- no page errors

## Screenshots

- `INITIAL-1-home-320.png`, `INITIAL-1-home-390.png`, `INITIAL-1-home-1280.png`
- `INITIAL-1-ledger-320.png`, `INITIAL-1-ledger-390.png`, `INITIAL-1-ledger-1280.png`
- `INITIAL-1-dependencies-320.png`, `INITIAL-1-dependencies-390.png`, `INITIAL-1-dependencies-1280.png`
- `INITIAL-1-framework-320.png`, `INITIAL-1-framework-390.png`, `INITIAL-1-framework-1280.png`
- `INITIAL-1-climate-320.png`, `INITIAL-1-climate-390.png`, `INITIAL-1-climate-1280.png`
- `INITIAL-1-reduced-motion-1280.png`
- `INITIAL-1-short-viewport-390.png`

## Limitations

- Isolated offline preview only. Not production navigation and not a live homepage replacement.
- File preview defers mounting only; it does not split the network payload.
- Physical phone swipe and physical Ctrl-wheel zoom were not qualified beyond handler-level and headless checks.
- Journey and Principles remain explained destinations; the full phone inquiry route is not runnable here.
- Hosted routine CI is path-filtered for this preview-only change and is not claimed as passed.
- Human comprehension was not tested.

## Discrepancies

None against the authorized INITIAL-1 scope.

## Preserved gaps

- Production adoption, hosting, and public release remain later Owner/HQ gates.
- Genuine network deferral remains a later app-adoption question.
