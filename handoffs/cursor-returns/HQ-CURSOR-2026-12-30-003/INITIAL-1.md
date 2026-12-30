# Cursor return — HQ-CURSOR-2026-12-30-003 / INITIAL-1

- Task ID: HQ-CURSOR-2026-12-30-003
- Issue: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/274
- PR: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/pull/275
- Cycle: INITIAL-1
- Starting main SHA: `6d6a2060a0d1874b13f4737205159887413ee40b`
- Branch: `cursor/hq-cursor-2026-12-30-003-climate-primary-pages-offline`
- VALIDATED_IMPLEMENTATION_HEAD: `0d93fce817dd553b5631054e24a24ab6bee59967`
- EVIDENCE_RETURN_HEAD: `b5f8436c7bf5a465b5123a7d6950c0f4227cc2e0`
- Self-merge: NO
- Executor result: VERIFIED_FOR_HQ_REVIEW

Durable Issue status was not written. Native Issue-write and PR-body update actions are unavailable. This artifact is transport/evidence only.

## Artifact paths for offline preview

- `design-prototypes/HQ-CURSOR-2026-12-30-003/index.html`
- `design-prototypes/HQ-CURSOR-2026-12-30-003/README.md`

Open `index.html` directly. No install or hosted service is required.

## Authorized scope implemented

Isolated clickable offline candidate with homepage-like entry and two distinct destinations, Climate Change and Climate Injustice. Existing Ledger and Phone inquiry paths are represented, not implemented. No production routes, homepage, `SiteNav`, Heat Story, source registry, contracts, AP corpus, hosting, or release changes.

## Changed implementation files

- `design-prototypes/HQ-CURSOR-2026-12-30-003/index.html`
- `design-prototypes/HQ-CURSOR-2026-12-30-003/README.md`

Lease claim commit before implementation: `05f7e140a4209a153e42629d18b9b2e7975c0925`.

## Validation toolchain

- Browser: Google Chrome `157.0.8103.50`, headless, `file://` URL
- Node: `v24.24.0` used only to drive Chrome DevTools Protocol
- App install / `npm test` / `npm run typecheck` / `npm run build`: not required by the Issue for this isolated prototype directory; not run
- Lockfile: unchanged; app dependencies not installed for this task

## Checks actually run

Opened `file:///.../design-prototypes/HQ-CURSOR-2026-12-30-003/index.html` with hashes `#home`, `#climate-change`, and `#climate-injustice` at viewport widths 320, 390, and 1280.

- Horizontal overflow: 0 on all nine views
- Visible heading remained below the sticky header on all nine views
- Click from home **Open Climate Change** reached `#climate-change`
- Cross-link **Go to Climate Injustice** reached `#climate-injustice`
- `performance` resource entries: none; optional official monitor links are present and were not activated
- Skip link is first in tab order; with focus emulation it becomes visible (`top: 4`)
- Source contains Issue-named quantities: 1.47 °C ± 0.13 °C; methane 11.8 ± 1.8 years; GWP values 79.7 ± 25.8, 27.0 ± 11, 82.5 ± 25.8, 29.8 ± 11; household shares 34–45% / 40–53% / 13–15%; 3.3–3.6 billion; 15×; approximately 710,000 and 71.5%; 573 billion; 47% of 976; 84.4%
- Absent from the prototype: 708,665; 244.08; 247 billion
- HTML SHA-256: `8120ccabd26f4628b87faaa080f24d3f51fb089eab639993280a76d75ebd3346`
- README SHA-256: `bf7d31f6fa619b0c4e106e0879765c223d37f9bace8f24f15166b334bffc0166`

Visual inspection of rendered screenshots is not a human comprehension test.

## Screenshots

Full-page PNGs from the validated implementation. 1280 captures are 1265 px wide because of the vertical scrollbar.

| File | Pixels | SHA-256 |
| --- | --- | --- |
| `INITIAL-1-home-320.png` | 320×1547 | `4504586d6f2f7387b3e881864b1ed267012b75cb235a6af6a99cda42dde30f1e` |
| `INITIAL-1-home-390.png` | 390×1442 | `dc93911b96d46d335c2d9db781255d3b987da93987a1e9d4a94f2f705a2404c2` |
| `INITIAL-1-home-1280.png` | 1265×873 | `ab34cabc3a6ea809beb40009f4518c504d295ea27b51a4ead1ec159c86f9bd27` |
| `INITIAL-1-climate-change-320.png` | 320×3491 | `22a405f5267716b4cff8430cbfafd0d3aff61f668cc8f15927549e3907144704` |
| `INITIAL-1-climate-change-390.png` | 390×3195 | `36a9bf8fee0a3646b6b1f8a3801510be3fd5bbd57cb4f88cd5b1495cdd7d4dfc` |
| `INITIAL-1-climate-change-1280.png` | 1265×1843 | `b7b64bec9d757041a60500284851101da8797285a8746f8ffbb1172b6efc0166` |
| `INITIAL-1-climate-injustice-320.png` | 320×3049 | `9c45f5fd77fbcf8b2b59fdc332c61e01b30cd2d69d3a50b4c7cd4bc4e8916c34` |
| `INITIAL-1-climate-injustice-390.png` | 390×2733 | `5d679f63771cb9f22dbcb897a03cbe44880f584bf5bc89cf865e3cdf275457c1` |
| `INITIAL-1-climate-injustice-1280.png` | 1265×1701 | `7633120df045706a951b24bf17a2c2b9da7bf9837b6886a8fc8137290449f16e` |

## Preserved gaps

- Candidate educational display only; no claim, copy, or route adoption
- CI-05 remains on hold for app adoption
- WMO full-report PDF unread in the accepted appraisal
- Lancet 1.1.1 heatwave headline not displayed
- Historical Heat Story unchanged
- No human comprehension result
- Production navigation remains a later gate

## Discrepancies

- None against the Issue-named display quantities. HQ review of #272 recorded WMO ±0.13 °C; the accepted appraisal text itself said about 1.47 °C and noted the unread full PDF.

## Routine CI

Hosted check runs on validated implementation head `0d93fce817dd553b5631054e24a24ab6bee59967` and evidence head `b5f8436c7bf5a465b5123a7d6950c0f4227cc2e0`: none. Workflow runs for those SHAs: none. This matches the Issue note that routine app CI may not run because of path filters. ROUTINE_CI: NOT_APPLICABLE.

PR #275 remained draft. The second `open_git_pr` call did not update the PR body; the body still says CURSOR_WORKING. This return artifact is the completed evidence.

Self-merge: NO
Executor result: VERIFIED_FOR_HQ_REVIEW
