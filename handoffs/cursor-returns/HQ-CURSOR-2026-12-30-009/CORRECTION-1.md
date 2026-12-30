# Cursor return — HQ-CURSOR-2026-12-30-009 / CORRECTION-1

- Task ID: HQ-CURSOR-2026-12-30-009
- Issue: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/286
- PR: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/pull/287
- Cycle: CORRECTION-1
- Starting main SHA: `9c097fb3ca40cfe24dbf687e315be8015ba14c58`
- Prior reviewed head: `85d1683011bb56352ce19d951eac97130e02e6f7`
- Branch: `cursor/hq-cursor-2026-12-30-009-directional-home-preview`
- VALIDATED_IMPLEMENTATION_HEAD: `3eed6e67ea0a4206fefd104ae894e5427418ccac`
- EVIDENCE_RETURN_HEAD: `6e7d2b32182f7b9ddbe11d61a46b10b26d047c74`
- Later metadata-only commit records that evidence head on this return and the cycle lease.
- Self-merge: NO
- Executor result: VERIFIED_FOR_HQ_REVIEW

Durable Issue status was not written. Native Issue-write and PR-body update actions are unavailable. This artifact is transport/evidence only.

## Scope implemented

Bounded CORRECTION-1 on the existing isolated preview at `design-prototypes/HQ-CURSOR-2026-12-30-009/`.

- Pressing a section title/arrow still opens the destination.
- Intentional directional scroll, trackpad, or swipe in the arrow direction now also opens it: home ↓ Ledger, home → Climate, Ledger-end ↓ Dependencies, Dependencies-end ↓ Framework.
- Native reading scroll inside a long panel stays intact. Ordinary home scroll does not open either destination.
- Edge navigation uses a bounded threshold and a short lock so one gesture does not cascade through multiple panels.
- Focused inputs/sliders and slider drags are not treated as navigation gestures. Unrelated gestures are ignored.
- Hash/click/keyboard activation now keeps the directional pan instead of clearing it on a zero-delay hashchange timer.
- Back / Home, browser Back, keyboard activation, focus move, and reduced-motion destinations remain available.
- Original hero, default names, real Ledger calculation, and frozen 007 story block are unchanged.
- No `app/**`, backup-branch, source-registry, AP, contract, hosting, or release change.
- Prior prototypes 003–008 unchanged. Backup ref `backup/homepage-before-climate-entry-2026-12-30` remains `9c097fb3ca40cfe24dbf687e315be8015ba14c58`.

## Changed implementation files

- `design-prototypes/HQ-CURSOR-2026-12-30-009/README.md`
- `design-prototypes/HQ-CURSOR-2026-12-30-009/index.html`
- `design-prototypes/HQ-CURSOR-2026-12-30-009/src/main.tsx`
- `design-prototypes/HQ-CURSOR-2026-12-30-009/src/preview.css`

Lease claim commit: `ee68513971a9d8ecf3578d012cc5806674d8e9b5`.

HTML SHA-256: `0729fd176ae0a4d7ffe3e19958c1260a5eab5800d63c6c514585de356ee70a98`  
HTML bytes: `753732` (under 1 MB)  
007 story-block SHA-256: `1ae33ec890c5f8544c151552b2faa6309a67f7966ad0bd45a5c19772acdceac4`  
Preserved 008 HTML SHA-256: `eeb819e9b95c312545b8c4a4590d5a200e61752f95861c995e417d3ae98e29a9`  
Preserved 007 HTML SHA-256: `f8f576a4483a2bc532e158dd2f8e58d1e5cc2ae8377b45b3b4728417e651c474`

## Validation toolchain

- Isolated preview rebuild: Node `v24.24.0`, Vite `8.2.2`, app dependencies from locked `npx --yes npm@11.19.0 ci --ignore-scripts`
- Browser: Google Chrome `159.0.8154.112`, headless, `file://` URL
- Live-app comparison: existing app built with `npm run build` and served by `HOST=127.0.0.1 PORT=8081 node scripts/start-public-profile.mjs`
- npm used for locked install: `11.19.0`
- Lock SHA-256: `104703239f43470938d2c8f57e6996f0b9be51ee38e8db897ea22c826cd83188` unchanged
- App `npm test` / `npm run typecheck`: not required; no app files touched; not claimed
- App `npm run build`: run only to serve the existing homepage for ledger comparison; exit 0
- Isolated preview rebuild exit 0; story hash check exit 0

## Checks actually run on the validated implementation head

Opened `file:///agent/repos/PLANETARY-SELF-INQUIRY/design-prototypes/HQ-CURSOR-2026-12-30-009/index.html` at 320, 390, and 1280. Chrome checks: 62/62 passed.

- Horizontal overflow: 0 on home
- On open, ledger / climate / dependencies / framework panels are hidden and inert
- Ordinary home-panel scroll does not reveal ledger or climate
- Click ledger animated down (`data-anim=down`, `pan-from-below`)
- Click climate animated right (`data-anim=right`)
- Home wheel down opened ledger with down animation
- Home wheel right opened climate with right animation
- Home touch swipe in the down/right sense opened ledger / climate
- Native ledger scroll stayed on ledger
- Focused slider at ledger end ignored edge wheel
- Ledger-end wheel opened Dependencies; Dependencies-end wheel opened Framework
- Keyboard Tab reached header Ledger; Enter opened ledger; focus moved to `ledger-heading`
- Hidden destination panels were not entered by Tab from home
- Browser Back from ledger returned home
- Reduced-motion ledger open succeeded with animation name `none`
- Default Household `17.3 t` and Each of the four `4.34 t` on preview and live app
- Non-sensitive test input on both preview and live app: Mumbai, Plant, 0 flights, 0 km, 2000 kWh → `8.62 t` / `2.16 t`
- Reset restored defaults on both preview and live app
- Network requests other than `file://`: none
- Page errors: none
- 007 story block in the delivered HTML remains byte-identical to the accepted 007 prototype

## Screenshots

- `CORRECTION-1-home-320.png`, `CORRECTION-1-home-390.png`, `CORRECTION-1-home-1280.png`
- `CORRECTION-1-home-ctas-320.png`, `CORRECTION-1-home-ctas-390.png`, `CORRECTION-1-home-ctas-1280.png`
- `CORRECTION-1-ledger-320.png`, `CORRECTION-1-ledger-390.png`, `CORRECTION-1-ledger-1280.png`
- `CORRECTION-1-ledger-numbers-320.png`, `CORRECTION-1-ledger-numbers-390.png`, `CORRECTION-1-ledger-numbers-1280.png`
- `CORRECTION-1-climate-320.png`, `CORRECTION-1-climate-390.png`, `CORRECTION-1-climate-1280.png`
- `CORRECTION-1-dependencies-320.png`, `CORRECTION-1-dependencies-390.png`, `CORRECTION-1-dependencies-1280.png`
- `CORRECTION-1-framework-320.png`, `CORRECTION-1-framework-390.png`, `CORRECTION-1-framework-1280.png`

## Preserved gaps

- No human-comprehension result
- No deployment, hosting, or production adoption
- Journey and Principles are explained, not executed
- Phone inquiry shows the existing homepage bridge; `/smartphone` is not runnable here
- Current app name fields default to `You`, `The one beside you`, `A child`, `A parent`, matching the live homepage
- Closing reflection remains an optional extra destination after Framework
- Owner preview review remains required before any actual homepage replacement

## Discrepancies

- Issue wording asked to preserve “original default empty-name fields.” The live homepage currently fills the four name fields from `defaultHousehold`. The preview keeps those live defaults.

## Routine CI

NOT_APPLICABLE for this isolated prototype. No hosted check runs were present on the validated implementation head. No app files were touched. Do not treat this return as an app CI pass.
