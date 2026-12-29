# Irish phone retention and collection — denominator audit

Research & Evidence · HQ-RE-2026-12-29-004 · [#254](https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/254) · 29 December 2026

**Hold both percentages for PSI use.** Mohan reports 63.3% for keeping a phone at home and 11.9% for an electronic waste route. Both values are traceable. The published phone responses leave 7.8 percentage points unexplained, the survey includes household reuse within retention, and the published samples differ. The evidence supports distinguishing retention, reuse and collection as separate questions.

## Source and population

[Gretta Mohan, Sustainable Production and Consumption 69 (November 2026), 259–271](https://www.sciencedirect.com/science/article/pii/S2352550926001363), DOI [10.1016/j.spc.2026.09.016](https://doi.org/10.1016/j.spc.2026.09.016). The [ESRI journal record](https://www.esri.ie/publications/the-information-communication-technology-lifecycle-gap-an-integrated-analysis-of) and publisher abstract give broad context. The exact results come from §4.1 and weighted **Figure 1(ii)**. [ESRI Research Bulletin 2026/17](https://www.esri.ie/system/files/publications/RB202617.pdf), pp. 1–2 and the [13 November summary](https://www.esri.ie/publications/ict-device-lifecycle-practices-in-irish-households-procurement-to-disposal) repeat them. Bulletin Table 1 covers classes. It provides no independent phone counts.

- Article §3.1 and Table 1 identify **1,510 individuals** in the Irish 2022 analytical sample. They use CSO survey weights. For example, 16–29-year-olds move from 3.4% unweighted to 30.6% weighted. The figure caption gives overall N. Household language in the bulletin cannot turn that into 1,510 separate household observations. The figure includes mobile phones as well as smartphones.
- [CSO Background Notes](https://www.cso.ie/en/releasesandpublications/ep/p-sust/sustainabilityofpersonalictdevices2022/backgroundnotes/), survey period, sample and Derivation of Results, specify January–June 2022, individual weights calibrated by age, sex, region and nationality, and a 16+ target. The detailed ICT sample is **1,282**, distinct from 18,591 headline responses. The article describes web/telephone follow-up of LFS wave 5 in Q1 and waves 4–5 in Q2. The notes also describe wave 5 only for detailed questions. The difference of 228 between analytical and detailed samples remains unexplained. Neither number establishes a phone-specific valid-response count or sum of weights.
- [Questionnaire pp. 24–25, Section 7, F1a](https://www.cso.ie/en/media/csoie/releasespublications/documents/ep/isshdigitalconsumerbehaviour/2022/Household_ICT_paper_form_2022.pdf#page=24) asks “What did you do with any of the following devices when you replaced or were no longer using them?” It specifies the respondent’s most recent personal device in each category. Routing via A1_V2/A3_V2 (p. 5) selects recent internet users. The three-month window concerns internet use. It does not date the phone replacement.

## What the choices mean

[CSO release, 19 December 2022, Table 2.1, State and notes 1–4](https://www.cso.ie/en/releasesandpublications/ep/p-sust/sustainabilityofpersonalictdevices2022/disposingofdevices/) covers people aged 16+ who used the internet in the prior three months. Its six responses in questionnaire order are below.

| Route | CSO % | Interpretation |
|---|---:|---|
| Kept at home | 62 | Includes another household member using the phone and unused storage. |
| Sold or given away | 16 | Outside the household, including a discounted trade-in. The next user is unknown. |
| Electronic collection or recycling | 13 | Includes retailer hand-in for disposal. Processing and recovery remain unverified. |
| Disposal outside electronic collection | 1 | No destination or treatment verified. |
| Never bought or still in use | 8 | F1a’s printed option refers to continued use. The release broadens the label. |
| Other | 1 | Separate on the form. |

Article §§3.2.2 and 3.3.1 describe five mutually exclusive disposal categories per device type encoded as indicators. Procurement attributes can coexist. One respondent can also answer across several device types. Neither feature licenses overlapping route counts for the same phone. The figure combines other with disposal outside collection and combines continued use with never bought. The methods describe general waste and continued use more narrowly. Exact recoding and missing-response treatment remain unverified. A retailer may handle either a trade-in or a recycling hand-in. The stated purpose matters.

## Reproducible checks

Read the bar labels in [Figure 1(ii), publisher image](https://ars.els-cdn.com/content/image/1-s2.0-S2352550926001363-gr1_lrg.jpg) from left to right. Sum percentages within each device series.

| Series | Kept | Sold/given | Collection | In use/never bought | Other/non-collection | Sum |
|---|---:|---:|---:|---:|---:|---:|
| Mobile/smartphone | 63.3 | 14.4 | 11.9 | 0.9 | 1.7 | 92.2 |
| Laptop/tablet | 48.4 | 10.8 | 14.6 | 21.1 | 5 | 99.9 |
| Desktop | 18.6 | 7.6 | 17.8 | 54.2 | 1.8 | 100.0 |

The mobile bars sum to 922 tenths. Five values rounded to tenths can shift a sum by at most 0.25 points, far short of 7.8. The CSO row totals 101 at whole-percent precision, compatible with ordinary rounding across six cells. The mobile gap cannot establish which cell or denominator is responsible. Do not repair 0.9 by subtraction, renormalise the bars, or multiply either percentage by 1,510 to infer raw counts. Request the weighted F1a frequency table, eligible and valid bases, exclusions, code mapping and confirmation of the plotted labels before numerical use.

## PSI disposition

- **Qualified source description only.** §4.1 confirms both published values. Hold an idle-storage or verified recycling claim. An answer records a reported route without observation of later use, destruction or material recovery.
- **Keep the reference populations separate.** [Eurostat isoc_eco_dd, 2024](https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20250725-2) and the [#170 comparison](https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/blob/3cc7c1400c5a9d39a9a71766ffe4d1021d541b8b/handoffs/research/HQ-RE-2026-10-16-001-old-phone-fate-and-context.md) use EU individuals aged 16–74, including 51% retention and 11% recycling. Different years, geography, eligible populations and unresolved coding prevent a direct Irish gap or trend inference.
- **Preserve S7.** The frozen package §§D–E and source registry describe 22.3% of 62 billion kg of worldwide 2022 e-waste documented as formally collected and recycled. This is a mass share across equipment types. It provides no household or individual probability.
- **No adoption.** Keep unknown fate unresolved. No automatic drawer storage, immediate waste, displacement credit, individual prediction or motive attribution. No changes to contracts, registries, frozen sources, AP or app.

[Read inventory and approvals](https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/254#issuecomment-8197323951). Direct journal PDF access failed. Indexed publisher full text and both figure image sizes were accessible. After intake I verified the artwork and the prior #170 report at blob `2a4d05654062c308f0360ca33a30f9cbc809a293`. No restricted respondent records or analysis code were used.
