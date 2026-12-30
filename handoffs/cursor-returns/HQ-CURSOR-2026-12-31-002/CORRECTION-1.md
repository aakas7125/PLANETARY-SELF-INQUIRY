# Cursor return — HQ-CURSOR-2026-12-31-002 / CORRECTION-1

- Task ID: HQ-CURSOR-2026-12-31-002
- Issue: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/292
- PR: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/pull/293
- Cycle: CORRECTION-1
- Starting main SHA: `446b9f978f88ec22ef8699ffd83abe8d19dab8ba`
- Prior reviewed head: `c7b72d778f6e1790a1632755a8c02f224d5ecbd5`
- Branch: `cursor/hq-cursor-2026-12-31-002-home-editorial-polish`
- VALIDATED_IMPLEMENTATION_HEAD: `fbd02fa3e176a310340efdc2cbfeda9109429c27`
- EVIDENCE_RETURN_HEAD: `38ecf99158b09bcc7a44aa905bf77e3f1cba0968`
- Self-merge: NO
- Executor result: VERIFIED_FOR_HQ_REVIEW

Durable Issue status was not written. Native Issue-write and PR-body update actions are unavailable. This artifact is transport/evidence only.

## Scope implemented

Bounded correction on the existing isolated successor at `design-prototypes/HQ-CURSOR-2026-12-31-002/`.

- Removed the second `HomeDestinations` render that previously sat after the footer.
- Kept the single destination pair immediately after the name card.
- Kept the intact seeing-device disclaimer as the last home-panel element.
- Compact quiet footer remains aligned with the editorial container. At the true home end, both remaining cards stay fully visible and receive the existing calm highlight.
- Other INITIAL-1 refinements, ledger semantics, navigation gestures, Ctrl-wheel exemption, sticky climate frame, and the byte-identical 007 story block are unchanged.
- No `app/**`, backup-branch, deploy/stable, source-registry, AP, contract, hosting, Render, or release change.
- Prior prototypes 001, 010, 009, and 007 unchanged. Backup and deploy/stable remain `9c097fb3ca40cfe24dbf687e315be8015ba14c58`.

## Changed implementation files

- `design-prototypes/HQ-CURSOR-2026-12-31-002/README.md`
- `design-prototypes/HQ-CURSOR-2026-12-31-002/src/main.tsx`
- `design-prototypes/HQ-CURSOR-2026-12-31-002/src/preview.css`
- `design-prototypes/HQ-CURSOR-2026-12-31-002/index.html`

Lease claim commit: `5643a3f1f695e7d8f936527e8c5b3d065566c316`.

HTML SHA-256: `16a6398363488faa968098f2b25b3789844605eac5da770d875572e369384f34`  
HTML bytes: `768355` (under 1 MB)  
007 story-block SHA-256: `1ae33ec890c5f8544c151552b2faa6309a67f7966ad0bd45a5c19772acdceac4`  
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
- Rebuild of the validated implementation head reproduced HTML SHA-256 `16a6398363488faa968098f2b25b3789844605eac5da770d875572e369384f34`

## Checks actually run on the validated implementation head

Opened `file:///agent/repos/PLANETARY-SELF-INQUIRY/design-prototypes/HQ-CURSOR-2026-12-31-002/index.html` at 320×720, 390×844, and 1280×800. Chrome checks: 79/79 passed.

- DOM: exactly one home destination nav, exactly two destination cards
- DOM order: name card → destination pair → footer LAST
- Duplicate small inline CTAs remain absent
- Footer disclaimer text is intact
- At the true home bottom, both remaining cards are fully visible at 320, 390, and 1280, with the quiet footer visible after them
- At-bottom calm highlight is present on both cards (`3px` inset accent)
- Horizontal overflow: 0 on home and climate
- On open, ledger and climate panels are hidden
- Four name fields show the actual default store values, visible labels, 9px radius, muted default text, and a visible focus ring
- Typing all four names persists across ledger/home navigation; reset restores the starting values and default ledger totals
- Default Household `17.3 t` and Each of the four `4.34 t` on preview and live app
- Non-sensitive test input on both preview and live app: Mumbai, Plant, 0 flights, 0 km, 2000 kWh → `8.62 t` / `2.16 t`
- Reset restored defaults on both preview and live app
- Destination card click opens the ledger or climate story
- Extra downward wheel at the home end opens the ledger; rightward wheel opens climate
- Reaching the home end does not auto-navigate without an extra gesture
- Keyboard Enter on the ledger card opens the ledger
- Back returns home
- Handler-level Ctrl-wheel at home: hash stayed `#home`, `defaultPrevented=false`
- Climate picture window matches predecessor mode; after the frame sticks, later scroll keeps the same bounding box
- Short 390×560 viewport uses ordinary static flow
- Reduced motion reports the reduced-motion flag
- Network requests other than `file://`: none
- Page errors: none
- 007 story block in the delivered HTML remains byte-identical to the accepted 007 prototype

## Screenshots

- `CORRECTION-1-new-home-top-{320,390,1280}.png`
- `CORRECTION-1-new-home-form-{320,390,1280}.png`
- `CORRECTION-1-new-home-typed-{390,1280}.png`
- `CORRECTION-1-new-home-end-{320,390,1280}.png`
- `CORRECTION-1-climate-1280.png`
- `CORRECTION-1-short-viewport-390.png`
- `CORRECTION-1-reduced-motion-1280.png`

INITIAL-1 screenshots remain in this directory for comparison.

## Preserved gaps

- No human-comprehension result
- No deployment, hosting, or production adoption
- Owner preview approval still required
- Journey and Principles are explained, not executed
- Phone inquiry shows the existing homepage bridge; `/smartphone` is not runnable here
- Current app name fields default to `You`, `The one beside you`, `A child`, `A parent`, matching the live homepage
- Physical trackpad pinch / browser-zoom and physical swipe remain pending beyond the handler-level Ctrl-wheel and synthetic wheel tests
- Compact mobile picture window remains as in predecessor 001
- Routine CI is path-filtered to `app/**` and `.github/workflows/app-routine.yml`; this return does not claim hosted CI passed. ROUTINE_CI: NOT_APPLICABLE

## Discrepancies

None against the authorized CORRECTION-1 scope.

## Executor result

VERIFIED_FOR_HQ_REVIEW
