# India heat and outdoor work | #258

HQ-RE-2026-12-29-005 · Research & Evidence · 29 December 2026 · Independent HQ review required

**Retain as a dated historical estimate only.** Panel 3 accurately reproduces the 2025 India sheet. The 2026 release estimates the same Indian year at **244.08 billion** potential hours lost to heat, about **2.92 billion lower** than the previously published rounded 247 billion (roughly 1.2%). Both agriculture shares round to 66%. Before a human pilot HQ should explicitly choose whether to preserve the dated example or commission a separately reviewed update of the figure and citation together. Hold any claim that 247 billion is the latest estimate. No pilot clearance follows from this report.

## Evidence and checks

- [2025 India sheet](https://lancetcountdown.org/wp-content/uploads/2025/10/India_Lancet-Countdown_2025_Data-Sheet-2.pdf), p. 1, indicator 1.1.3. India in calendar 2024 lost an estimated 247 billion potential labour hours, of which agriculture accounted for 66% and construction 20%. The sheet compares that single year with the 1990–99 average (+124%). Multiplying rounded inputs gives approximately 163 billion agricultural hours. This cannot recover an exact sector total.
- [2026 India sheet](https://lancetcountdown.org/wp-content/uploads/2026/11/INDIA-Data-sheet-2026.pdf), p. 1, 1.1.3. India averaged 193 billion potential hours lost **per year over 2016–25**, about 68% in agriculture. The reported 75% increase over the 1990s concerns aggregate hours. Workforce growth matters, with a much smaller 8.5% increase per worker. The 54% agricultural share in 4.1.3 concerns potential earnings in 2025. Neither share belongs on the 2024 hours card.
- [2026 indicator 1.1.3](https://2026.data.lancetcountdown.org/data-explorer/1.1.3-change-in-labour-capacity), headline and methodology part 2. **Global 2025** totals 573 billion potential hours, up 35% against the 2006–15 annual mean. This has a different geography, year and baseline from the historical card.

### Reproduce the revision check

Use Lancet Countdown 2026 [Working hours lost XLSX](https://2026.data.lancetcountdown.org/downloads/2026/1.1.3/1f88e382720d/lancet-countdown-2026-1.1.3-working-hours-lost.xlsx) linked from the indicator. Data Guidance gives thousands of hours. Match field names because its letter key is offset from the actual country worksheet. In **2026 Report Data_Country**, filter B = IND and F = year. V (TotalsunAgCon) sums R through U. Divide V by 1,000,000 for billions of hours. Calculate sector shares as T/V and U/V.

| India year | Row | V in thousands | Billion hours | Agriculture | Construction |
|---|---:|---:|---:|---:|---:|
| 2024 | 6676 | 244081528.02 | 244.082 | 66.26% | 19.62% |
| 2025 | 6870 | 208462160.09 | 208.462 | 66.36% | 20.55% |

For the ten IND rows from 2016 through 2025, mean(V)/1,000,000 = 193.306 and sum(T)/sum(V) = 67.56%, reproducing both rounded sheet values. In **2026 Report Data_Global**, year 2025, F37/1,000,000 = 573.482. The 193 and 247 figures cannot establish a trend. Use the same release for annual comparisons. The same-year difference across releases exceeds whole-billion rounding. Its cause remains unresolved. The original sheet establishes what was published, while the earlier model inputs and unrounded series were not independently reproduced.

## Interpretation and boundaries

Part 1 counts exposed outdoor workers. Part 2 models potential capacity loss using wet bulb globe temperature (temperature, humidity and sunlight), workload and national employment composition for workers over 15. The workbook assumes agriculture and construction in sun at 400 W, manufacturing and services in shade at 300 and 200 W respectively. ERA5 weather, population estimates and modelled employment introduce uncertainty. Applying national sector shares across grid cells conceals local variation. Unpaid work falls outside coverage. The cited summaries give no numerical uncertainty interval for these national totals. Extra decimals support replication only.

These estimates cannot establish observed missed shifts, wages, losses on a particular farm or effects on a family. Keep the hypothetical example and personal reflection separate from empirical findings. No AP interpretation was assessed.

## Scope and record

Pinned main `2fd4882cbed034c28d9ba9fa360d30043b10f542`. Read AGENTS.md, START_HERE.md, project-state/SPECIALIST_AGENT_ONBOARDING.md, project-state/UNIVERSAL_ISSUE_CONTROL_PLANE.md, PROJECT_CONSTITUTION.md, OWNER_CONTROL.md. See [pre-analysis record](https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/258#issuecomment-8197644585). Checked #238/#239 offline scope, #241 priority 5 intake and #254 dependency. Compared the evidence passage in `design-prototypes/HQ-LC-2026-10-26-003/heat-outdoor-work-story.md` with Panel 3 in both sibling visual-v2/heat-story-v2-desktop.html and visual-v2/heat-story-v2-mobile.html. This appraisal changes no prototype, app, metric, registry, frozen source, contract or AP material. No recruitment, pilot or release.
