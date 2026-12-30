# Cursor return — HQ-CURSOR-2026-12-30-003 / CORRECTION-1

- Task ID: HQ-CURSOR-2026-12-30-003
- Issue: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/274
- PR: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/pull/275
- Cycle: CORRECTION-1
- Starting main SHA: `6d6a2060a0d1874b13f4737205159887413ee40b`
- Prior reviewed head: `8fd70c6d3aaf3dc3da0a05ca62d8df284c3cb69f`
- Branch: `cursor/hq-cursor-2026-12-30-003-climate-primary-pages-offline`
- VALIDATED_IMPLEMENTATION_HEAD: `a36e5523fdf4da3244532592b7c73482a6b98c68`
- EVIDENCE_RETURN_HEAD: `9a62d92b6d6c12554692cb6d2b8ce9c2f4016565`
- Later metadata-only commit records that evidence head on this return and the cycle lease.
- Self-merge: NO
- Executor result: VERIFIED_FOR_HQ_REVIEW

Durable Issue status was not written. Native Issue-write and PR-body update actions are unavailable. This artifact is transport/evidence only.

## Artifact paths for offline preview

- `design-prototypes/HQ-CURSOR-2026-12-30-003/index.html`
- `design-prototypes/HQ-CURSOR-2026-12-30-003/README.md`

Open `index.html` directly. No install or hosted service is required.

## Bounded correction implemented

HQ review `6557563411` findings only:

- `.fill` is now `display: block`, so the four methane GWP bars render nonzero widths.
- Scale is 0 to 110, covering the upper uncertainty bound 108.3. Solid bars are central values; lighter bands are the reported uncertainty.
- GWP-20 and GWP-100 are defined in ordinary language as 20-year and 100-year horizons.
- Household groups are labelled as ranked by per-person emissions, with 0% and 100% endpoints.
- Each factual group has a click-only primary-source link using accepted appraisal #272 URLs.
- Reader-facing copy is shorter. CI-05 hold, workbook, and adoption language sit in optional source details. Concise model/year/scope caveats and prototype-only status remain visible.
- One compact pair of original injustice visuals: heat/people and ecological effects, using existing candidate figures only.

No redesign, new empirical content, production adoption, Heat Story change, hosting, or release.

## Changed implementation files

- `design-prototypes/HQ-CURSOR-2026-12-30-003/index.html`
- `design-prototypes/HQ-CURSOR-2026-12-30-003/README.md`

CORRECTION-1 lease claim commit: `6ebf8b9e56e4af37c853314f6f9f2ebd053f474c`.

## Validation toolchain

- Browser: Google Chrome `157.0.8103.50`, headless, `file://` URL
- Node: `v24.24.0` used only to drive Chrome DevTools Protocol
- App install / `npm test` / `npm run typecheck` / `npm run build`: not required by the Issue for this isolated prototype directory; not run
- Lockfile: unchanged; app dependencies not installed for this task

## Checks actually run on the validated implementation head

Opened `file:///.../design-prototypes/HQ-CURSOR-2026-12-30-003/index.html` with hashes `#home`, `#climate-change`, and `#climate-injustice` at viewport widths 320, 390, and 1280.

- Horizontal overflow: 0 on all nine views
- Visible heading remained below the sticky header on all nine views
- Skip link is first in tab order and becomes visible on focus
- Click from home **Open Climate Change** reached `#climate-change`
- Cross-link **Go to Climate Injustice** reached `#climate-injustice`
- Header **Home** returned to `#home`
- `performance` resource entries: none on open and after local navigation; source and monitor links were not activated
- Four methane `.fill` elements at 390 px: display `block`; heights `11.1875`; widths `236.17`, `80.03`, `244.50`, `88.31`; track width `326`; ratios `0.724`, `0.245`, `0.750`, `0.271`
- GWP-20 bars are longer than GWP-100 bars; fossil bars are slightly longer than the matching non-fossil bars
- Four uncertainty bands rendered with nonzero width and height
- Source HTML contains Issue-named quantities: 1.47 °C ± 0.13 °C; methane 11.8 ± 1.8 years; GWP values 79.7 ± 25.8, 27.0 ± 11, 82.5 ± 25.8, 29.8 ± 11; household shares 34–45% / 40–53% / 13–15%; 3.3–3.6 billion; 15×; approximately 710,000 and 71.5%; 573 billion; 47% of 976; 84.4%
- Absent from the prototype: 708,665; 244.08; 247 billion
- HTML SHA-256: `aefa84d0f99a12f8f649317293eaf3174176ad527920b427aa8eaf42bc688345`
- README SHA-256: `da9b0b452b3a576ceb29445c4e781de922bdd480e8424b813f6ebe31703c82f2`

Visual inspection of rendered screenshots is not a human comprehension test.

## Screenshots

Full-page PNGs from the validated implementation. 1280 captures are 1265 px wide because of the vertical scrollbar. Home screenshots match INITIAL-1 hashes because the home view was unchanged.

| File | Pixels | SHA-256 |
| --- | --- | --- |
| `CORRECTION-1-home-320.png` | 320×1547 | `4504586d6f2f7387b3e881864b1ed267012b75cb235a6af6a99cda42dde30f1e` |
| `CORRECTION-1-home-390.png` | 390×1442 | `dc93911b96d46d335c2d9db781255d3b987da93987a1e9d4a94f2f705a2404c2` |
| `CORRECTION-1-home-1280.png` | 1265×873 | `ab34cabc3a6ea809beb40009f4518c504d295ea27b51a4ead1ec159c86f9bd27` |
| `CORRECTION-1-climate-change-320.png` | 320×3760 | `51fef019a01212164ea57f556666790f54125da6254cd0e36a32704e787a87e5` |
| `CORRECTION-1-climate-change-390.png` | 390×3380 | `049ff264636b71e9d1ccf7bc0183ad315abdc5d4d443532d22bbdff7a1fe1772` |
| `CORRECTION-1-climate-change-1280.png` | 1265×1958 | `2677ee5427291bc296c31cccab17c5d3e35f7e8f9e61bfcdd0820becc20721a9` |
| `CORRECTION-1-climate-injustice-320.png` | 320×4017 | `6cfcb31d227326c40d26eb572a65013410b055fbe5d46c58e0cdf393e0c95e83` |
| `CORRECTION-1-climate-injustice-390.png` | 390×3638 | `c3722359bd9a63aff805979ab12d641a4c60b852fbd6f824183f4fcdaa839560` |
| `CORRECTION-1-climate-injustice-1280.png` | 1265×2253 | `133f0abab2c8d919993f1e36cad8f93510f9e1f925baff06ee6b354e34f9095d` |

## Preserved gaps

- Candidate educational display only; no claim, copy, or route adoption
- CI-05 remains on hold for app adoption
- WMO full-report PDF unread in the accepted appraisal
- Lancet 1.1.1 heatwave headline not displayed
- Historical Heat Story unchanged
- No human comprehension result
- Production navigation remains a later gate

## Discrepancies

- None against the Issue-named display quantities or the bounded CORRECTION-1 findings.

## Routine CI

Hosted check runs on validated implementation head `a36e5523fdf4da3244532592b7c73482a6b98c68`: none. Workflow runs for that SHA: none. This matches the Issue note that routine app CI may not run because of path filters. ROUTINE_CI: NOT_APPLICABLE.

PR #275 remains the existing draft. Self-merge: NO.
Executor result: VERIFIED_FOR_HQ_REVIEW
