# ENER038 and smartphone charging

Research & Evidence · [#250](https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/250) · HQ-RE-2026-12-29-003 · Sources checked 29 December 2026

**Candidate for dated EU generation context only. Hold use as a handset charging factor.** The current EEA narrative and downloadable chart both reach 2025, an early estimate. The annual change checks out. The decade comparison in the introduction does not reproduce for 2015–2025. An older edition fits that comparison, but we cannot establish the editing history.

## Evidence and dates

- [EEA ENER038](https://www.eea.europa.eu/en/analysis/indicators/greenhouse-gas-emission-intensity-of-1) — opening paragraph, Figure 1 discussion, Definition, Methodology, Uncertainties and Metadata. The [EEA catalogue](https://www.eea.europa.eu/en/advanced-search?q=Greenhouse+gas+intensity) lists the indicator on 9 November 2026. Dissemination is annual.
- [Figure 1, EU level](https://www.eea.europa.eu/en/analysis/indicators/greenhouse-gas-emission-intensity-of-1/greenhouse-gas-emission-intensity-1/) — page published 14 October 2026 and modified 9 November 2026. Used Download → CSV. The file names the EEA and links its [national inventory source](https://sdi.eea.europa.eu/catalogue/srv/eng/catalog.search#/metadata/3b7fe76c-524a-439a-bfd2-a6e4046302a2) and [Eurostat complete energy balances](https://ec.europa.eu/eurostat/databrowser/view/nrg_bal_c/default/table?lang=en). These are input pointers. The audit checks the output series without rebuilding those inputs. The page dates do not timestamp individual rows.
- [Figure 2, country level](https://www.eea.europa.eu/en/analysis/indicators/greenhouse-gas-emission-intensity-of-1/greenhouse-gas-emission-intensity-of-electricity-generation) — Additional information and indexed chart data, country labels paired with the 2025 series. Country comparison years are 1990, 2000, 2010 and 2025. Separate country download and exact country file release date unverified.
- [Official 2026 EU inventory](https://www.eea.europa.eu/en/analysis/publications/annual-european-union-greenhouse-gas-inventory-2026), EEA Report 04/2026, 17 April 2026, covers 1990–2024. The current chart treats 2024 as historical and explicitly identifies 2025 as an early estimate. No row-level finality flags or precise inventory input revision appear in the export. Historical figures can be revised. No uncertainty interval is supplied.

## Series audit

Scope is EU-27 in its 2020 composition. The unit is grams CO₂ equivalent per gross kWh generated. Each comparison uses the unrounded-as-exported annual series, with percentage change calculated as `100 × (end / start − 1)`.

| EU years | Start | End | Calculated change | Narrative check |
|---|---:|---:|---:|---|
| 2024–2025 | 183.4369 | 178.4743 | −2.7053% | 3% decline agrees |
| 1990–2025 | 500.5607 | 178.4743 | −64.3451% | 64% decline agrees |
| 2015–2025 | 311.0612 | 178.4743 | −42.6241% | Rounds to 43%. Hold the reported 41% for this comparison. |
| 2014–2024 | 310.512 | 183.4369 | −40.9244% | Consistent with the earlier 41% comparison |
| 2023–2024 | 205.6543 | 183.4369 | −10.8033% | Consistent with the earlier 11% comparison |

The annual difference is −4.9626 g CO₂e/kWh. The 2025 figure comes directly from the CSV. Reversing the rounded 3% headline would manufacture precision.

**Vintage reconciliation.** [#240](https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/240) recorded a 2024 endpoint on 14 November and the extended series on 28 November. An earlier indexed rendering of the same EEA indicator ended at 183.44 for 2024 and described declines of 11% and 41%. All 35 numerical values in that rendering agree with 1990–2024 of the download at two decimals. The current indexed EU chart matches all 36 downloaded figures. This supports a difference in coverage and presentation precision across snapshots. It does not show two incompatible 2024 observations. The old rendering has no verified immutable release ID. A stale comparison is plausible, but cache timing and the reason for the discrepancy remain unknown. Hold the decade headline pending clarification.

The country view has 28 paired entries including the aggregate. EU-27 is entry 16 at **178**, consistent with rounding the EU series. Germany is entry 23 at **291**. Both are 2025 early estimates at whole-gram display precision. They describe separate geographies. The EU ratio is not an unweighted mean of national intensities.

### Reproduction

Export SHA-256 `196197760d45a09ded450e0882f99c72797f034213c9bdfcdc15843812ad6f43`. A later download may change. Locate the Year header after the metadata. The repeated years in the coverage preamble are not duplicate observations. The last column contains 36 consecutive values. The high and low columns contain policy benchmarks in 2020 and 2030. The historical column is empty for 2026–2050. Preserve blanks.

```python
import csv
from decimal import Decimal as D

with open("eea.csv", encoding="utf-8-sig", newline="") as f:
    rows = csv.reader(f)
    header = next(r for r in rows if r and r[0] == "Year")
    assert header[3].startswith("Greenhouse gas (GHG) emission intensity")
    data = [r for r in rows if r]
assert [int(r[0]) for r in data] == list(range(1990, 2051))
v = {int(r[0]): D(r[3]) for r in data if r[3]}
assert list(v) == list(range(1990, 2026))
for a, b in [(2024, 2025), (1990, 2025), (2015, 2025), (2014, 2024), (2023, 2024)]:
    print(a, b, v[a], v[b], round(100 * (v[b]/v[a] - 1), 4))
```

## What the numerator and denominator measure

The brief Definition uses CO₂ shorthand. The detailed methodology, chart label and metadata specify **GHG in CO₂e**. The numerator starts with public power and heat fuel combustion (inventory category 1A1a). EEA allocates the electricity share using energy inputs after estimating heat requirements, with a 0.9 fallback when calculated heat efficiency is zero. It estimates autoproducer emissions using the ratio of electricity-related inputs to those of main producers. Gross output includes both producer groups, electricity-only and combined heat and power generation, including nuclear and renewables.

[IPCC 2006 Guidelines, volume 2, chapter 2, §2.3.2](https://archive.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf) address CO₂, CH₄ and N₂O for stationary combustion. ENER038 provides an aggregate. The exact gas contributions, gas-by-gas inclusion in the early estimate and equivalence weights cannot be independently recovered from this export. Avoid claims of CO₂-only measurement or a verified match to a particular product GWP100 method.

**Method caveats.** EEA assigns zero under its inventory convention to nuclear and renewable generation, including biodegradable waste and biofuels. Upstream methane leakage and construction are excluded. This does not establish zero lifecycle emissions. The displayed step (c) uses b/a where a describes heat input, although the prose and fuller equation use total input for the allocation. The autoproducer heat definition also prints GHP_MAPCHP where the preceding description lists GHP_APCHP. Confirm implementation with EEA before attempting a bottom-up reconstruction.

## PSI disposition

[Empirical contract](https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/blob/1dd06b831a1c0220c26803371e7bbc351244efb0/contracts/EMPIRICAL_SMARTPHONE_V0.md) and [frozen package §B1 and S1](https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/blob/1dd06b831a1c0220c26803371e7bbc351244efb0/provenance/source-packages/R%26E-V0-SMARTPHONE-0.3.0.md) preserve `E_charge × H × CI_grid` for equivalent service over H years. The moderate-confidence product-class fallback remains **4 kWh/year**, with **2–8 kWh/year** sensitivity. Network and data-centre impacts remain separate. The source and claim registries contain no ENER038 factor approval.

- **Context candidate.** Retain geography, year, release, estimate status, gross-generation basis and units together when discussing the sector.
- **Hold direct use.** Dividing grams by 1,000 changes the unit to kg CO₂e/kWh only. The series does not account for the consumption mix after trade, net output and network losses per delivered kWh, supplier contracts, charging time, marginal generation or future years. It cannot establish the lifecycle intensity of electricity at a particular outlet.
- **Approval gap.** A future proposal would need a geographically and temporally applicable delivered mix, explicit loss and trade treatment, compatible lifecycle and gas accounting, and a consistent definition of charging energy to avoid double counting losses. No country default, carry-forward or personal avoided-emissions claim follows. Without a relevant approved factor, charging carbon remains **unknown or omitted**, never zero.

[Pre-execution inventory](https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/250#issuecomment-8197048986) records the pinned reads. This is a research appraisal only. No scientific admission or implementation change.
