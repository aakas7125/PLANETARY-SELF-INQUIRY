# Cursor return — HQ-CURSOR-2026-12-31-002 / INITIAL-1

- Task ID: HQ-CURSOR-2026-12-31-002
- Issue: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/292
- PR: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/pull/293
- Cycle: INITIAL-1
- Starting main SHA: `446b9f978f88ec22ef8699ffd83abe8d19dab8ba`
- Branch: `cursor/hq-cursor-2026-12-31-002-home-editorial-polish`
- VALIDATED_IMPLEMENTATION_HEAD: `4449adc99932230ba135214fe5d911fd422840b9`
- EVIDENCE_RETURN_HEAD: fde248e086943234dbfa4ca42b2ca4570fe0ef6e
- Self-merge: NO
- Executor result: VERIFIED_FOR_HQ_REVIEW

Durable Issue status was not written. Native Issue-write and PR-body update actions are unavailable. This artifact is transport/evidence only.

## Scope implemented

Isolated successor of merged prototype 001 at `design-prototypes/HQ-CURSOR-2026-12-31-002/`.

- Copied 001 home, Household Ledger, climate picture-window story, navigation gestures, and Ctrl-wheel exemption.
- Removed the duplicate small inline home CTA links.
- Placed two equal-weight destination cards immediately after the name card, then the intact seeing-device disclaimer in a quiet aligned footer. The same destination pair remains at the true end of the home panel.
- Name fields keep the actual initial household-store values (`You`, `The one beside you`, `A child`, `A parent`). Visible numbered labels, 9px rectangles, muted illustrative default text, and a distinct typed-text colour make the fields look editable. Store semantics, blank-input behaviour, navigation persistence, and reset are unchanged.
- Home copy, form, destination cards, and footer sit in a ~760px editorial container with responsive padding.
- Destination cards use calmer paper fills, accent borders, large `↓` / `→` arrows, the requested continue copy, and short subtitles. At the home edge they receive a calm border/fill highlight without layout shift.
- Climate Change & Injustice remains closed until deliberately opened. The accepted 007 story block remains embedded byte-identically. Sticky picture-window, ordinary reading, short-viewport fallback, and reduced motion remain as in 001.
- No `app/**`, backup-branch, deploy/stable, source-registry, AP, contract, hosting, Render, or release change.
- Prior prototypes 001, 010, 009, and 007 unchanged. Backup and deploy/stable remain `9c097fb3ca40cfe24dbf687e315be8015ba14c58`.

## Changed implementation files

- `design-prototypes/HQ-CURSOR-2026-12-31-002/README.md`
- `design-prototypes/HQ-CURSOR-2026-12-31-002/build.mjs`
- `design-prototypes/HQ-CURSOR-2026-12-31-002/package.json`
- `design-prototypes/HQ-CURSOR-2026-12-31-002/vite.config.ts`
- `design-prototypes/HQ-CURSOR-2026-12-31-002/index.html`
- `design-prototypes/HQ-CURSOR-2026-12-31-002/src/hero.tsx`
- `design-prototypes/HQ-CURSOR-2026-12-31-002/src/main.tsx`
- `design-prototypes/HQ-CURSOR-2026-12-31-002/src/preview.css`
- `design-prototypes/HQ-CURSOR-2026-12-31-002/src/story-frame.tsx`

Lease claim commit: `bd2cd38bd569210754c6e98f98d5d4af292bf285`.

HTML SHA-256: `d191c556642d724f71b5f5bbd93504c617d86419ed9b09b1dabcc25aeb2a0d84`  
HTML bytes: `768521` (under 1 MB)  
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
- Rebuild of the validated implementation head reproduced HTML SHA-256 `d191c556642d724f71b5f5bbd93504c617d86419ed9b09b1dabcc25aeb2a0d84`

## Checks actually run on the validated implementation head

Opened `file:///agent/repos/PLANETARY-SELF-INQUIRY/design-prototypes/HQ-CURSOR-2026-12-31-002/index.html` at 320×720, 390×844, and 1280×800. Compared with predecessor `HQ-CURSOR-2026-12-31-001`. Chrome checks: 128/128 passed.

- Horizontal overflow: 0 on home and climate
- On open, ledger and climate panels are hidden
- Duplicate small inline CTAs are absent
- Four name fields show the actual default store values, visible labels, 9px radius, muted default text, and a visible focus ring
- Typing all four names persists across ledger/home/proof navigation; reset restores the starting values and default ledger totals
- Default Household `17.3 t` and Each of the four `4.34 t` on preview and live app
- Non-sensitive test input on both preview and live app: Mumbai, Plant, 0 flights, 0 km, 2000 kWh → `8.62 t` / `2.16 t`
- Reset restored defaults on both preview and live app
- Destination cards after the name card and at the true end open the ledger by click
- Extra downward wheel at the home end opens the ledger; rightward wheel opens climate
- Reaching the home end does not auto-navigate without an extra gesture
- Synthetic upward swipe at the home end opens the ledger
- Handler-level Ctrl-wheel at home: hash stayed `#home`, `defaultPrevented=false`
- Climate picture window matches predecessor mode; after the frame sticks, later scroll keeps the same bounding box while the stage changes
- Short 390×560 viewport uses ordinary static flow
- Reduced motion reports the reduced-motion flag
- Network requests other than `file://`: none
- Page errors: none
- 007 story block in the delivered HTML remains byte-identical to the accepted 007 prototype

## Screenshots

Old/new comparison at 320, 390, and 1280:

- `INITIAL-1-old-home-top-{320,390,1280}.png`
- `INITIAL-1-old-home-form-{320,390,1280}.png`
- `INITIAL-1-old-home-end-{320,390,1280}.png`
- `INITIAL-1-new-home-top-{320,390,1280}.png`
- `INITIAL-1-new-home-form-{320,390,1280}.png`
- `INITIAL-1-new-home-typed-{320,390,1280}.png`
- `INITIAL-1-new-home-end-{320,390,1280}.png`
- `INITIAL-1-climate-1280.png`
- `INITIAL-1-short-viewport-390.png`
- `INITIAL-1-reduced-motion-1280.png`

## Preserved gaps

- No human-comprehension result
- No deployment, hosting, or production adoption
- Owner preview approval still required
- Journey and Principles are explained, not executed
- Phone inquiry shows the existing homepage bridge; `/smartphone` is not runnable here
- Current app name fields default to `You`, `The one beside you`, `A child`, `A parent`, matching the live homepage
- Physical trackpad pinch / browser-zoom and physical swipe remain pending beyond the handler-level Ctrl-wheel, synthetic wheel, and synthetic touch tests
- Compact mobile picture window remains as in predecessor 001
- Routine CI is path-filtered to `app/**` and `.github/workflows/app-routine.yml`; this return does not claim hosted CI passed. ROUTINE_CI: NOT_APPLICABLE

## Discrepancies

None against the authorized preview scope.

## Executor result

VERIFIED_FOR_HQ_REVIEW
