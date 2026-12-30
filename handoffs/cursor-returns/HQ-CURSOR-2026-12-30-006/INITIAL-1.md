# Cursor return — HQ-CURSOR-2026-12-30-006 / INITIAL-1

- Task ID: HQ-CURSOR-2026-12-30-006
- Issue: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/280
- PR: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/pull/281
- Cycle: INITIAL-1
- Starting main SHA: `f7e9255659921c0779e0229e6775560ed3dc535d`
- Branch: `cursor/hq-cursor-2026-12-30-006-climate-injustice-visual-story`
- VALIDATED_IMPLEMENTATION_HEAD: `20a0cb4bc4cd0e89a71c2f4fc4d7960a6457958e`
- EVIDENCE_RETURN_HEAD: `3411d679287d2414524db432a39c06341c4f7ebc`
- Later metadata-only commit records that evidence head on this return and the cycle lease.
- Self-merge: NO
- Executor result: VERIFIED_FOR_HQ_REVIEW

Durable Issue status was not written. Native Issue-write and PR-body update actions are unavailable. This artifact is transport/evidence only.

## Scope implemented

Isolated offline story at `design-prototypes/HQ-CURSOR-2026-12-30-006/index.html` plus README.

- Everyday-language climate-change section retained, including dated `+1.47°C`, about `710,000` / `71.5%` in 2023, and `47% of 976`.
- Injustice narrative rewritten with original SVG scenes, 10/100 vs 50/100 household marks, and 34–45% vs 13–15% range bars.
- Default injustice figures now include 3.3–3.6 billion highly vulnerable contexts, 15× mortality ratio, 573 billion global 2025 potential hours, and 84.4% reef heat-stress area.
- India 244.08 billion 2024 all-sector potential hours sit in optional **Look closer**.
- Prior prototypes `003`, `004`, `005` and historical Heat Story files unchanged.
- No app, registry, contract, AP, hosting, or release change.

## Changed implementation files

- `design-prototypes/HQ-CURSOR-2026-12-30-006/index.html`
- `design-prototypes/HQ-CURSOR-2026-12-30-006/README.md`

Lease claim commit: `8d7d1d25ceb5e00d23659155c91c57ff05b5f5df`.

HTML SHA-256: `2a746f18bb41cd8373000393d03518e9a5d316d0871c50cd170c559dba69bb41`  
README SHA-256: `4a92cdcfd9f0655eea97231745d7335ea2104520be4254d424d3aca527ba5d55`

## Validation toolchain

- Browser: Google Chrome `159.0.8154.112`, headless, `file://` URL
- Node: `v24.24.0` used only to drive Chrome DevTools Protocol
- App install / `npm test` / `npm run typecheck` / `npm run build`: not required by the Issue for this isolated prototype directory; not run
- Lockfile: unchanged; app dependencies not installed for this task

## Checks actually run on the validated implementation head

Opened `file:///.../design-prototypes/HQ-CURSOR-2026-12-30-006/index.html` at viewport widths 320, 390, and 1280, with a full reload at each width.

- Horizontal overflow: 0 on home, default story, expanded details, and India look-closer at all three widths
- Default story details closed: 0 open
- Click **Open Climate Change & Injustice** reached `#story`
- Click **Why it is heating** reached `#climate-change` with the section below the sticky header
- Click **Who is most affected** reached `#climate-injustice` with the section below the sticky header
- Header **Home** returned to `#home`
- Skip link becomes visible on focus (`transform: none`, top 8)
- `performance` resource entries: none on open; source links were not activated
- Required figures present, including India 2024 / all sectors / 244.08 billion
- Absent from the HTML: 708,665; 247 billion
- Range-bar fills nonzero at every width
- Source URLs match the accepted appraisal links

### Default visible words and scroll length

Rendered default-story visible words, excluding closed optional details: **501** at 320/390/1280.

Compared with the accepted everyday-language story `#279` / prototype `005`, measured in the same Chrome 159 `file://` session:

| Width | #279 default story scroll | This default story scroll | #279 default words | This default words |
| --- | --- | --- | --- | --- |
| 320 | 2730 | 5534 | 240 | 501 |
| 390 | 2525 | 5277 | 240 | 501 |
| 1280 | 1897 | 4237 | 240 | 501 |

The longer default story is from the requested illustrations and from moving previously optional injustice figures into the default visual narrative. India 2024 remains optional. Visual inspection is not a human comprehension test.

## Screenshots

- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-006/INITIAL-1-home-320.png` `c6131b9d596ca9e91316589bc9c83e748a4b4c71934e96b6f7af3b2e6adfd06f`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-006/INITIAL-1-home-390.png` `28ddc14b15a2a249661cd72f90eac1b5af60b97bbfcc7b50f214b9c613a85532`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-006/INITIAL-1-home-1280.png` `c2c933ee3f21bd6b42eb129ac2f54064cc379be4d8d3f1b1823662b8d84c82f5`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-006/INITIAL-1-story-320.png` `d309119805fed4c88c1980b065d98883884f8e4f5f17c6162ea6d0e6db538551`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-006/INITIAL-1-story-390.png` `ff10c5aec156a18e7f6e88f037eabc9c3468ee18622398c36ffe58d3894532ca`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-006/INITIAL-1-story-1280.png` `a978900a202735c61f7d8721b7ce259a5c5074885cdf5a322ade17e4d6a5d590`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-006/INITIAL-1-story-320-details-open.png` `cbc16cc210c74ee07a50eff5608096636aa3b9d92f725218cd7c29a91cddfde2`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-006/INITIAL-1-story-390-details-open.png` `604fa73d0875f616bbf3908c00942b78bc4fec6329e65cbcf6ce17c6c6d7a9f4`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-006/INITIAL-1-story-1280-details-open.png` `cbfedec18ff0aae6e5462402367793ad24bbc4857b5c85010331889dddc71838`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-006/INITIAL-1-india-320.png` `69568287f22e302588d8938859d5f6368b92d67d763ebc1229622f1cc3cc5a01`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-006/INITIAL-1-india-390.png` `7338827ecb1b9b0d07a59728311d99aa291dd11e2c5467712e7603a79d3be63a`
- `handoffs/cursor-returns/HQ-CURSOR-2026-12-30-006/INITIAL-1-india-1280.png` `da33a5897c7b4a4b64ab4139a299e421ed943e10bd26ee0f6a9f498669c85ccb`

## Preserved gaps

- Candidate figures are not adopted educational copy.
- CI-05 remains on hold for app adoption; 708,665 is not displayed.
- Historical Heat Story 247 billion figure is unchanged and unused here.
- Drawings are original illustrations, not documentary photographs.
- No human comprehension test.
- WMO full-report PDF unread in the accepted appraisal.

## Discrepancies

None against the Issue-required figures and boundaries.

## Routine CI

Hosted check runs on the validated implementation head: 0. Isolated prototype; routine app CI does not apply. ROUTINE_CI: NOT_APPLICABLE.
