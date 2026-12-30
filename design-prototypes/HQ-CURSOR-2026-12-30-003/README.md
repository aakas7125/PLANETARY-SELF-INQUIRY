# Climate Change and Climate Injustice — offline page candidates

**Status:** Isolated offline prototype. Not production navigation. Not adopted copy. Not public release.

**Task:** HQ-CURSOR-2026-12-30-003 · Issue [#274](https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/274) · Cycle CORRECTION-1

**Evidence authority:** accepted report-only appraisal [`handoffs/research/HQ-CURSOR-2026-12-30-002-climate-primary-pages-appraisal.md`](../../handoffs/research/HQ-CURSOR-2026-12-30-002-climate-primary-pages-appraisal.md) and [HQ review of PR #272](https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/pull/272#pullrequestreview-6557427913).

## Scope

This directory contains one self-contained HTML file and this README.

- Open [`index.html`](index.html) directly in a browser. No install, server, or hosted service is required.
- Native anchors switch among a homepage-like entry, **Climate Change**, and **Climate Injustice**.
- Each climate view links to the other.
- Ledger and Phone inquiry are represented as existing paths. They are not working app routes in this file.
- Original schematic SVG/CSS only. No stock images, embeds, analytics, or automatic network requests.
- Opening the file does not fetch the optional observation links.
- CORRECTION-1 keeps the same candidate quantities. Methane bars now render central values and uncertainty on a 0–110 scale. Household groups are labelled as ranked by per-person emissions, with 0–100% endpoints. Each factual group has a click-only primary-source link.

Out of scope: production routes, homepage or `SiteNav` edits, Heat Story changes, source-registry or contract edits, AP corpus, hosting, Render, release branches, private drafts, and personal data.

## How to open

1. Download or copy this folder.
2. Open `index.html` in a current browser, including from a local `file://` path.
3. Use the header links, or these hashes:
   - `#home`
   - `#climate-change`
   - `#climate-injustice`

No build step.

## Exact source table

All displayed quantities below are **candidate educational display only**. They are not current PSI app claims.

| Display | Exact quantity / wording used | Source / year / denominator | Boundary kept on the page |
| --- | --- | --- | --- |
| Mechanism | Emissions → greenhouse gases / energy imbalance → warming → risk | IPCC AR6 WGI SPM A.1; accepted PSI climate pathway pressure-to-outcome | No personal or purchase causation arrow |
| Methane lifetime | 11.8 ± 1.8 years | IPCC AR6 WGI Table 7.15 | Perturbation lifetime, not a CO₂ twin |
| Non-fossil methane | GWP-20 79.7 ± 25.8; GWP-100 27.0 ± 11 | Table 7.15; per kg pulse relative to CO₂ | Horizon labelled; GWP is a metric choice |
| Fossil methane | GWP-20 82.5 ± 25.8; GWP-100 29.8 ± 11 | Table 7.15 | Shown separately; includes fossil-carbon oxidation CO₂ |
| CO₂ time scale | Multiple lifetimes / long atmospheric residence | Table 7.15 / Chapter 7 | No single GWP assigned here |
| WMO interim warming | 1.47 °C ± 0.13 °C | WMO COP31 update; January–September 2026 vs 1850–1900 | Interim; not a completed annual report; not a long-term threshold crossing. ±0.13 °C recorded in HQ review of #272 |
| AR6 warming context | 1.09 [0.95 to 1.20] °C | IPCC AR6 WGI; 2011–2020 vs 1850–1900 | Dated separately from the WMO 2026 interim figure |
| Household shares | Top 10% 34–45%; middle 40% 40–53%; bottom 50% 13–15% | IPCC AR6 WGIII B.3.4; households ranked by per-person emissions; global consumption-based household GHG | Household consumption, not whole-economy shares |
| High vulnerability | 3.3–3.6 billion people | IPCC AR6 WGII / SYR | Contexts highly vulnerable, not people already harmed |
| Mortality ratio | 15× | WGII; 2010–2020; floods, droughts and storms | Vulnerability-class ratio, not climate-attributed named deaths |
| Heat mortality candidate | Approximately 710,000; 71.5% model-attributed | Lancet Countdown 2026 indicator 1.1.5 headline; global 2023 | Publisher approximate headline only. CI-05 remains on hold for app adoption |
| Labour hours | 573 billion | Lancet Countdown 2026 indicator 1.1.3; global 2025 | Modelled potential hours, not observed wages. Not an India Heat Story number |
| Local population loss | 47% of 976 surveyed species | Wiens 2016 | Local loss, not global extinction |
| Reef heat stress | 84.4% of world coral-reef area | NOAA CRW; 1 January 2023–30 September 2025 | Bleaching-level heat stress, not observed bleaching or death |
| Adaptation | Uneven progress; soft and hard limits | IPCC AR6 WGII C.1 / C.3 | Not a country ranking |

Each factual group also has a click-only primary-source link using the accepted appraisal URLs. Optional outbound observation links, click-only:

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
- Visual inspection is not evidence that a visitor understands the pages.
- Production homepage, mobile navigation, and specialist copy review remain later gates.

## What this prototype does not do

It does not score motives, recommend a purchase, attribute a named victim, show a live casualty counter, or present AP quotations.
