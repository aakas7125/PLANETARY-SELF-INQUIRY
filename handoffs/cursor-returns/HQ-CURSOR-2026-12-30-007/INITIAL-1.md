# Cursor return — HQ-CURSOR-2026-12-30-007 / INITIAL-1

- Task ID: HQ-CURSOR-2026-12-30-007
- Issue: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/282
- PR: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/pull/283
- Cycle: INITIAL-1
- Starting main SHA: `af2aa8070301f767eb3d9cec03dafaec932b2edf`
- Branch: `cursor/hq-cursor-2026-12-30-007-climate-income-clarity`
- VALIDATED_IMPLEMENTATION_HEAD: `e685b4a260a88354f500f3608df666403d0193f0`
- EVIDENCE_RETURN_HEAD: `9e8c2354b25997fdad45c837a5d82861cf76f2ba`
- Later metadata-only commit records that evidence head on this return and the cycle lease.
- Self-merge: NO
- Executor result: VERIFIED_FOR_HQ_REVIEW

Durable Issue status was not written. Native Issue-write and PR-body update actions are unavailable. This artifact is transport/evidence only.

## Scope implemented

Isolated offline copy at `design-prototypes/HQ-CURSOR-2026-12-30-007/index.html` plus README.

- Copied the merged `#281` / `HQ-CURSOR-2026-12-30-006` prototype.
- Revised only the household comparison and corresponding source note.
- Default labels: **Highest-income 10%** and **Lowest-income 50%**.
- Default sentence: higher-income households generally have a much larger carbon footprint; IPCC-reviewed studies compare households by income per person.
- Replaced the default “not a ranking of wealth” disclaimer. Marks illustrate groups, not actual individuals.
- Range-bar labels and ARIA use the same income framing.
- Chart source links to IPCC AR6 WGIII Chapter 2.
- Optional detail distinguishes SPM B.3.4 emissions wording and spending/income proxies. Middle 40% is labelled as the separate SPM emissions grouping.
- Shares remain 34–45% and 13–15% of global household consumption emissions.
- Charts, original illustrations, other figures, India look-closer, navigation, and prior snapshots unchanged.
- No app, registry, contract, AP, hosting, or release change.

## Changed implementation files

- `design-prototypes/HQ-CURSOR-2026-12-30-007/index.html`
- `design-prototypes/HQ-CURSOR-2026-12-30-007/README.md`

Lease claim commit: `cfe0ed96b9e2c31656ef161f04ea810f3613026a`.

HTML SHA-256: `f8f576a4483a2bc532e158dd2f8e58d1e5cc2ae8377b45b3b4728417e651c474`  
README SHA-256: `df360caefc6f066c52753747674a0f4586564634f1c19b4991a74b5fec9e9f9b`  
Preserved 006 HTML SHA-256: `2a746f18bb41cd8373000393d03518e9a5d316d0871c50cd170c559dba69bb41`

## Source check used for candidate copy

Original PDFs retrieved this cycle:

- WGIII Chapter 2 PDF SHA-256 `b08dcc7c7293e773bea4c7efac3833d165b36580cd02b67806a6b4dc8c00f9a2`
- WGIII SPM PDF SHA-256 `fdec68c55cbf64ddf2d65c468f9125c1111413fcc35aa01c94810e4548e6c778`

Chapter 2 §2.6.2 PDF p. 262: households with income in the top 10% are responsible for 34–45% of GHG emissions; bottom 50% for 13–15%. Figure 2.25 is consumption-based and uses income and expenditure categories. SPM B.3.4 PDF p. 9 ranks the same shares by highest/lowest per-capita emissions of global consumption-based household GHG. Footnote 21 uses spending proxies. Study USD thresholds were not displayed.

## Validation toolchain

- Browser: Google Chrome `159.0.8154.112`, headless, `file://` URL
- Node: `v24.24.0` used only to drive Chrome DevTools Protocol
- App install / `npm test` / `npm run typecheck` / `npm run build`: not required; no app files touched; not run
- Lockfile: unchanged; app dependencies not installed for this task

## Checks actually run on the validated implementation head

Opened `file:///agent/repos/PLANETARY-SELF-INQUIRY/design-prototypes/HQ-CURSOR-2026-12-30-007/index.html` at viewport widths 320, 390, and 1280, with a full reload at each width.

- Horizontal overflow: 0 on home, default story, household chart, range bars, opened injustice sources, and India look-closer at all three widths
- Default story details closed
- Click **Open Climate Change & Injustice** reached `#story`
- Click **Why it is heating** reached `#climate-change` with the section below the sticky header
- Click **Who is most affected** reached `#climate-injustice` with the section below the sticky header
- Header **Home** returned to `#home`
- Skip link becomes visible on focus (`transform: none`, top 8)
- `performance` resource entries: none on open; source links were not activated
- Network requests other than `file://`: none
- Chart labels, mark ARIA, and range-bar ARIA all use highest-income 10% / lowest-income 50%
- Chart source href: `https://www.ipcc.ch/report/ar6/wg3/chapter/chapter-2/`
- Default copy does not contain “ranking of wealth” or USD thresholds
- Remaining figures present: `+1.47`, `710,000`, `47% of 976`, `3.3–3.6 billion`, `15×`, `573 billion`, `84.4%`
- India `244.08 billion` remains optional and opens from **Look closer**
- 10 of 100 and 50 of 100 marks filled; range-bar fills nonzero
- 7 SVGs retained; CSS and script unchanged from the 006 prototype
- 006 prototype HTML hash unchanged

### Default visible words and scroll length

Rendered default-story visible words, excluding closed optional details: **516** at 320/390 and **518** at 1280.

| Width | Default story scroll height |
| --- | --- |
| 320 | 5676 |
| 390 | 5393 |
| 1280 | 4327 |

Visual inspection is not a human comprehension test.

## Screenshots

- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-007/INITIAL-1-home-320.png` `c6131b9d596ca9e91316589bc9c83e748a4b4c71934e96b6f7af3b2e6adfd06f`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-007/INITIAL-1-home-390.png` `28ddc14b15a2a249661cd72f90eac1b5af60b97bbfcc7b50f214b9c613a85532`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-007/INITIAL-1-home-1280.png` `c2c933ee3f21bd6b42eb129ac2f54064cc379be4d8d3f1b1823662b8d84c82f5`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-007/INITIAL-1-story-320.png` `afde9efc293981db82ed7804a5215dceb464781e0910bccc889a249f80c43d14`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-007/INITIAL-1-story-390.png` `92ca65619f2594a6aa28195cf315bcf4b8bab25d167931d1fcb6b48367d4b817`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-007/INITIAL-1-story-1280.png` `097d22ab4b316a98c24de7d8feb6e3f60d214e649b467249ed576d12153bab5c`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-007/INITIAL-1-household-320.png` `9fef89e884d3224d0d043aeeee68d3705e95d34d702e6773887eca11be6d2492`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-007/INITIAL-1-household-390.png` `9d6fab19b7f4ad4d1ebaada7ec6c439fa81073e6fb18699100e47c2987cf1650`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-007/INITIAL-1-household-1280.png` `a8fae9a1c3fbd34f63869c4ca73d031918afcae21a56e5df228b6cbcb91baede`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-007/INITIAL-1-bars-320.png` `33891c33ac19f3955e492dbcab462a457aba0359a82928739b3dd1469c635e40`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-007/INITIAL-1-bars-390.png` `9efe986fd03548f9bb9881e48f45ba33a52eb8c10da5b5d42acb35d77a974785`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-007/INITIAL-1-bars-1280.png` `2bcda9ee789e4ee4b5407b11fbd24bf1086a3e21a117cd3035fbf8d075b98c1d`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-007/INITIAL-1-story-320-details-open.png` `fc843fe18f45327f7bfc90b0bb611ad99ce66bef22bb73fa3950d70f046736fa`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-007/INITIAL-1-story-390-details-open.png` `2d5bd852000859aa9a1a621f3fd47e78f0f8600e3073c7bd52f3f998f35ae80a`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-007/INITIAL-1-story-1280-details-open.png` `268ca9940e2c3ad88220e943fb024c9858b53cf5aaf14bfcf77ca432883e00d0`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-007/INITIAL-1-india-320.png` `c6527749618c4a004aa28c2285e8cf5806568bc26a57e05cb22137f7c75847f7`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-007/INITIAL-1-india-390.png` `64f9b21fb09d5f89fcfba19a97b0f40e9dd4077fcbec6bb8e9125ff9022049fb`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-007/INITIAL-1-india-1280.png` `72fe7861cb6c68fedebe7d7d0a53cda7501892de6c20ff318d4972d678586e8e`

## Preserved gaps

- Candidate copy only; not adopted product language
- Chapter 2’s income sentence says “GHG emissions”; the page keeps the household consumption-based denominator from Figure 2.25 and SPM B.3.4
- Study income/spending thresholds omitted so they are not read as current cut-offs
- No human comprehension result
- Production adoption, hosting, and public release remain later gates
- CI-05 hold preserved; 708,665 not displayed
- Historical Heat Story 247 billion unused

## Discrepancies

None against the authorized household-copy scope. PR body may still say CURSOR_WORKING because native PR-body update is unavailable.

## Routine CI

NOT_APPLICABLE for this isolated prototype if hosted checks remain absent. HQ owns hosted-check reconciliation.
