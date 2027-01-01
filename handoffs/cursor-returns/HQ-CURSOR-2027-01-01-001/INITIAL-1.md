# Cursor return — HQ-CURSOR-2027-01-01-001 / INITIAL-1

- Task ID: HQ-CURSOR-2027-01-01-001
- Issue: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/296
- PR: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/pull/297
- Cycle: INITIAL-1
- Starting main SHA: `e7bf7a2c95770ba1b38e08f54f67947a8abeb7b2`
- Branch: `cursor/hq-cursor-2027-01-01-001-remove-large-section-buttons`
- VALIDATED_IMPLEMENTATION_HEAD: `cb9897ae9b9b49652c041d9763963b256fc42f54`
- EVIDENCE_RETURN_HEAD: recorded in the same-cycle lease after this evidence commit
- Self-merge: NO
- Executor result: VERIFIED_FOR_HQ_REVIEW

Durable Issue status was not written. Native Issue-write and PR-body update actions are unavailable. This artifact is transport/evidence only.

## Scope implemented

Isolated successor preview at `design-prototypes/HQ-CURSOR-2027-01-01-001/`, copied from merged `design-prototypes/HQ-CURSOR-2026-12-31-003/`.

- Removed oversized colored EndChoices blocks and their headings/hints after the first Back / Home, across Ledger, Dependencies, Framework, Closing reflection, and the separate panels.
- Did not replace them with another oversized navigation pattern. Framework now flows into Closing reflection with the compact close toolbar only.
- Kept the two landing destination cards beside the editable name fields.
- Kept compact Back / Home, header section links, and per-panel back controls.
- Ordinary downward scrolling still reveals Ledger → Dependencies → Framework → Closing. Climate remains a separate deliberate choice with the existing picture window.
- Skip to content was reproduced as a regression on #295/#003: `#main` was intercepted as a Home route. Keyboard skip on Climate left Climate and returned Home; skip on Framework reset toward Home. The successor uses a dedicated skip action that focuses currently visible content and does not change the route hash.
- Content, calculator, name/store, section identity, source links, keyboard, touch, browser Back, direct hash routing, and Ctrl-wheel exemption were preserved.
- 007 story block remains byte-identical. Prior prototypes, `app/**`, backup, and deploy/stable were not changed.
- File preview lazy behaviour remains deferred mounting. The standalone HTML still contains the full bundle.

## Changed implementation files

- `design-prototypes/HQ-CURSOR-2027-01-01-001/README.md`
- `design-prototypes/HQ-CURSOR-2027-01-01-001/build.mjs`
- `design-prototypes/HQ-CURSOR-2027-01-01-001/index.html`
- `design-prototypes/HQ-CURSOR-2027-01-01-001/package.json`
- `design-prototypes/HQ-CURSOR-2027-01-01-001/vite.config.ts`
- `design-prototypes/HQ-CURSOR-2027-01-01-001/src/hero.tsx`
- `design-prototypes/HQ-CURSOR-2027-01-01-001/src/main.tsx`
- `design-prototypes/HQ-CURSOR-2027-01-01-001/src/preview.css`
- `design-prototypes/HQ-CURSOR-2027-01-01-001/src/story-frame.tsx`

Lease claim commit: `f849ecb6eb48bdaf32f83e051a8e96674a9446c3`.

HTML SHA-256: `822c5ac6fca4b2daf9c524b5a2bb6296e9f2091bbb0dcddf67f48d0d27555b6f`  
HTML bytes: `766931`  
007 story-block SHA-256: `1ae33ec890c5f8544c151552b2faa6309a67f7966ad0bd45a5c19772acdceac4`  
Preserved 003 HTML SHA-256: `5f3d3a7102f8a0913131ae10723a22e4f539a6da400fd8c845948dbea39aa29e`  
Preserved 002 HTML SHA-256: `16a6398363488faa968098f2b25b3789844605eac5da770d875572e369384f34`  
Backup and deploy/stable remain `9c097fb3ca40cfe24dbf687e315be8015ba14c58`.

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

Opened `file:///agent/repos/PLANETARY-SELF-INQUIRY/design-prototypes/HQ-CURSOR-2027-01-01-001/index.html` at 320×720, 390×844, and 1280×800. Chrome checks: 172/172 passed.

Fresh-load DOM / instrumentation:

- Protect Four title and four default name values present
- `#ledger`, `#proof`, `#framework`, `#close`, calculator text, and climate `article.story` absent
- `window.__PSI_LAZY__.mounts` all false
- exactly one home destination nav and two destination cards
- zero `.end-choice` / `.end-choices` nodes

Ordinary scroll:

- uninterrupted wheel scroll mounted ledger, then dependencies, then framework, then close
- no panel swap; ledger default `17.3 t` / `4.34 t`
- names remained the default store values after scrolling

Skip-link regression:

- Predecessor #003: skip on Climate changed hash to `#main`, hid Climate, and focused `home-title`. Skip on Framework changed hash to `#main` and focused `home-title`.
- Successor: skip on Home focuses `home-title` without leaving Home. Skip on Framework keeps `#framework` and focuses `framework-heading`. Skip on Climate keeps `#story`, leaves Climate visible, and focuses `story-title`. Scroll position is not reset.

Direct navigation and persistence:

- destination card click opened ledger
- browser Back returned home
- typed names Ada/Ben/Cara/Dev persisted across ledger/home
- preview and live app: default `17.3 t` / `4.34 t`; Mumbai / Plant / 0 flights / 0 km / 2000 kWh → `8.62 t` / `2.16 t`
- preview reset restored `17.3 t` / `4.34 t`
- hash landings placed `#ledger`, `#proof`, `#framework`, and `#close` just below the sticky header at 320, 390, and 1280
- Papers, Phone inquiry, Journey, and Principles panels have zero end-choice cards and retain compact Back / Home

Other:

- horizontal overflow 0
- keyboard Tab moved focus
- handler-level Ctrl-wheel left hash `#home` and `defaultPrevented=false`
- reduced-motion climate story opened
- short 390×500 viewport kept Protect Four usable and ledger unmounted
- no page errors

## Screenshots

- `INITIAL-1-before-framework-end-1280.png`, `INITIAL-1-before-framework-end-390.png`, `INITIAL-1-before-framework-end-320.png`
- `INITIAL-1-after-framework-close-1280.png`, `INITIAL-1-after-framework-close-390.png`, `INITIAL-1-after-framework-close-320.png`
- `INITIAL-1-home-1280.png`, `INITIAL-1-home-dest-1280.png`, `INITIAL-1-home-dest-390.png`
- `INITIAL-1-ledger-1280.png`, `INITIAL-1-framework-390.png`, `INITIAL-1-climate-1280.png`
- `INITIAL-1-reduced-motion-1280.png`

## Limitations

- Isolated offline preview only. Not production navigation and not a live homepage replacement.
- File preview defers mounting only; it does not split the network payload.
- Physical phone swipe and physical Ctrl-wheel zoom were not qualified beyond handler-level and headless checks.
- Journey and Principles remain explained destinations; the full phone inquiry route is not runnable here.
- Hosted routine CI is path-filtered for this preview-only change and is not claimed as passed. Check runs on the validated head: 0.
- Human comprehension was not tested.

## Discrepancies

None against the authorized INITIAL-1 scope.

## Preserved gaps

- Production adoption, hosting, and public release remain later Owner/HQ gates.
- Genuine network deferral remains a later app-adoption question.
