# Cursor return — HQ-CURSOR-2026-12-30-009 / INITIAL-1

- Task ID: HQ-CURSOR-2026-12-30-009
- Issue: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/286
- PR: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/pull/287
- Cycle: INITIAL-1
- Starting main SHA: `9c097fb3ca40cfe24dbf687e315be8015ba14c58`
- Branch: `cursor/hq-cursor-2026-12-30-009-directional-home-preview`
- VALIDATED_IMPLEMENTATION_HEAD: `2ba9f0d14f451527910957c73cc9ac1200baad76`
- EVIDENCE_RETURN_HEAD: `f78cdc65af1d47d84ce1e36643359754feac8d5e`
- Later metadata-only commit records that evidence head on this return and the cycle lease.
- Self-merge: NO
- Executor result: VERIFIED_FOR_HQ_REVIEW

Durable Issue status was not written. Native Issue-write and PR-body update actions are unavailable. This artifact is transport/evidence only.

## Scope implemented

Isolated offline directional homepage preview at `design-prototypes/HQ-CURSOR-2026-12-30-009/`.

- Opening view keeps the original Protect Four hero, name-the-four fields, introductory wording, style, and household ledger CTA.
- Climate Change & Injustice CTA sits beside the ledger CTA and stacks on narrow screens.
- Ledger and climate stay closed until deliberately opened. Ledger opens downward. Climate opens to the right.
- After Ledger, Dependencies is an optional downward step. After Dependencies, Framework is an optional downward step.
- Existing destinations remain: Ledger, Dependencies, Framework, Papers, Journey, Phone inquiry, Principles. Climate is also an explicit nav selection.
- Household Ledger uses existing app calculator components, in-memory store, and accepted calculation.
- Climate article is the accepted `#283` / 007 story block, copied exactly.
- Journey, Phone inquiry, and Principles are honest app destinations. Full `/journey`, `/smartphone`, and `/constitution` routes are not reproduced.
- No `app/**`, backup-branch, source-registry, AP, contract, hosting, or release change.
- Prior prototypes 003–008 unchanged. Backup ref `backup/homepage-before-climate-entry-2026-12-30` remains `9c097fb3ca40cfe24dbf687e315be8015ba14c58`.

## Changed implementation files

- `design-prototypes/HQ-CURSOR-2026-12-30-009/README.md`
- `design-prototypes/HQ-CURSOR-2026-12-30-009/index.html`
- `design-prototypes/HQ-CURSOR-2026-12-30-009/build.mjs`
- `design-prototypes/HQ-CURSOR-2026-12-30-009/package.json`
- `design-prototypes/HQ-CURSOR-2026-12-30-009/vite.config.ts`
- `design-prototypes/HQ-CURSOR-2026-12-30-009/src/hero.tsx`
- `design-prototypes/HQ-CURSOR-2026-12-30-009/src/main.tsx`
- `design-prototypes/HQ-CURSOR-2026-12-30-009/src/preview.css`

Lease claim commit: `d20a572c03a811097b10250cc2cb91b6fc98ee87`.

HTML SHA-256: `c7cb9c82c85fb7407f1723ffd4c6edff1bd73ac842c8dc098ae83f4d4bde9d6a`  
HTML bytes: `750347` (under 1 MB)  
007 story-block SHA-256: `1ae33ec890c5f8544c151552b2faa6309a67f7966ad0bd45a5c19772acdceac4`  
Preserved 008 HTML SHA-256: `eeb819e9b95c312545b8c4a4590d5a200e61752f95861c995e417d3ae98e29a9`  
Preserved 007 HTML SHA-256: `f8f576a4483a2bc532e158dd2f8e58d1e5cc2ae8377b45b3b4728417e651c474`

## Validation toolchain

- Isolated preview build: Node `v24.24.0`, Vite `8.2.2`, app dependencies from locked `npm ci --ignore-scripts`
- Browser: Google Chrome `159.0.8154.112`, headless, `file://` URL
- Live-app comparison: existing app built with `npm run build` and served by `HOST=127.0.0.1 PORT=8081 node scripts/start-public-profile.mjs`
- npm used for locked install: `11.19.0`
- Lock SHA-256: `104703239f43470938d2c8f57e6996f0b9be51ee38e8db897ea22c826cd83188` unchanged
- App `npm test` / `npm run typecheck`: not required; no app files touched; not claimed
- App `npm run build`: run only to serve the existing homepage for ledger comparison; exit 0

## Checks actually run on the validated implementation head

Opened `file:///agent/repos/PLANETARY-SELF-INQUIRY/design-prototypes/HQ-CURSOR-2026-12-30-009/index.html` at 320, 390, and 1280.

- Horizontal overflow: 0 on home
- On open, ledger / climate / dependencies / framework panels are hidden
- Ordinary home-panel scroll does not reveal ledger or climate
- Hero CTAs: ledger and climate; stacked at 320/390; side by side at 1280; tap targets 44px
- Click ledger opened the real calculator; default Household `17.3 t` and Each of the four `4.34 t`
- Same defaults on the live app homepage: `17.3` / `4.34`
- Non-sensitive test input on both preview and live app: Mumbai, Plant, 0 flights, 0 km, 2000 kWh → `8.62 t` / `2.16 t`
- Reset restored defaults on both preview and live app
- Dependencies and Framework opened from the optional downward path
- Climate story opened and showed the frozen 007 article
- Native panel scroll works (`overflow-y: auto`)
- Keyboard Tab from a fresh open reaches Skip to content, then Protect Four, then Ledger; hidden panels were not entered
- After opening ledger, focus moved to `ledger-heading`
- Browser Back from `#ledger` returned to `#home`
- Reduced-motion ledger open succeeded
- Network requests other than `file://`: none
- Page errors: none
- 007 story block in the delivered HTML is byte-identical to the accepted 007 prototype

## Screenshots

- `INITIAL-1-home-320.png`, `INITIAL-1-home-390.png`, `INITIAL-1-home-1280.png`
- `INITIAL-1-home-ctas-320.png`, `INITIAL-1-home-ctas-390.png`, `INITIAL-1-home-ctas-1280.png`
- `INITIAL-1-ledger-320.png`, `INITIAL-1-ledger-390.png`, `INITIAL-1-ledger-1280.png`
- `INITIAL-1-climate-320.png`, `INITIAL-1-climate-390.png`, `INITIAL-1-climate-1280.png`
- `INITIAL-1-dependencies-320.png`, `INITIAL-1-dependencies-390.png`, `INITIAL-1-dependencies-1280.png`
- `INITIAL-1-framework-320.png`, `INITIAL-1-framework-390.png`, `INITIAL-1-framework-1280.png`

## Preserved gaps

- No human-comprehension result
- No deployment, hosting, or production adoption
- Journey and Principles are explained, not executed
- Phone inquiry shows the existing homepage bridge; `/smartphone` is not runnable here
- Current app name fields default to `You`, `The one beside you`, `A child`, `A parent`, matching the live homepage
- Closing reflection is an optional extra destination after Framework, using the existing close section
- Owner preview review remains required before any actual homepage replacement

## Discrepancies

- Issue wording asked to preserve “original default empty-name fields.” The live homepage currently fills the four name fields from `defaultHousehold`. The preview keeps those live defaults.

## Routine CI

NOT_APPLICABLE for this isolated prototype. No app files were touched. Do not treat this return as an app CI pass.
