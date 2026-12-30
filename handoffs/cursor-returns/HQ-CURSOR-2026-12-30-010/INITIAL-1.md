# Cursor return — HQ-CURSOR-2026-12-30-010 / INITIAL-1

- Task ID: HQ-CURSOR-2026-12-30-010
- Issue: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/288
- PR: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/pull/289
- Cycle: INITIAL-1
- Starting main SHA: `397b91fc0e912ed07755e8fdc8b174a6e0389625`
- Branch: `cursor/hq-cursor-2026-12-30-010-prominent-end-cues`
- VALIDATED_IMPLEMENTATION_HEAD: `3eaf04b2b7ee52e2bf95622053104b3aeb5ea159`
- EVIDENCE_RETURN_HEAD: `2e35374a9223473fcfa8bd0b02cd717d51be0b45`
- Later metadata-only commit records that evidence head on this return and the cycle lease.
- Self-merge: NO
- Executor result: VERIFIED_FOR_HQ_REVIEW

Durable Issue status was not written. Native Issue-write and PR-body update actions are unavailable. This artifact is transport/evidence only.

## Scope implemented

Isolated successor of merged #287 / 009 at `design-prototypes/HQ-CURSOR-2026-12-30-010/`.

- Original Protect Four hero, name fields, introductory wording, and hero CTAs are unchanged.
- At the true end of each panel, large labelled destination cards replace the small end links.
- Home ends with equal-weight **Household Ledger ↓** and **Climate Change & Injustice →**.
- Ledger ends with **Dependencies ↓** and **Home ↑**.
- Dependencies ends with **Framework ↓**, **Ledger ↑**, and labelled **Home** with no invented gesture arrow.
- Framework ends with **Closing reflection ↓** and **Dependencies ↑**. Home remains available in the toolbar.
- Climate ends with **Home ←**, outside the frozen 007 story block.
- Closing reflection ends with **Framework ↑**.
- Papers, Phone inquiry, Journey, and Principles end with labelled **Home** and no invented directional gesture.
- Hint text: “Press or scroll in the arrow's direction.”
- Cards use Protect Four pine/clay fills, cream labels, and large arrows. Contrast measured ≥ 4.5:1. At-edge highlight uses a stronger border and does not rely on colour alone.
- Ctrl-modified wheel returns immediately, resets the directional accumulator, and does not call `preventDefault`.
- Click, keyboard, ordinary wheel/touch, native in-panel scroll, Back/Home, focus move, and reduced motion remain.
- Real Ledger calculation and frozen 007 story block are unchanged.
- No `app/**`, backup-branch, deploy/stable, source-registry, AP, contract, hosting, or release change.
- Prior prototypes 003–009 unchanged. Backup and deploy/stable remain `9c097fb3ca40cfe24dbf687e315be8015ba14c58`.

## Changed implementation files

- `design-prototypes/HQ-CURSOR-2026-12-30-010/README.md`
- `design-prototypes/HQ-CURSOR-2026-12-30-010/build.mjs`
- `design-prototypes/HQ-CURSOR-2026-12-30-010/package.json`
- `design-prototypes/HQ-CURSOR-2026-12-30-010/vite.config.ts`
- `design-prototypes/HQ-CURSOR-2026-12-30-010/index.html`
- `design-prototypes/HQ-CURSOR-2026-12-30-010/src/hero.tsx`
- `design-prototypes/HQ-CURSOR-2026-12-30-010/src/main.tsx`
- `design-prototypes/HQ-CURSOR-2026-12-30-010/src/preview.css`

Lease claim commit: `3c23fa257b3f9c45ac122cf627e4fdb5ea91937e`.

HTML SHA-256: `bbca97987132ab487ebce5d6781c52790d873a3325be62c8f8ef4753b6df0f2b`  
HTML bytes: `757552` (under 1 MB)  
007 story-block SHA-256: `1ae33ec890c5f8544c151552b2faa6309a67f7966ad0bd45a5c19772acdceac4`  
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
- Rebuild of the validated implementation head reproduced HTML SHA-256 `bbca97987132ab487ebce5d6781c52790d873a3325be62c8f8ef4753b6df0f2b`

## Checks actually run on the validated implementation head

Opened `file:///agent/repos/PLANETARY-SELF-INQUIRY/design-prototypes/HQ-CURSOR-2026-12-30-010/index.html` at 320, 390, and 1280. Chrome checks: 231/231 passed.

- Horizontal overflow: 0 on home and at each inspected panel end
- On open, ledger and climate panels are hidden
- Home-end cards Household Ledger ↓ and Climate Change & Injustice → are fully visible at 320/390/1280
- End cards for Ledger, Dependencies, Framework, Climate, Closing, Papers, Phone inquiry, Journey, and Principles are fully visible at the true panel end
- Arrow/label congruence held; Home-only cards have no invented directional arrow
- Card contrast: pine 8.49:1, clay 5.83:1
- Click home ledger/climate cards and ledger Dependencies card opened those destinations
- Keyboard Enter on the ledger CTA opened ledger and moved focus to `ledger-heading`
- Browser Back from ledger returned home
- Handler-level Ctrl-wheel at home lower edge, 120 px and 10 px: hash stayed `#home`, `defaultPrevented=false`
- Ordinary home mid-scroll did not navigate
- Ordinary home down wheel opened ledger; ordinary home right wheel opened climate
- Home touch swipe down opened ledger
- Native ledger scroll stayed on ledger
- Ledger-end wheel opened Dependencies
- Reduced-motion ledger open used animation name `none`
- Default Household `17.3 t` and Each of the four `4.34 t` on preview and live app
- Non-sensitive test input on both preview and live app: Mumbai, Plant, 0 flights, 0 km, 2000 kWh → `8.62 t` / `2.16 t`
- Reset restored defaults on both preview and live app
- Network requests other than `file://`: none
- Page errors: none
- 007 story block in the delivered HTML remains byte-identical to the accepted 007 prototype
- Headless Ctrl+mouse-wheel left `visualViewport.scale` at 1; physical trackpad/browser zoom remains pending. Handler-level Ctrl-wheel exemption passed.

## Screenshots

End-of-panel captures at 320, 390, and 1280:

- `INITIAL-1-home-end-{320,390,1280}.png`
- `INITIAL-1-ledger-end-{320,390,1280}.png`
- `INITIAL-1-dependencies-end-{320,390,1280}.png`
- `INITIAL-1-framework-end-{320,390,1280}.png`
- `INITIAL-1-climate-end-{320,390,1280}.png`
- `INITIAL-1-close-end-{320,390,1280}.png`
- `INITIAL-1-papers-end-{320,390,1280}.png`
- `INITIAL-1-phone-end-{320,390,1280}.png`
- `INITIAL-1-journey-end-{320,390,1280}.png`
- `INITIAL-1-principles-end-{320,390,1280}.png`

## Preserved gaps

- No human-comprehension result
- No deployment, hosting, or production adoption
- Journey and Principles are explained, not executed
- Phone inquiry shows the existing homepage bridge; `/smartphone` is not runnable here
- Current app name fields default to `You`, `The one beside you`, `A child`, `A parent`, matching the live homepage
- Physical trackpad pinch / browser-zoom check remains pending beyond the handler-level Ctrl-wheel tests
- Owner preview review remains required before any actual homepage replacement

## Discrepancies

- None against the authorized isolated-preview scope.

## Routine CI

NOT_APPLICABLE for this isolated prototype. Hosted check runs on the validated implementation head: 0. No app files were touched. Do not treat this return as an app CI pass.
