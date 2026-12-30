# Climate Change and Climate Injustice primary pages — evidence and architecture appraisal

- Task ID: HQ-CURSOR-2026-12-30-002
- Issue: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/269
- Cycle: INITIAL-1
- Executor: Cursor
- Starting main: `d17fd0baa64cf6efa49a38a9a9f6a7ed84140355`
- Retrieval date: 30 December 2026
- Return: report only. No source, copy, route, or product adoption.

This report inventories the current site, independently retrieves the Issue-named public sources, and proposes a two-page information architecture. It does not adopt claims, page copy, AP wording, routes, homepage edits, hosting, or release. Candidate educational statements remain candidates until HQ and the relevant specialists accept them.

Science, AP sources, and PSI inquiry stay separate. No APP-specific claim is introduced. No personal moral score, ranking, purchase conclusion, live casualty counter, or individual victim attribution is proposed.

## 1. Scope, reads, and non-adoption

Read on starting main `d17fd0b`:

- `AGENTS.md`, `PROJECT_CONSTITUTION.md`, `OWNER_CONTROL.md`, `project-state/UNIVERSAL_ISSUE_CONTROL_PLANE.md`
- `project-state/PSI_R4_ENTRY_PREPARATION_2026-10-18.md`
- `app/src/components/site-nav.tsx`, `app/src/routes/index.tsx`, `app/src/components/hero-section.tsx`, `app/src/components/phone-inquiry-bridge.tsx`
- `app/src/lib/smartphone/empirical-climate-boundary.mjs`, `evidence/CLAIM_REGISTRY.json`, `evidence/SOURCE_REGISTRY.json`, `contracts/EMPIRICAL_SMARTPHONE_V0.md`
- accepted report-only climate audit `handoffs/research/HQ-RE-2026-10-17-003-ap-climate-claim-audit.md` (#200 / PR #204)
- offline Heat Story `design-prototypes/HQ-LC-2026-10-26-003/heat-outdoor-work-story.md` and visual-v2/v3 artifacts (#238 / #239 / #265)
- Lancet India heat appraisal `handoffs/research/HQ-RE-2026-12-29-005-india-heat-provenance.md` (#258 / PR #261)

Owner direction recorded on Issue #269 selects Climate Change and Climate Injustice as distinct primary website destinations. That direction selects architecture, not unreviewed claims, page copy, or public release.

No production route, homepage, navigation, source registry, AP corpus, contract, immutable package, Heat Story prototype, or existing app file was changed.

## 2. Current route and navigation inventory

Inspected current production routes from `app/src/routes/`:

| Route | Role now |
| --- | --- |
| `/` | Homepage. Order: Hero → household Ledger → Dependencies/Proof → Framework → Phone inquiry bridge → Research → Close. |
| `/smartphone` | Phone inquiry. Neutral keep / repair / used / refurbished / new path remains. |
| `/journey` | Journey record page. |
| `/constitution` | Principles. Optional German pilot remains page-local. |

No `/climate-change` or `/climate-injustice` route exists. No dairy-inquiry route exists in the current production app. The household Ledger is a homepage section (`/#ledger`), not a separate vertical route.

Current `SiteNav` links:

- homepage anchors: Ledger, Dependencies, Framework, Papers
- `/journey` Journey
- `/smartphone` Phone inquiry
- `/constitution` Principles

The header already wraps (`flex-wrap` on small screens; `sm:flex-nowrap` from the `sm` breakpoint). Adding two primary destinations will increase wrap pressure on 320/390 widths. This inventory is source mapping, not a rendered mobile-findability test. R4 already recorded that the homepage primary action is “Open the household ledger”, and that this does not prove visitors cannot find the phone route.

Homepage hero still opens with the Protect Four proposition and the four-name inputs. The phone bridge remains later in the document, with accepted boundary copy: it does not recommend a purchase, prove the Protect Four proposition, or claim a complete life-cycle assessment.

Existing homepage Proof cards already cite climate-related literature. Those cards are current product copy. This report does not re-appraise Mora 2017, Poore & Nemecek 2018, Richardson et al. 2023, Forster et al. 2025, or Chancel 2022, and does not treat those cards as newly accepted climate-page claims.

## 3. Existing accepted product facts versus new educational candidates

Already accepted, and not expanded by this report:

- `SP-PATH-CLIMATE-001`: manufacturing-related smartphone GHG emissions contribute incrementally to climate change; climate change increases risks to people and ecosystems. Attribution is `pressure_to_outcome`. Conditions include “no individual victim or ecosystem attribution”. Sources S1, S8, S9. Registry citation metadata for S8/S9 remains package-limited: “IPCC AR6 WGI” / “IPCC AR6 WGII”, with no DOI or URL inferred into the registry.
- Empirical contract: climate, materials, water, waste, people and ecosystems stay distinct. Unsupported outputs include victims/deaths caused or avoided, biodiversity area/species loss, and unified scores.
- Constitution principle 12: a phone decision may be connected to shared planetary systems and location-relevant aggregate risks, never attributed as the individual cause of a particular victim or event.
- Heat Story remains an offline prototype. HQ accepted #258/#261 as a qualified report only. The dated 2025 India card keeps the historical rounded 247 billion potential-hours figure. The 2026 workbook revises India 2024 to 244.08 billion. Both are modelled potential hours, not observed losses. Human comprehension remains unverified. No website integration follows.
- #200 remains a qualified Research audit of one AP climate video. Report acceptance did not add claims, metrics, or AP language to the app.

New educational candidates below are source-backed possibilities for later specialist/HQ review. They are not current app claims.

## 4. Source retrieval record

Direct `curl` of IPCC HTML chapter/SPM pages returned HTTP 403. Original IPCC PDFs were retrieved. IPCC HTML was also readable through a separate fetch of the same official URLs; numerical table values below were taken from the PDFs.

| Record | Requested / used URL | Result | Bytes | SHA-256 |
| --- | --- | --- | --- | --- |
| IPCC AR6 WGI Chapter 7 HTML | https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-7/ | curl HTTP 403, 5,178 bytes | 5178 | `2b0069ca98c5f3998595cbdaacfe7c869fb81cb72e3bbc56a9f72c3c5f89ba1e` |
| IPCC AR6 WGI Chapter 7 PDF | https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_Chapter07.pdf | HTTP 200 PDF, 132 pages | 22836832 | `470d2662fdd212421617a32c684e8106a4221a7235bdfff40a278eff02febfa9` |
| IPCC AR6 WGI SPM PDF | https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_SPM.pdf | HTTP 200 PDF, 32 pages | 3361797 | `37c9fa760757524c8d69630a89cecab9ebcacb66786970a3439da0619875e446` |
| IPCC AR6 WGII SPM headlines HTML | https://www.ipcc.ch/report/ar6/wg2/resources/spm-headline-statements/ | curl HTTP 403; official HTML readable by separate fetch | 5252 curl body | `46911984b4ea2a50b511a2712db71582ccb8e2c57aad6ca6adaf26406cd2d3ea` |
| IPCC AR6 WGII SPM PDF | https://www.ipcc.ch/report/ar6/wg2/downloads/report/IPCC_AR6_WGII_SummaryForPolicymakers.pdf | HTTP 200 PDF, 34 pages | 1389642 | `dde489125987b9d743b7df0849f7c90b497f81f3c4703c64cd6061a84693f9e5` |
| IPCC AR6 SYR SPM HTML | https://www.ipcc.ch/report/ar6/syr/summary-for-policymakers/ | curl HTTP 403; official HTML readable by separate fetch | 5215 curl body | `6ac8867149342e87ba9036d8350a6dcbfa7499cd360b9347dd0074801f544f05` |
| IPCC AR6 SYR SPM PDF | https://www.ipcc.ch/report/ar6/syr/downloads/report/IPCC_AR6_SYR_SPM.pdf | HTTP 200 PDF, 42 pages | 5552060 | `3e347d04913c8fcc180c10efec372681554f3d735a7f0b2e6c7d991ddbb29c11` |
| IPCC AR6 WGIII SPM HTML | https://www.ipcc.ch/report/ar6/wg3/chapter/summary-for-policymakers/ | curl HTTP 403; official HTML readable by separate fetch | 5255 curl body | `492a994ac8832d216e2ac1a6a916c65cee4fe93b691d6d602befbac5bf5eb7e9` |
| IPCC AR6 WGIII SPM PDF | https://www.ipcc.ch/report/ar6/wg3/downloads/report/IPCC_AR6_WGIII_SummaryForPolicymakers.pdf | HTTP 200 PDF, 56 pages | 1304166 | `fdec68c55cbf64ddf2d65c468f9125c1111413fcc35aa01c94810e4548e6c778` |
| IPCC AR6 WGII Chapter 2 HTML | https://www.ipcc.ch/report/ar6/wg2/chapter/chapter-2/ | curl HTTP 403; official HTML readable by separate fetch | 5180 curl body | `4e692596d3934a874ec671ac600137d4cf7fcd54ffb670a98a10b811e6b8f3e5` |
| IPCC AR6 WGII Chapter 2 PDF | https://www.ipcc.ch/report/ar6/wg2/downloads/report/IPCC_AR6_WGII_Chapter02.pdf | HTTP 200 PDF | 21745080 | `70d3aff993d8229e96182bfde627765908e0afc701ab277fac3d1c89e2fc0942` |
| WMO COP31 update landing | https://public.wmo.int/resources/publication-series/state-of-climate-update-cop/state-of-climate-update-cop31 | HTTP 200 HTML. Title: *State of the Climate Update for COP31*. Publication date shown: 9 November 2026. A site footer also shows “Last updated: 25 November 2026”; that footer date is not treated as the publication date. | 110126 | `4a0e8bb3702cd14be68f94cae40c4f51b7f515c0a0540a569657d92f160286bc` |
| WMO COP31 press release | https://public.wmo.int/media/press-release/state-of-climate-2026-gives-new-meaning-phrase-charts | HTTP 200 HTML, 9 November 2026 | 136182 | `0f0ac87195a03bc251559ecb42fe4e1786f40de1c7afbc8eb3dad3467b86e35f` |
| WMO e-Library record | https://library.wmo.int/records/item/69998-state-of-the-climate-update-for-cop31 | HTTP 200 HTML shell, 23,024 bytes. Full-report PDF bytes not recovered from this session. | 23024 | `1933d08357799479c089b3d01c05821bc6d87156666eb15783af7d4069a9c38c` |
| Lancet 1.1.5 page | https://data.lancetcountdown.org/data-explorer/1.1.5-heat-related-mortality | HTTP 200 HTML. 2026 indicator. | 218359 | `7394f48ddcd10c8c07384c2014c99c4ccecb738732b2e1105c2c1667b34baa4c` |
| Lancet 1.1.5 XLSX | https://data.lancetcountdown.org/downloads/2026/1.1.5/6e5c7c0853fc/lancet-countdown-2026-1.1.5-heat-related-mortality.xlsx | HTTP 200 | 99631 | `6e5c7c0853fc1c81f4dbe418d719cb7c29ca2c2df266cadf09fb142f219c1d95` |
| Lancet 1.1.1 page | https://2026.data.lancetcountdown.org/data-explorer/1.1.1-heatwave-exposure | HTTP 200 HTML | 221431 | `4fdae8a3ad6e138097458f33b603ce8d4defd0362004a15bc56986eed91e3b4c` |
| Lancet 1.1.1 XLSX | https://2026.data.lancetcountdown.org/downloads/2026/1.1.1/52081113e976/lancet-countdown-2026-1.1.1-vulnerable-populations.xlsx | HTTP 200. Workbook is indicator 1.1.1.2 only. | 1677075 | `52081113e976b2d3a7f660eefda189dc18a2cbcd9ab4b33ee0cc645f2197da94` |
| Lancet 1.1.3 page | https://2026.data.lancetcountdown.org/data-explorer/1.1.3-change-in-labour-capacity | HTTP 200 HTML | 217501 | `c8576ebfa46362f7c86ec1b1a841e06945af5861544bd17320e737095e098166` |
| Lancet 1.1.3 XLSX | https://2026.data.lancetcountdown.org/downloads/2026/1.1.3/1f88e382720d/lancet-countdown-2026-1.1.3-working-hours-lost.xlsx | HTTP 200. Same SHA-256 as the #258/#261 accepted workbook fingerprint. | 1267580 | `1f88e382720de6c99e6183c55bb600afc985fe9bf31c4ae530de251a11bd53b2` |
| Wiens 2016 | https://doi.org/10.1371/journal.pbio.2001104 → PLOS HTML; printable PDF retrieved | HTTP 200 | PDF 1259650 | PDF `ce57054c55ca8ac9d79b9d92941b0ea098fb8bdf0ffd4b9cf3cfdc62266a2e5a` |
| NOAA CRW fourth-event status | https://coralreefwatch.noaa.gov/satellite/research/coral_bleaching_report.php | HTTP 200 HTML. Page updated 2 June 2026. | 25234 | `d48ccb9c370ee02e46c5db311665f9a7d7f2b1a22d474f08e6fb3018ebd11b13` |
| NOAA CRW daily 5 km products | https://coralreefwatch.noaa.gov/product/5km/index.php | HTTP 200 HTML | 101535 | `5bc3c11182d0d4014980046a0258fd307053d1ae58f81717d78307c161972007` |
| NOAA GML Mauna Loa CO2 | https://gml.noaa.gov/ccgg/trends/ | HTTP 200 HTML. Last updated 16 December 2026. | 32954 | `f39687401f9a0befd900de65c3281d9971a52b12df5430e3f36bad3516c919b7` |
| NOAA GML global CO2 | https://gml.noaa.gov/ccgg/trends/global.html | HTTP 200 HTML. Last updated 16 December 2026. | 29937 | `02762631a9dea985d3494c3342744b8c8cd2174de2779060756864026d711aea` |
| Copernicus Climate Pulse | https://pulse.climate.copernicus.eu/ and `/about` | HTTP 200 HTML shells. Interactive charts need JavaScript. About page dated 28 December 2026. | home 7668 | `b9d9f5e820ced46d4b4a7260083c72f3e8a61b7982b50a1d7bc55c00285a2e55` |
| Climate Central CSI landing | https://www.climatecentral.org/climate-shift-index | HTTP 200 HTML | 174798 | `4561a2268762780d03136a3d94d0131ade2937e1816a10e8560b5cb71e956b0e` |
| Climate Central CSI map | https://csi.climatecentral.org/ | HTTP 200 HTML shell. Map reported a load error in this session. | 3721 | `fa4520997ff5d3aaaa064b4d314bae24ab7f390e4d2935a2d37e905b12cc8bcf` |

No raw PDF, HTML, or workbook is committed. Retrieval files remain outside the repository.

## 5. Claim map from independently read sources

Status key: `CANDIDATE` = source-backed educational candidate, not adopted. `HOLD` = do not use until the named gap is closed. `EXISTING_ACCEPTED` = already accepted PSI fact, unchanged.

### 5.1 Climate Change candidates

| ID | Candidate statement | Locator | Denominator / geography / year | Method / uncertainty / limits | Status |
| --- | --- | --- | --- | --- | --- |
| CC-01 | Human influence has warmed the atmosphere, ocean and land. Observed GHG increases since about 1750 are caused by human activities. | IPCC AR6 WGI SPM A.1 and A.1.1, 2021. PDF SHA-256 `37c9fa76…e446`. | Global. SPM concentrations are 2019 annual averages: CO2 410 ppm, CH4 1866 ppb, N2O 332 ppb. | Assessment finding. 2019 values are historical SPM figures, not current 2026 observations. | CANDIDATE |
| CC-02 | Global surface temperature in 2011–2020 was 1.09 [0.95 to 1.20] °C higher than 1850–1900. Human-caused increase from 1850–1900 to 2010–2019: likely 0.8–1.3 °C, best estimate 1.07 °C. | WGI SPM A.1.2 and A.1.3 | Global surface temperature. | AR6 assessed ranges. Not a 2026 observation. Do not mix with WMO 1.47 °C without dating both. | CANDIDATE |
| CC-03 | Cumulative anthropogenic CO2 and warming are near-linear. Each 1,000 GtCO2 likely causes 0.27–0.63 °C, best estimate 0.45 °C (TCRE). | WGI SPM D.1.1, PDF p. 28. Existing package S8 scope is “Cumulative CO2 to warming.” | Global. | TCRE is a climate metric, not a household or phone factor. Existing homepage Proof card already cites ~0.45 °C; that card is existing copy, not a new adoption. | CANDIDATE for a dated climate page; EXISTING_ACCEPTED as S8 scope only |
| CC-04 | CO2 has multiple lifetimes / a long atmospheric residence; methane perturbation lifetime is 11.8 ± 1.8 years. Non-fossil methane GWP-20 79.7 ± 25.8 and GWP-100 27.0 ± 11. Fossil methane GWP-20 82.5 ± 25.8 and GWP-100 29.8 ± 11. | WGI Chapter 7 Table 7.15, PDF p. 95 / report p. 1017. | Per kg pulse relative to CO2. GWP is a metric choice, not a physical constant of the climate system. | Table includes carbon-cycle responses and chemical effects. Fossil methane metrics are slightly higher because they include CO2 from fossil-carbon oxidation. Chapter 7 Box 7.3, PDF p. 95 / report p. 1017: the Report does not recommend one emissions metric. | CANDIDATE |
| CC-05 | January–September 2026 global average surface temperature was about 1.47 °C above the 1850–1900 pre-industrial average. 2026 is expected to be one of the four warmest years on record. Past 12 years (2015–2026) are set to be the warmest on record. | WMO *State of the Climate Update for COP31*, landing page and 9 November 2026 press release. | Global. January–September 2026 only. | Interim update, not a completed annual *State of the Global Climate* report. Landing page: data where available up to September 2026; does not reflect the most recent El Niño impacts. Press release: the 1.47 °C figure is likely to rise through year-end because of El Niño. Full-report PDF was not independently read. Not a long-term threshold-crossing statement. | CANDIDATE with access limit: full PDF unread |
| CC-06 | Mauna Loa monthly mean CO2: November 2026 429.18 ppm; November 2025 426.46 ppm. Global monthly mean: September 2026 425.14 ppm; September 2025 423.06 ppm. | NOAA GML trends pages, last updated 16 December 2026. | Mauna Loa is one observatory. Global mean is averaged over marine surface sites. Last year of global data still preliminary. | Observation of concentration, not emissions and not warming by itself. Do not present as a live PSI counter. | CANDIDATE as dated observation links |
| CC-07 | Copernicus Climate Pulse shows near-real-time daily global air and sea-surface temperatures from ERA5. | https://pulse.climate.copernicus.eu/about, page date 28 December 2026. | Global reanalysis product. | Reanalysis, not a thermometer at the visitor’s location. Interactive charts were not rendered in this session. No tracking embed proposed. | CANDIDATE as an outbound observation link |
| CC-08 | Climate Central Climate Shift Index maps change in likelihood of daily temperatures due to climate change. | CSI landing and https://csi.climatecentral.org/. Map page for 30 December 2026 said it used NOAA GFS forecasts through 2026-12-29T18Z; the map itself failed to load in this session. | Daily local/global temperature likelihood, not mortality. | Attribution map. Not a casualty product. Interactive map not independently inspected beyond the shell and legend text. | CANDIDATE as an outbound link, with map-load limit |

### 5.2 Climate Injustice candidates

| ID | Candidate statement | Locator | Denominator / geography / year | Method / uncertainty / limits | Status |
| --- | --- | --- | --- | --- | --- |
| CI-01 | Vulnerability differs among and within regions. About 3.3 to 3.6 billion people live in contexts highly vulnerable to climate change. Human and ecosystem vulnerability are interdependent. | WGII SPM B.2; SYR SPM A.2.2; WGII headline statements, 28 February 2022. | Global population context, AR6 assessment. | High confidence assessment. “Contexts that are highly vulnerable” is not a count of people already harmed. | CANDIDATE |
| CI-02 | Between 2010 and 2020, human mortality from floods, droughts and storms was 15 times higher in highly vulnerable regions than in regions with very low vulnerability. | WGII SPM B.2, PDF p. 12; SYR SPM A.2.2, PDF p. 11. | Regional vulnerability classes, 2010–2020. | High confidence. This is a mortality ratio across vulnerability classes, not a climate-attribution share and not a named-victim count. | CANDIDATE |
| CI-03 | The 10% of households with highest per-capita emissions contribute 34–45% of global consumption-based household GHG emissions; middle 40% contribute 40–53%; bottom 50% contribute 13–15%. | WGIII SPM B.3.4 and footnote 21, PDF p. 13. SYR SPM PDF p. 11, in the A.1 emissions discussion, repeats the top 10% / bottom 50% household shares. | Global household consumption-based GHG emissions. Footnote 21: bottom 50% spend less than USD 3 PPP per capita per day; top 10% spend more than USD 23 PPP. | High confidence. Household consumption is not the whole global economy. Production-based national totals, AFOLU, and government/investment emissions are different accounts. Wide top-10% range reflects spending range and method differences. Not a personal score. | CANDIDATE |
| CI-04 | In all regions, increases in extreme heat have resulted in human mortality and morbidity. | WGII SPM PDF p. 11; SYR SPM A.2.5, PDF p. 12. | Assessed regions, AR6. | Very high confidence for heat mortality/morbidity. Does not give a 2023 or 2026 death count. | CANDIDATE |
| CI-05 | Lancet 2026 indicator 1.1.5 headline: in 2023, heat was associated with a record-high 710,000 estimated deaths globally, with 71.5% attributed to climate change. | Indicator page and workbook key findings. Workbook Global sheet 2023: Factual AN `708665`, Pct Climate Change `71.5`. | Global modelled estimate for calendar 2023. Series on the page runs 2006–2023. | Modelled heat-related mortality from a 129-country database plus meta-prediction, not a civil-registration census of named victims. Counterfactual attribution is modelled. Caveat: exposure-response held constant; adaptation not captured. Headline 710,000 and workbook 708,665 are not identical; do not silently reconcile. Indicator last updated September 2026. Year is 2023, not 2025 or 2026. | HOLD pending HQ/Research reconciliation of 710,000 versus 708,665; 71.5% matches |
| CI-06 | Lancet 2026 indicator 1.1.1 headline: globally, 83% (11.3 of 13.5) of the heatwave days to which people were exposed on average in 2025 would not have been expected without climate change. Workbook 1.1.1.2: infant exposure rose from 5.1 days in 2006–15 to 8.8 days in 2016–25; older adults from 7.2 to 11.5; 2025 second highest on record. | Indicator HTML headline; downloaded workbook is 1.1.1.2 only. | Global population-weighted exposure. Vulnerable groups: infants <1 and adults ≥65. Heatwave: ≥3 consecutive days with min and max above the 1986–2005 95th percentile. | Counterfactual temperatures are estimated. HTML headline 11.3 of 13.5 was not independently recomputed from a 1.1.1.1 workbook, because that workbook was not the file linked for download. Humidity ignored. | CANDIDATE for the HTML headline and the 1.1.1.2 workbook findings, with the unreproduced 1.1.1.1 arithmetic marked |
| CI-07 | Lancet 2026 indicator 1.1.3: in 2025, heat exposure led to 573 billion potential work hours lost, second highest on record, 35% above the 2006–15 annual average. Workbook Global 2025 `TotalSunAgCon` = 573,481,627.17 thousand hours. India 2024 = 244,081,528.02 thousand hours (244.08 billion); India 2025 = 208.46 billion. | Indicator page and original 2026 workbook. | Global 2025 versus India country-years. Units: thousands of potential hours. | Modelled potential hours from WBGT, sector metabolic rates, and national employment shares. Not observed missed shifts, wages, or household losses. Do not replace the historical India Heat Story 247 billion figure with 573 billion or with 244.08 billion in this task. | CANDIDATE as global 2025 context only; India historical card unchanged |
| CI-08 | Adaptation progress is uneven, with observed adaptation gaps. Soft limits can be overcome mainly by addressing financial, governance, institutional and policy constraints. Hard limits have been reached in some ecosystems. | WGII SPM C.1, PDF p. 20; C.3, PDF p. 26; headlines page dated 28 February 2022. | Global assessment. | High confidence. Not a country ranking and not a PSI adaptation score. | CANDIDATE |
| CI-09 | Wiens 2016: climate-related local extinctions already occurred in 47% of 976 surveyed plant and animal species. Tropical 55% versus temperate 39%; animals 50% versus plants 39%; freshwater 74%, terrestrial 46%, marine 51%. | PLOS Biology, published 8 December 2016, DOI 10.1371/journal.pbio.2001104. Abstract and results. | 976 species from 27 range-shift studies. Local extinction = absence from a previously occupied warm-edge location. | Local population loss is not global extinction. The author discusses publication bias and other possible non-climate causes. IPCC WGII Chapter 2, PDF p. 24 / report p. 220, cites the same 47% of 976 figure and states that disappearances of local populations are more frequent and better documented than whole-species extinctions. | CANDIDATE |
| CI-10 | NOAA CRW: fourth global bleaching event confirmed 15 April 2024. From 1 January 2023 to 30 September 2025, bleaching-level heat stress affected about 84.4% of world coral-reef area; mass bleaching documented in at least 83 countries and territories. Page updated 2 June 2026 states the event likely ended in 2025. Previous record: 2014–2017, 68.2%. | CRW status page. | Global reef area under bleaching-level heat stress, not a count of observed dead reefs. | Heat-stress area is not the same as observed bleaching or mortality. Cumulative 2023–2025 event is distinct from the current daily 5 km monitor. Daily products show current Alert, DHW, HotSpot and SST, not a live death counter. | CANDIDATE |

Human aggregate death estimates, if later accepted, remain climate-education context. They are not attribution to a product, household, or person.

## 6. Proposed two-page architecture

Candidate routes, not implemented: `/climate-change` and `/climate-injustice`.

Each page is a standalone entry. A visitor can arrive from main navigation or the homepage without first opening the phone inquiry or the Ledger.

Proposed navigation, for later authorized implementation only:

- Keep Ledger, Phone inquiry, Journey, Principles, and the existing homepage anchors.
- Add two primary links: Climate Change and Climate Injustice.
- Because the current header already wraps on small screens, later implementation should keep both climate links visible without hiding Phone inquiry or Ledger. Exact mobile treatment needs a rendered check; this report does not claim current or future findability.

Proposed homepage placement, for later selection only:

- Keep the current Ledger-first hero and phone bridge.
- Add a distinct homepage entry to the two climate pages that does not replace “Open the household ledger” or “Begin the phone inquiry”.
- Do not bury the climate pages inside the phone inquiry, the Ledger, or a single combined climate accordion.

Cross-links, optional and later:

- Phone inquiry may link out to Climate Change for the accepted incremental-pressure boundary, without turning a phone choice into a victim claim.
- Ledger may link out to Climate Injustice for dated household-share context, without converting Ledger sliders into a moral score.
- Each climate page links to the other, and may offer optional entry to `/smartphone` and `/#ledger`. Original user choices stay available.

### 6.1 Climate Change page outline

1. What climate change is: human-caused warming; well-mixed greenhouse gases. Dated IPCC AR6 WGI statements.
2. Mechanism diagram: emissions → atmospheric concentration → energy imbalance → warming and related physical changes. No personal causation arrow.
3. Time scales: CO2 cumulative/long-lived versus methane ~11.8-year perturbation lifetime; show non-fossil methane GWP-20 and GWP-100 as a range bar with metric caveats. Do not pick one GWP as “the” methane number.
4. Observed and dated impacts: AR6 observed warming; WMO January–September 2026 interim 1.47 °C, labelled interim.
5. Current observational monitors as outbound links: NOAA GML CO2, Copernicus Climate Pulse, Climate Central CSI, NOAA CRW daily 5 km. Explain what each shows. No tracking embeds. No fake realtime mortality.
6. Optional PSI inquiry, clearly labelled Project Interpretation, with no new AP wording.

### 6.2 Climate Injustice page outline

1. Contribution and vulnerability are uneven: WGII 3.3–3.6 billion; WGIII household consumption shares, labelled household not whole-economy.
2. Measured/modelled health: IPCC heat mortality statements; Lancet candidates only after year and model limits are accepted. No live casualty counter.
3. Livelihoods: Lancet potential labour hours, labelled modelled and potential. Keep India Heat Story historical and offline unless separately authorized.
4. Nonhuman ecosystems: Wiens local extinctions; NOAA bleaching-level heat-stress area versus observed bleaching/death; daily monitor versus ended fourth event.
5. Adaptation disparities: WGII uneven progress and limits.
6. Optional PSI inquiry, separate from science. No personal moral score.

## 7. Visual concepts and exact limits

| Visual | Purpose | Must show | Must not imply |
| --- | --- | --- | --- |
| Causal diagram | Greenhouse mechanism and later risk pathways | Dated source labels; pressure-to-outcome arrows | That one purchase or person caused a named harm |
| Methane/CO2 range bars | Different time scales and GWP-20 versus GWP-100 | Non-fossil and fossil methane separately; uncertainty bars from Table 7.15 | That GWP-100 is the only valid metric, or that methane and CO2 behave the same over centuries |
| Household share bars | WGIII B.3.4 | Top 10% / middle 40% / bottom 50% ranges; household consumption-based label | Whole-economy shares, national production totals, or a visitor’s personal rank |
| Vulnerability / mortality ratio | WGII 3.3–3.6 billion and 15-times figure | Vulnerability class, 2010–2020, floods/droughts/storms | Climate-attributed named deaths |
| Population or reef exposure chart | Scope-accurate exposure | Exact denominator: people in high-vulnerability contexts; infants/older adults; reef area under bleaching-level heat stress | Observed deaths, global species extinction, or current daily reef death |
| Labour-hours range or comparison | Potential hours | Global 2025 versus dated India figures kept separate | Observed wage loss or reuse of 573 billion as an India number |

No prescriptive score. No live casualty counter. Friendly accessible presentation is a later design task.

## 8. Science versus PSI questions

Science pages may present accepted-or-candidate empirical statements with source, date, geography, unit, and limit.

PSI inquiry, if later authorized, remains Project Interpretation. Example direction only, not adopted copy: a visitor may be asked what, if anything, a dated aggregate finding changes in how they see a shared climate, without scoring motive or prescribing a purchase.

No new AP content is proposed. Existing Framework links and accepted AP boundaries stay as they are. AP attribution does not adjudicate climate numbers.

## 9. Later acceptance list

A later HQ/specialist cycle would still need to decide, separately:

1. Exact public copy for each candidate statement.
2. Whether WMO full-report PDF text is required beyond the official landing page and press release.
3. Lancet 1.1.5 headline 710,000 versus workbook 708,665.
4. Whether the unreproduced Lancet 1.1.1.1 11.3/13.5 arithmetic can be used from the HTML headline alone.
5. Homepage and mobile navigation treatment, after rendered checks.
6. Whether any Heat Story material may later be linked, without changing its historical numbers.
7. Research review of educational candidates and AP review if any inquiry wording is proposed.

This report does not create that next task.

## 10. Gaps, discrepancies, and preserved limits

- IPCC HTML via curl: HTTP 403. Original PDFs retrieved and used for table/SPM wording.
- WMO full-report PDF: not independently read. Landing page and press release were read. Interim January–September scope is explicit on those pages.
- Lancet 1.1.5: headline 710,000 versus workbook 708,665; 71.5% matches. Year 2023 differs from 1.1.1 and 1.1.3 year 2025.
- Lancet 1.1.1: downloadable workbook is 1.1.1.2; 83% / 11.3 of 13.5 remains an HTML headline, not a workbook reproduction.
- Copernicus Pulse and Climate Central CSI interactive maps were not fully rendered here. CSI map page reported a load error.
- NOAA CRW status page is dated 2 June 2026; daily 5 km products are a different, current monitor.
- Homepage Proof-card citations were inventoried as current product copy and not re-appraised.
- No dairy route exists to inventory beyond recording its absence.
- Durable Issue #269 status was not written.

## 11. Checks actually run

- Current `origin/main` confirmed `d17fd0baa64cf6efa49a38a9a9f6a7ed84140355`.
- Route files and `site-nav.tsx` inspected.
- Issue-named sources retrieved or exact access failure recorded.
- Table 7.15 methane rows re-read from the Chapter 7 PDF and matched the official Chapter 7 HTML table retrieved by a separate fetch of the same URL.
- WGII/SYR/WGIII key sentences re-read from original PDFs.
- Lancet 1.1.3 workbook SHA-256 matched the accepted #258 fingerprint; Global 2025 and India 2024/2025 cells re-read.
- Lancet 1.1.5 Global 2023 cells re-read.
- No app install, test, typecheck, or build: Issue states no app build is needed for report-only work.
- No private source or participant information used.

Self-merge: NO.
