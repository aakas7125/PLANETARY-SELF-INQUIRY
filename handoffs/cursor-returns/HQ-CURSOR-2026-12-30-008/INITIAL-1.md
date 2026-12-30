# Cursor return — HQ-CURSOR-2026-12-30-008 / INITIAL-1

- Task ID: HQ-CURSOR-2026-12-30-008
- Issue: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/284
- PR: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/pull/285
- Cycle: INITIAL-1
- Starting main SHA: `9c16f2464e2d32284a1503ebe5d5f55b50945199`
- Branch: `cursor/hq-cursor-2026-12-30-008-homepage-entry-preview`
- VALIDATED_IMPLEMENTATION_HEAD: `445e25fff74abbdfcc3019279d2c1a05cf6c101e`
- EVIDENCE_RETURN_HEAD: `35af9328e88ab5c30933a89d4e217c40bee0f80c`
- Later metadata-only commit records that evidence head on this return and the cycle lease.
- Self-merge: NO
- Executor result: VERIFIED_FOR_HQ_REVIEW

Durable Issue status was not written. Native Issue-write and PR-body update actions are unavailable. This artifact is transport/evidence only.

## Scope implemented

Isolated offline homepage/navigation preview at `design-prototypes/HQ-CURSOR-2026-12-30-008/index.html` plus README.

- Homepage shows a short welcoming statement and three visible entry cards: Climate Change & Injustice, Phone inquiry, and Household Ledger.
- Climate Change & Injustice is one primary destination, with direct section links for climate and unequal impacts.
- The climate article is the accepted `#283` / 007 story block, copied byte-identically. Only the surrounding homepage and navigation wrapper changed.
- Phone path shows a short lifecycle preview using the approved `#270` stage illustrations and accepted stage labels. The full phone inquiry and Household Ledger already exist in the app and are not runnable here.
- Other current destinations remain represented with honest local explanations: Dependencies `/#proof`, Framework `/#framework`, Papers `/#papers`, Journey `/journey`, Principles `/constitution`.
- No production, source-registry, AP, contract, hosting, or release change.
- Prior prototypes 003–007 unchanged.

## Changed implementation files

- `design-prototypes/HQ-CURSOR-2026-12-30-008/index.html`
- `design-prototypes/HQ-CURSOR-2026-12-30-008/README.md`

Lease claim commit: `4a274ce2c18115ba665ebc543c4fd0d6e35502c0`.

HTML SHA-256: `eeb819e9b95c312545b8c4a4590d5a200e61752f95861c995e417d3ae98e29a9`  
README SHA-256: `9d03ea67e96b8f560ba9e26af58a49177e959f197c933ff53e1dcc7805d2133b`  
007 story-block SHA-256: `1ae33ec890c5f8544c151552b2faa6309a67f7966ad0bd45a5c19772acdceac4`  
Preserved 007 HTML SHA-256: `f8f576a4483a2bc532e158dd2f8e58d1e5cc2ae8377b45b3b4728417e651c474`  
Preserved 006 HTML SHA-256: `2a746f18bb41cd8373000393d03518e9a5d316d0871c50cd170c559dba69bb41`  
Preserved 005 HTML SHA-256: `865b5e0877a242ab9ed4da2db7338a18d35721167d594529a1f6fdc24d5d0824`  
Preserved 004 HTML SHA-256: `6592e0d5bb3023f1f795e9f8475bac9b2329309ad5705724fcb2b6b76bcdeabf`  
Preserved 003 HTML SHA-256: `aefa84d0f99a12f8f649317293eaf3174176ad527920b427aa8eaf42bc688345`

## Route map versus the live app

| Preview hash | Live destination | Preview behavior |
| --- | --- | --- |
| `#home` | `/` | Welcoming homepage comparison |
| `#story`, `#climate-change`, `#climate-injustice` | Not a current production route; accepted offline 007 article | Byte-identical climate article, with Back to home |
| `#phone` | `/smartphone` and homepage `/#phone-inquiry` | Honest preview; full inquiry not runnable |
| `#ledger` | `/#ledger` | Honest preview; calculator not runnable |
| `#dependencies` | `/#proof` (nav label Dependencies) | Honest local explanation |
| `#framework` | `/#framework` | Honest local explanation |
| `#papers` | `/#papers` | Honest local explanation |
| `#journey` | `/journey` | Honest local explanation |
| `#principles` | `/constitution` | Honest local explanation |

No dummy buttons. No broken internal hashes.

## Validation toolchain

- Browser: Google Chrome `159.0.8154.112`, headless, `file://` URL
- Node: `v24.24.0` used only to drive Chrome DevTools Protocol
- App install / `npm test` / `npm run typecheck` / `npm run build`: not required; no app files touched; not run
- Lockfile: unchanged; app dependencies not installed for this task

## Checks actually run on the validated implementation head

Opened `file:///agent/repos/PLANETARY-SELF-INQUIRY/design-prototypes/HQ-CURSOR-2026-12-30-008/index.html` at viewport widths 320, 390, and 1280.

- Horizontal overflow: 0 on home, story, both climate section jumps, phone, ledger, dependencies, framework, papers, journey, and principles at all three widths
- Climate article story block is byte-identical to the accepted 007 prototype
- Click **Open the climate story** reached `#story`; **Back to home** returned to `#home`
- `#climate-change` and `#climate-injustice` landed with the section heading below the sticky header
- `#phone` landed with the phone heading in view after sequential hash changes
- Skip link becomes visible on keyboard focus
- Keyboard tab order reaches Home, Climate Change & Injustice, Phone inquiry, Ledger, and the remaining destinations, with a visible 2px focus outline
- Network requests other than `file://`: none on open; source links in the frozen climate article were not activated
- `performance` resource entries: none
- Prior 003–007 prototype hashes unchanged

Visual inspection is not a human comprehension test.

## Screenshots

- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-008/INITIAL-1-home-320.png` `422770548e49b843206929a55f2bb882d882e2abf233fe27c45d1828f28ec6e5`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-008/INITIAL-1-home-390.png` `eebb1023613325c8e8a2c5e4755069636995e9a51ddba3ceaa2e3452be366633`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-008/INITIAL-1-home-1280.png` `9c6dd95ce4218beea7e84240b67cf606a301649558c0618e02de950414f0038f`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-008/INITIAL-1-climate-change-320.png` `b383ba4eb565944ac43c73eb07243941c7f7275a9ecce6c6c88c2c5c5e44d22e`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-008/INITIAL-1-climate-change-390.png` `e2c98aed9edb9d17662b150cdead65f2da70657e13141d71d15253351f20b512`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-008/INITIAL-1-climate-change-1280.png` `2a1994cdc99e4e81f177084f3aaadfb6ba4c4b1d8d079512af59d7d11ed6916b`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-008/INITIAL-1-climate-injustice-320.png` `f0bba11833a931d86dffe25b25983c71a79cde5c1cf57212f55705fefe844a32`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-008/INITIAL-1-climate-injustice-390.png` `15462e7dd38c0f8317f274d6a375125f099542251bf06b7d596995440d17375f`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-008/INITIAL-1-climate-injustice-1280.png` `436ed886405e0014c0a6952d7cd51b4be0bf364e70c66a166354fe726432ab28`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-008/INITIAL-1-phone-320.png` `d3b59d8b71352e63f60e63801d0663009c92582fd3679223ff801d5d23833fd9`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-008/INITIAL-1-phone-390.png` `0c600362b8728c53727c361e6ee57d641cfed84846dd9f82255a5520539f4074`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-008/INITIAL-1-phone-1280.png` `1f046c48c6cc8e1385661961098580014fd082bb03724d6430cde3cba06c1ecc`

## Preserved gaps

- Visual orientation review only. No human-comprehension claim.
- Phone inquiry and Ledger are explained, not executed.
- Other live routes are mapped honestly and are not reproduced in full.
- Climate figures remain educational candidates with their sources.
- Production adoption, hosting, and public release remain later gates.
- CI-05 hold preserved; 708,665 not displayed.

## Discrepancies

None against the authorized homepage-preview scope. PR body may still say CURSOR_WORKING because native PR-body update is unavailable.

## Routine CI

NOT_APPLICABLE for this isolated prototype. Hosted check runs on the validated implementation head: 0. Combined status contexts: 0. HQ owns hosted-check reconciliation.
