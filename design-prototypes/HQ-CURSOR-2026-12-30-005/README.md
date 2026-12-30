# Climate Change & Injustice — everyday-language offline story

**Status:** Isolated offline prototype. Not production navigation. Not adopted copy. Not public release.

**Task:** HQ-CURSOR-2026-12-30-005 · Issue [#278](https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/278) · Cycle INITIAL-1

**Prior artifacts preserved:** [`design-prototypes/HQ-CURSOR-2026-12-30-003/`](../HQ-CURSOR-2026-12-30-003/) and [`design-prototypes/HQ-CURSOR-2026-12-30-004/`](../HQ-CURSOR-2026-12-30-004/) remain unchanged.

**Evidence authority:** accepted report-only appraisal [`handoffs/research/HQ-CURSOR-2026-12-30-002-climate-primary-pages-appraisal.md`](../../handoffs/research/HQ-CURSOR-2026-12-30-002-climate-primary-pages-appraisal.md) and the accepted isolated prototypes from [PR #275](https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/pull/275) and [PR #277](https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/pull/277).

## Scope

This directory contains one self-contained HTML file and this README.

- Open [`index.html`](index.html) directly in a browser. No install, server, or hosted service is required.
- One main destination: **Climate Change & Injustice**, with section anchors `#climate-change` and `#climate-injustice`.
- Homepage-like entry keeps Ledger and Phone inquiry represented. They are not working app routes.
- Original schematic SVG/CSS only. No stock images, embeds, analytics, or automatic network requests.
- Default story uses everyday language. GWP, uncertainty, atmospheric lifetimes, middle household share, vulnerability population, labour hours, reef heat stress, earlier warming figure, and monitor links sit in optional details.
- Candidate-only status is a small top notice. Internal review labels such as CI-05 stay in this README and optional details.

Out of scope: production routes, homepage or `SiteNav` edits, Heat Story changes, source-registry or contract edits, AP corpus, hosting, Render, release branches, private drafts, and personal data.

## How to open

1. Download or copy this folder.
2. Open `index.html` in a current browser, including from a local `file://` path.
3. Use the header links, or these hashes:
   - `#home`
   - `#story`
   - `#climate-change`
   - `#climate-injustice`

No build step.

## Exact source table

All displayed quantities below are **candidate educational display only**. They are not current PSI app claims.

| Display | Exact quantity / wording used | Source / year / denominator | Boundary kept on the page |
| --- | --- | --- | --- |
| Mechanism | Burning fuels / other human activity → greenhouse gases → less heat escapes → warmer world | IPCC AR6 WGI SPM A.1; accepted PSI climate pathway pressure-to-outcome | No personal or purchase causation arrow |
| CO₂ / methane, default | Carbon dioxide builds up and affects climate for a long time; methane warms strongly and is shorter-lived | Table 7.15 / Chapter 7, plain language | No GWP, formula, or lifetime number in the default story |
| Methane lifetime, details | 11.8 ± 1.8 years | IPCC AR6 WGI Table 7.15 | Perturbation lifetime, not “gone after 12 years” |
| Non-fossil methane, details | GWP-20 79.7 ± 25.8; GWP-100 27.0 ± 11 | Table 7.15; per kg pulse relative to CO₂ | Optional details; horizon labelled |
| Fossil methane, details | GWP-20 82.5 ± 25.8; GWP-100 29.8 ± 11 | Table 7.15 | Optional details; includes fossil-carbon oxidation CO₂ |
| WMO interim warming | 1.47 °C; ± 0.13 °C in details | WMO COP31 update; January–September 2026 vs 1850–1900 | Interim; not a completed annual report; not a long-term threshold crossing |
| AR6 warming context, details | 1.09 [0.95 to 1.20] °C | IPCC AR6 WGI; 2011–2020 vs 1850–1900 | Dated separately from the WMO 2026 interim figure |
| Heat mortality candidate | Approximately 710,000; 71.5% model-attributed | Lancet Countdown 2026 indicator 1.1.5 headline; global 2023 | Publisher approximate headline only. CI-05 remains on hold for app adoption |
| Local population loss | 47% of 976 surveyed species | Wiens 2016 | Local loss, not global extinction |
| Household shares, default | Top 10% 34–45%; bottom 50% 13–15% | IPCC AR6 WGIII B.3.4; households ranked by per-person emissions; global consumption-based household GHG | Household consumption, not whole-economy shares |
| Household share, details | Middle 40% 40–53% | Same WGIII B.3.4 account | Same household-consumption boundary |
| Mortality ratio | 15× | WGII / SYR; 2010–2020; floods, droughts and storms | Vulnerability-class ratio, not climate-attributed named deaths |
| High vulnerability, details | 3.3–3.6 billion people | IPCC AR6 WGII / SYR | Contexts highly vulnerable, not people already harmed |
| Labour hours, details | 573 billion | Lancet Countdown 2026 indicator 1.1.3; global 2025 | Modelled potential hours, not observed wages. Not an India Heat Story number |
| Reef heat stress, details | 84.4% of world coral-reef area | NOAA CRW; 1 January 2023–30 September 2025 | Bleaching-level heat stress, not observed bleaching or death |
| Adaptation, details | Uneven progress; soft and hard limits | IPCC AR6 WGII C.1 / C.3 | Not a country ranking |

Each default factual group has a click-only **Source** link using the accepted appraisal URLs. Optional details name the same sources in full. Optional outbound observation links, click-only:

- https://gml.noaa.gov/ccgg/trends/
- https://pulse.climate.copernicus.eu/
- https://www.climatecentral.org/climate-shift-index
- https://coralreefwatch.noaa.gov/product/5km/index.php

## Known gaps

- Candidate figures are not adopted educational copy.
- WMO full-report PDF was not independently read in the accepted appraisal.
- Lancet 1.1.5 workbook value 708,665 is not shown as independently reproduced evidence. App adoption of CI-05 remains on hold.
- Lancet 1.1.1 heatwave-day headline is not displayed.
- Historical India Heat Story figures are unchanged and unused here.
- No human comprehension test.
- Visual inspection is not evidence that a visitor understands the page.
- Production homepage, mobile navigation, and specialist copy review remain later gates.

## What this prototype does not do

It does not score motives, recommend a purchase, attribute a named victim, show a live casualty counter, or present AP quotations.
