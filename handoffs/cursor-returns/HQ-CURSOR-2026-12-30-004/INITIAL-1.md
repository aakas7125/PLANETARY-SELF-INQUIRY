# Cursor return — HQ-CURSOR-2026-12-30-004 / INITIAL-1

- Task ID: HQ-CURSOR-2026-12-30-004
- Issue: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/276
- PR: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/pull/277
- Cycle: INITIAL-1
- Starting main SHA: `044bb90ad6e398dad0b96928b4d86243bcc37cfe`
- Branch: `cursor/hq-cursor-2026-12-30-004-climate-simplified-offline`
- VALIDATED_IMPLEMENTATION_HEAD: `4f4b82011756b3af184c06b84d6986e1ea1cd669`
- EVIDENCE_RETURN_HEAD: `f1ba273540d6ab9a8937757524c6b0b0766c5f64`
- Later metadata-only commit records that evidence head on this return and the cycle lease.
- Self-merge: NO
- Executor result: VERIFIED_FOR_HQ_REVIEW

Durable Issue status was not written. Native Issue-write and PR-body update actions are unavailable. This artifact is transport/evidence only.

## Artifact paths for offline preview

- `design-prototypes/HQ-CURSOR-2026-12-30-004/index.html`
- `design-prototypes/HQ-CURSOR-2026-12-30-004/README.md`

Open `index.html` directly. No install or hosted service is required.

Prior prototype `design-prototypes/HQ-CURSOR-2026-12-30-003/` is unchanged versus starting main.

## Scope implemented

Isolated simplified offline story only:

- One main destination, **Climate Change & Injustice**, with section anchors `#climate-change` and `#climate-injustice`.
- Homepage-like entry keeps Ledger and Phone inquiry represented. They are not working app routes.
- Default story: greenhouse gases trap heat; emissions → warming → harm; plain-language CO₂ vs methane; dated 1.47 °C and approximately 710,000 / 71.5%; household shares; 3.3–3.6 billion; 15×; 573 billion; one nonhuman visual with 47% of 976 and 84.4%.
- GWP table, uncertainty bars, methane lifetime, earlier 1.09 °C figure, extra methodology, and monitor links sit in optional details.
- Candidate-only status is a small top/footer notice. CI-05 hold language stays in the README and optional details.
- No production app, Heat Story, registry, contract, hosting, or release change.

## Changed implementation files

- `design-prototypes/HQ-CURSOR-2026-12-30-004/index.html`
- `design-prototypes/HQ-CURSOR-2026-12-30-004/README.md`

Lease claim commit: `3051553e9219cfaf01c45868c15c4eaa341aced4`.

## Validation toolchain

- Browser: Google Chrome `159.0.8154.112`, headless, `file://` URL
- Node: `v24.24.0` used only to drive Chrome DevTools Protocol
- App install / `npm test` / `npm run typecheck` / `npm run build`: not required by the Issue for this isolated prototype directory; not run
- Lockfile: unchanged; app dependencies not installed for this task

## Checks actually run on the validated implementation head

Opened `file:///.../design-prototypes/HQ-CURSOR-2026-12-30-004/index.html` at viewport widths 320, 390, and 1280.

- Horizontal overflow: 0 on home and default story at all three widths
- Default story heading remained below the sticky header
- Skip link is first in tab order and becomes visible on focus
- Click **Open Climate Change & Injustice** reached `#story`
- In-page **Climate Injustice** jump reached `#climate-injustice` with the section below the header
- Header **Home** returned to `#home`
- Direct `#climate-change` showed the story and hid home
- `performance` resource entries: none on open and after local navigation; source and monitor links were not activated
- Default visible text does not include GWP figures; closed-detail methane fills have height 0
- Opened GWP details at 390 px: four fills `display: block`; heights `10.390625`; widths `259.36`, `87.88`, `268.50`, `96.97`; overflow 0
- Source HTML contains Issue-named quantities: 1.47 °C; ± 0.13 °C in details; approximately 710,000 and 71.5%; methane 11.8 ± 1.8 years; GWP values 79.7 ± 25.8, 27.0 ± 11, 82.5 ± 25.8, 29.8 ± 11; household shares 34–45% / 40–53% / 13–15%; 3.3–3.6 billion; 15×; 573 billion; 47% of 976; 84.4%; 1.09 in details
- Absent from the prototype: 708,665; 244.08; 247 billion
- HTML SHA-256: `6592e0d5bb3023f1f795e9f8475bac9b2329309ad5705724fcb2b6b76bcdeabf`
- README SHA-256: `6f02c2e8293c34c6711f4ebdf19ac49d4892af047c2fdc025aa75f8b8b01fd61`

### Default mobile/desktop scroll length

Compared with the sum of the prior prototype’s separate `#climate-change` and `#climate-injustice` views. No rigid threshold was applied.

| Width | Prior Climate Change | Prior Climate Injustice | Prior combined | New default story | New / combined |
| --- | --- | --- | --- | --- | --- |
| 320 | 3760 | 4017 | 7777 | 3813 | 49.0% |
| 390 | 3380 | 3638 | 7018 | 3454 | 49.2% |
| 1280 | 1958 | 2253 | 4211 | 2605 | 61.9% |

Visual inspection of rendered screenshots is not a human comprehension test.

## Screenshots

Full-page PNGs from the validated implementation. 1280 story capture is 1265 px wide because of the vertical scrollbar.

| File | Pixels | SHA-256 |
| --- | --- | --- |
| `INITIAL-1-home-320.png` | 320×837 | `42093f03d8b1a85717661e9cccf214eeb036e1c312cf9f66466819b235a03276` |
| `INITIAL-1-home-390.png` | 390×746 | `fd081f2df84a992ac32e64255357c919876c09338deae462a0f0b5ef2e204ac3` |
| `INITIAL-1-home-1280.png` | 1280×519 | `b732f727ed5fd83ee6c4b38e837009ad36491de983a7dad8531e0a2564a3420b` |
| `INITIAL-1-story-320.png` | 320×3813 | `945913077a6a56b1a951e8ebbec005d756c0d06b5b72f461076603ccfc42e12a` |
| `INITIAL-1-story-390.png` | 390×3454 | `ede77b7ed3ff6de212c06512ef0533b48bf6cdfc250f5ab0573b19f2deb17ea6` |
| `INITIAL-1-story-1280.png` | 1265×2605 | `970db3f2d4503476b380eb22c29cfd88e2711f0a60180f7621d2d23e3996cc3d` |
| `INITIAL-1-story-390-gwp-open.png` | 390×4009 | `07f16c8f7ab4ab853a25fd35bb123c64e939d9e1c1d7ee636c9a33690465ca23` |

## Hosted CI

No GitHub check runs or Actions runs were present on `4f4b82011756b3af184c06b84d6986e1ea1cd669` at return. Routine app CI is path-filtered and was not expected for this isolated prototype directory.

## Preserved gaps

- Candidate figures are not adopted educational copy.
- WMO full-report PDF unread in the accepted appraisal.
- Lancet 1.1.5 workbook 708,665 remains unused; CI-05 remains on hold for app adoption.
- No human comprehension result.
- Production navigation and specialist copy review remain later gates.

## Discrepancies

None against the Issue quantities. PR body still describes the lease-only head because no native PR-body update action is available.

## Limits

This return does not claim production adoption, public release, or visitor understanding.
