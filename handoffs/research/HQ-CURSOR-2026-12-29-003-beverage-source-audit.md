# Independent public beverage source audit

- Task ID: HQ-CURSOR-2026-12-29-003
- Issue: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/266
- Cycle: INITIAL-1
- Executor: Cursor
- Starting main: `1f7150e99df4651ff698b01b4d5582378aa0759f`
- Retrieval date: 29 December 2026

This note is a factual extraction of the public records named in Issue #266. It records what those records state. It does not adopt numbers, claims, product direction, rankings, or PSI semantics. Source-reported estimates are not inventory reproductions. No raw PDF or dataset is redistributed here.

## Access record

| Record | Requested location | What was accessed | Result |
| --- | --- | --- | --- |
| ifeu 2020 original German report | https://www.ifeu.de/fileadmin/uploads/Reinhardt-Gaertner-Wagner-2020-Oekologische-Fu%C3%9Fabdruecke-von-Lebensmitteln-und-Gerichten-in-Deutschland-ifeu-2020.pdf | Same URL, HTTP 200, PDF, 22 pages, 1,488,105 bytes, SHA-256 `cb027dd91147c550c708d184bb31c2f56c02f608c4f945acbe16491cbdb4b856` | Primary original retrieved. Title page: *Ökologische Fußabdrücke von Lebensmitteln und Gerichten in Deutschland*, Guido Reinhardt, Sven Gärtner, Tobias Wagner, Heidelberg, 2020. |
| UBA publisher-government copy | https://www.umweltbundesamt.de/sites/default/files/medien/6232/dokumente/ifeu_2020_oekologische-fussabdruecke-von-lebensmitteln.pdf | Same URL, HTTP 404 HTML “Die Seite wurde nicht gefunden” | Fallback copy not retrieved. Original ifeu PDF was accessible, so table transcription used the original. |
| DGE 2024 position statement | https://www.dge.de/fileadmin/dok/wissenschaft/positionen/DGE_position-statement_dairy_milk_alternatives_EU12_2024_M692_M696_en.pdf | Same URL, HTTP 200, PDF, 20 pages, 471,552 bytes, SHA-256 `f54d6ec3e7c24b24307699a416789a342347fe34daa4ae479e7ca7cc503e9693` | English position statement retrieved. PDF metadata creation date 14 October 2025. |
| Geburt et al. 2022 | https://www.mdpi.com/2071-1050/14/14/8424 | HTML HTTP 200; publisher PDF https://mdpi-res.com/d_attachment/sustainability/sustainability-14-08424/article_deploy/sustainability-14-08424-v2.pdf?version=1657506471 HTTP 200, 17 pages, 339,105 bytes, SHA-256 `a10731d59ea4fa308b1d5f8cdade6aa7b6fdbe451be1fe1e637000463f33ae9f` | Open-access article retrieved. |
| EFSA 2023 | https://doi.org/10.2903/j.efsa.2023.7993 | DOI and Wiley HTML/PDF returned HTTP 403 Cloudflare challenge. Exact public original recovered at PMC: https://pmc.ncbi.nlm.nih.gov/articles/PMC10186071/ HTML HTTP 200, SHA-256 `4175fd4163b95d779eb8688942b10c335bc34a15ed0fd6f5fe99db5d9445e71d`; PMC OAI XML SHA-256 `39027159b029c772a0624aea24c28322a126ce1b8666ed269132ccdcd29d0444`. PMCID PMC10186071; PMID 37200854. | Abstract and Summary inspected from the PMC original. Wiley landing page itself was not readable in this session. |

No further source hunt was made beyond recovering the EFSA original and confirming the named ifeu fallback URL.

## Evidence classification

| Record | Publication type | What the numbers or findings are | Inventory reproduction in this audit |
| --- | --- | --- | --- |
| ifeu 2020 | Institute expertise / overview report | Modelled ecological footprints for foods sold in Germany, reference year 2019 | None. Published tables and method text only. |
| DGE 2024 | Expert-consensus DGE position statement, *Ernährungs Umschau* 2024; 71(12): 162–181. Published in the journal’s peer-review section, but PDF p. 1 states that Ernährungs Umschau position statements are not subject to the ordinary peer-review process because experts have already evaluated, discussed and agreed them. | Secondary compilation. Table 2 cites ifeu [144]. Nutrition discussion uses other cited surveys. | None. |
| Geburt et al. 2022 | Open-access LCA article, *Sustainability* 2022, 14, 8424 | Modelled LCA from named databases, with a later nutritional-index transformation | None. Database inventories were not re-run. |
| EFSA AHAW 2023 | EFSA Scientific Opinion, *EFSA Journal* 2023;21(5):e7993 | Literature review plus expert opinion on dairy-cow welfare | Not applicable. No beverage LCA. |

## 1. ifeu 2020 — Reinhardt, Gärtner and Wagner

Inspected locations in the original PDF: title and imprint (PDF pp. 1–2); contents (p. 3); §1 (p. 4); §2 and §3 (pp. 5–7); Table 2 (pp. 11–12); Table 7 (pp. 19–20); §4.3 (pp. 21–22); literature (p. 22).

### 1.1 Table 2 — requested rows

Caption paraphrase: Table 2 reports CO2 footprints of selected milk, egg and milk-substitute products at the German supermarket checkout, in kilograms of CO2 equivalents per kilogram of food, reference year 2019.

Unit: kg CO2-Äq. / kg Lebensmittel. Geography: Germany. System boundary named in the caption: supermarket checkout.

| Nr. | Lebensmittel | CO2-Fußabdruck |
| --- | --- | --- |
| 16 | Milch, ESL, Vollmilch, Verbundkarton | 1,4 |
| 22 | Milch-Ersatz, Haferdrink | 0,3 |
| 24 | Milch-Ersatz, Sojadrink | 0,4 |

PDF table extraction confirmed the same names and figures. Decimal commas are as printed.

### 1.2 Table 7 — requested rows

Caption paraphrase: Table 7 reports phosphate, land and water footprints plus energy demand for selected foods at the German supermarket checkout, each per kilogram of food, reference year 2019.

| Nr. | Lebensmittel | Phosphat-Fußabdruck [g Phosphatgestein-Äq. / kg LM] | Flächen-Fußabdruck [m² · a Naturflächenbelegung / kg LM] | Wasser-Fußabdruck [L Wasser-Äq. / kg LM] | Energiebedarf [kWh Primärenergie-Äq. / kg LM] |
| --- | --- | --- | --- | --- | --- |
| 15 | Milch, ESL, Vollmilch, Verbundkarton | 20 | 0,5 | 2.000 | 2 |
| 16 | Milch-Ersatz, Haferdrink | 8 | 0,2 | 300 | 3 |
| 17 | Milch-Ersatz, Sojadrink | 8 | 0,3 | 3.000 | 1,5 |

Thousands separators are printed as periods. Table 7 row numbers are not the same as Table 2 row numbers.

### 1.3 Method statements inspected in §§3 and 4.3

Geography and average product. §3 states that the foods represent, unless otherwise indicated, an average food sold in Germany, weighted by domestic production versus import share, import mix by country, cultivation methods across months of the year, and transports including sea and air shares. Transport greenhouse gases use the TREMOD model [ifeu 2020].

Functional unit. Individual foods: 1 kg of the food at the supermarket checkout. Dishes: 1 portion. §3 and §4.3 state that a per-kilogram comparison is meaningful only when the foods fulfil an identical nutritional function; protein content is given as an approximate alternative. §4.3 also says post-purchase stages, especially cold storage and preparation, can be required before some comparisons, and that comparisons of complete ready-to-eat dishes are the most reliable.

System boundary, packaging, post-purchase. §3: the supermarket-checkout boundary includes agricultural production and upstream processes such as fertiliser production, food processing, packaging including packaging disposal, and distribution. Figure 1 is described as simplified and omits transports that occur at several points. Kitchen processes, shopping travel, cooling, preparation and dishwashing are included only for the requested dishes, modelled for a 4-person household. For the individual-food tables, post-purchase household stages are outside the stated supermarket-checkout boundary.

Attributional versus consequential. §3: ISO 14040 and 14044 form the methodological frame; an attributive assessment was chosen. §4.3: the overview uses standardised attribution of burdens and mostly today’s average foods; those choices can be used only to a limited extent for forward-looking questions, which would need scenarios and, for example, consequential assessment.

GHG method and land-use change. §3: CO2 footprint follows ISO 14067; all greenhouse gases are included, notably CO2, CH4 and N2O, converted with IPCC 2013 factors. Land-use-change greenhouse gases, especially deforestation for agricultural land, were included with an attributive land-use-change approach, details in [Fehrenbach et al. 2020]. §4.3: Table 1–Table 5 CO2 footprints can differ markedly from literature values, including the Klimatarier calculator [ifeu 2016], mainly because these tables include proportional land-use-change emissions; other reasons named are different system boundaries and Germany-only production versus the annual average including import.

Dairy–meat allocation. The full 22-page original was inspected for an explicit dairy-to-meat or milk-to-beef allocation rule. §§3 and 4.3 do not state such a rule. §4.3 states that a standardised attribution of burdens to foods was used. The only co-product allocation example found is Table 7 footnote 8 on PDF p. 20: olive-oil burdens are assigned almost completely to olive oil because press residues often lack high-value use; rapeseed and sunflower press cake is used as feed and therefore carries part of the burden. That footnote is about oilseeds. The acknowledgements mention milk-cow feeding data from [Paulsen 2020]. No dairy–meat allocation percentages, keys, or formulae appear in the inspected report. This is a recorded absence after inspection. It is not an inference that allocation was omitted from the underlying models.

Resource phosphate. §3: phosphate is a globally exhaustible resource, usually mined outside Germany. The phosphate footprint of foods is mainly phosphate needed as fertiliser for agricultural production, plus phosphates added to processed foods; details in [Reinhardt et al. 2019]. Table 7 values are grams of phosphate-rock equivalent: the mass of phosphate-containing rock consumed per 1 kg of food.

Land, water and energy equivalents. Land: areas are weighted by distance from a natural state [Fehrenbach et al. 2019]; results are square-metre-years of natural-area occupancy after conversion of different land uses into equivalents of fully sealed land occupied for one year. Water: consumed volumes are weighted by water scarcity in the country of use, largely following AWARE [Boulay et al. 2018]; results are litres of water equivalent of average scarcity. Energy: cumulative non-renewable primary energy demand, KEAnicht-erneuerbar [VDI 2012]; results are kWh primary-energy equivalent. §4.3: because land and water are weighted by ecological impact, the results cannot be read as ordinary square metres or litres of water.

Other inspected limits. Phosphate, land, water and energy were calculated for 35 selected foods, not for all 188 foods. Table 2 milk-substitute rows do not state fortification, sugar, or brand. Organic versus conventional differences are discussed in §4.3 footnote 9 for foods generally, with peatland land-use emissions named as a reason organic products often show no CO2 advantage under this method.

## 2. DGE 2024 position statement

Inspected locations: PDF p. 1 citation and abstract; Table 1 note on PDF p. 5; environment chapter and Table 2 on PDF pp. 9–10 (journal pp. 170–171); nutrition/fortification summary on PDF pp. 12–13; reference 144 on PDF p. 19.

Publication type: expert-consensus DGE position statement, published in the peer-review section of *Ernährungs Umschau international* 12/2024. PDF p. 1 states that position statements in that journal are not subject to the ordinary peer-review process because they have already been evaluated, discussed and widely agreed by experts. Authors: Margrit Richter, Anne Carolin Schäfer, Ute Alexy, Johanna Conrad, Bernhard Watzl on behalf of the DGE. Citation printed: Richter M et al., *Ernahrungs Umschau* 2024; 71(12): 162–81.

### 2.1 Table 2 transcription

Caption paraphrase: DGE Table 2 lists environmental impacts of cow’s milk and plant-based milk alternatives per kilogram of food, citing source [144]. Footnote: “a: years; ESL: extended shelf-life; these products have a longer shelf-life than fresh milk; n/a: not available;.”

| Product | GHG [kg CO2 equivalents/kg] | Phosphate footprint [g phosphate rock equivalent/kg] | Area footprint [m2 * a natural area occupancy/kg] | Water footprint [L water equivalent/kg] | Energy requirement [kWh primary energy equivalent/kg] |
| --- | --- | --- | --- | --- | --- |
| Cow’s milk | 1.1–1.7 | n/a | n/a | n/a | n/a |
| ESL whole milk | 1.4 | 20 | 0.5 | 2000 | 2 |
| Soy drink | 0.4 | 8 | 0.3 | 3000 | 1.5 |
| Oat drink | 0.3 | 8 | 0.2 | 300 | 3 |
| Spelt drink | 0.3 | n/a | n/a | n/a | n/a |
| Almond drink | 0.3 | n/a | n/a | n/a | n/a |

DGE narrative immediately above Table 2 states that ifeu compiled ecological footprints of foods and dishes in Germany in 2020; greenhouse-gas emissions for cow’s milk ranged from 1.1 kg CO2 equivalents per kilogram for skimmed milk to 1.7 kg for organic ESL whole milk in composite board packaging; considered PBMA ranged from 0.3 to 0.4 kg. For 35 selected foods, including cow’s milk, soy and oat drinks, phosphate, land and water footprints and energy requirement were also specified, with production-country conditions such as water scarcity taken into account. Among cow’s milk, soy and oat drinks, DGE states that phosphate and land footprints were highest for cow’s milk, the soy drink had the highest water footprint, and the oat drink had the highest energy requirement.

### 2.2 Comparison with the retrieved ifeu original

Shared source: DGE Table 2 and the surrounding paragraph cite [144]. Reference 144 is Reinhardt, Gärtner, Wagner, *Ökologische Fußabdrücke von Lebensmitteln und Gerichten in Deutschland*, and DGE’s URL is the UBA copy that returned HTTP 404 in this session. The ifeu original PDF was used for primary confirmation.

Matching figures, with unit conversion from German decimal commas:

- DGE ESL whole milk 1.4 / 20 / 0.5 / 2000 / 2 matches ifeu Table 2 Nr. 16 and Table 7 Nr. 15 for “Milch, ESL, Vollmilch, Verbundkarton”.
- DGE oat drink 0.3 / 8 / 0.2 / 300 / 3 matches ifeu Table 2 Nr. 22 and Table 7 Nr. 16.
- DGE soy drink 0.4 / 8 / 0.3 / 3000 / 1.5 matches ifeu Table 2 Nr. 24 and Table 7 Nr. 17.
- DGE spelt 0.3 and almond 0.3 match ifeu Table 2 Nr. 21 “Milch-Ersatz, Dinkeldrink” 0,3 and Nr. 23 “Milch-Ersatz, Mandeldrink” 0,3. ifeu Table 7 has no spelt or almond drink rows, which is consistent with DGE n/a for those footprints.
- DGE cow’s milk GHG range 1.1–1.7 matches the lowest and highest milk-drink CO2 values in ifeu Table 2: Nr. 19 “Milch, H-Milch, fettarm, Verbundkarton” 1,1 and Nr. 20 “Milch (Bio), ESL, Vollmilch, Verbundkarton” 1,7.

Wording difference, not resolved by either source as an identity statement: DGE’s narrative calls the 1.1 figure “skimmed milk”. ifeu Table 2 Nr. 19 is printed as “Milch, H-Milch, fettarm, Verbundkarton”. This audit does not treat those labels as proven synonyms.

DGE Table 2 is a secondary table. It does not restate ifeu’s supermarket-checkout boundary, 2019 reference year, attributive method, or land-use-change inclusion. Those method points were verified only in the ifeu original.

### 2.3 Nutrition and fortification boundaries stated by DGE

DGE’s abstract and summary state that PBMA nutrient profiles differ considerably from cow’s milk, particularly without fortification; bioavailability of added nutrients can vary; PBMA heterogeneity limits definitive health conclusions. Table 1 is average energy and nutrient contents per 100 mL from [32], covering cow’s milk and PBMA made from varying raw materials, some with nutrient enrichment. The Table 1 note states: of 136 plant-based milk alternatives, 60 contained added sugar and 77 were fortified with nutrients, all of them with calcium, 68 with vitamin D, 44 with riboflavin, 6 with iodine and 6 with potassium. DGE states that without fortification, nutrients usually supplied via dairy are present at considerably lower levels in PBMA, and that bioavailability of added nutrients depends on raw material, chemical form, and absorption-inhibiting substances. The DGE conclusion states that PBMA are not nutritionally equivalent to milk, especially if not fortified with specific nutrients, and that a specific product’s fortification practice must be considered.

These are DGE nutrition statements. They are not ifeu environmental rows.

## 3. Geburt et al. 2022 — §§2.1–2.3 and 3.9–3.10

Citation: Geburt K, Albrecht EH, Pointke M, Pawelzik E, Gerken M, Traulsen I. A Comparative Analysis of Plant-Based Milk Alternatives Part 2: Environmental Impacts. *Sustainability* 2022, 14, 8424. DOI 10.3390/su14148424. Published 9 July 2022.

### 3.1 Inventory geography, boundary, milk correction, unfortified drinks, sampling versus model database

§2.1: software SimaPro PhD Release 9.9.0.49; Ecoinvent 3.5 (November 2018); ESU World food LCA database (October 2019) for oat drink, conventional and organic soy drink, almond drink, and conventional and organic milk. Only datasets from unfortified PBMAs with similar percentages of plant-based raw material were used (Table 2). Functional unit set at 1 kg of a PBMA or cow milk. System boundary cradle to supermarket. Original datasets expressed as 1 kg/drink were converted to 1 L/drink. Processing and distribution data from Switzerland were used.

Table 2 as printed:

| Beverage | Origin of main ingredient | % of main ingredient |
| --- | --- | --- |
| Oat drink | CH | 12.4% oat |
| Soy drink BR/USA | 50% BR, 45% USA, 5% CH | 12.5% soy |
| Soy drink CH (organic) | CH | 12.5% soy |
| Almond drink | USA | 13.1% almond |
| Cow milk conv. | CH | 3.5% fat |
| Cow milk organic | CH | 3.5% fat |

Milk definition in §2.1: “milk” means cow milk only. The functional unit of 1 kg of milk refers to fat- and protein-corrected milk (FPCM) with 3.5% fat and 3.3% protein. Original milk data reached only the dairy; a typical transport route was added: 150 km non-refrigerated farm to dairy, and 200 km dairy to supermarket. Conventional and organic milk datasets were included. Two UHT datasets were created; refrigerated dairy-to-supermarket transport was converted to non-refrigerated transport. Soy-drink datasets originally included chilled storage and transport; cooling was replaced by non-refrigerated storage and transport to match the other PBMAs.

§2.2: ReCiPe Midpoint 2016 (v1.1), hierarchist perspective, 100-year horizon, global normalisation for 2010. Ten midpoint categories corresponding to damage to ecosystems were applied, plus water scarcity index and ecosystem damage potential. This audit did not re-calculate those inventories.

§2.3: WSI is a consumption-to-availability ratio using blue water only, and considers scarcity in the producing region. It is not identical to ReCiPe 2016 “Water consumption”.

Sampling versus model database: the LCA uses named model databases. Separately, §2.5 states that nutritional composition for the later index used averages of declared package values from seven commercial products per drink purchased from the German food market; for PBMAs only unfortified beverages were chosen; the same nutritional composition was assumed for soy drinks from BR/USA and CH. Table 4 reports per 100 g: energy kcal oat 43.4, soy 41.5, almond 24.1, cow milk conventional 65.1, organic 65.1, UHT conventional 64.4, UHT organic 64.4; protein g oat 0.6, soy 3.4, almond 0.6, and 3.3 for each milk variant.

### 3.2 Effects of functional-unit change, without transplanting indices as supermarket-checkout factors

§3.9: LCA results were also divided by energy (kcal) or protein (g) per 100 g of beverage. The authors state that energy content of the plant drinks is lower than that of the milk variants; soy-drink protein is comparable to milk; oat and almond drinks have lower protein. They state that Nutritional Value-Index values differed quite clearly from the previous per-mass/volume LCA results for global warming, land use, water consumption and EDP. §3.9 reports that, on the protein index, milk beverages performed better than oat and almond drink.

§3.10: databases have limited PBMA datasets, especially organic data. A ranking using global warming, marine eutrophication and EDP is presented by the authors for the per-litre LCA. The same section states that this approach does not take nutrient differences into account, that PBMA composition is not standardised, and that after the energy and protein indices the ranking changed greatly and PBMA impacts approached those of milk, particularly for the protein index. The protein index is limited because it does not include protein quality. Fortified PBMAs would differ because additive impacts would need to be included. The study used unfortified PBMA datasets.

These index results are study-specific transformations. They are not ifeu Table 2 or Table 7 values, and they are not adopted here as PSI factors.

## 4. EFSA 2023 — abstract and summary

Citation from the PMC original: EFSA AHAW Panel. Welfare of dairy cows. *EFSA Journal* 2023;21(5):e7993. DOI 10.2903/j.efsa.2023.7993. PMCID PMC10186071. The abstract states that the opinion addresses a European Commission mandate as part of the Farm to Fork strategy and includes three assessments based on literature reviews and complemented by expert opinion.

### 4.1 Welfare dimensions actually assessed

Assessment 1: most prevalent housing systems for dairy cows in Europe — tie-stalls, cubicle housing, open-bedded systems, and systems with access to an outdoor area — with EU distribution and main strengths, weaknesses and hazards.

Assessment 2: five welfare consequences named in the mandate — locomotory disorders including lameness; mastitis; restriction of movement and resting problems; inability to perform comfort behaviour; metabolic disorders. For each, animal-based measures are suggested, prevalence in different housing systems is analysed, and housing systems are compared.

Assessment 3: farm characteristics that could classify on-farm welfare level. The Summary states that Assessment 3 used expert knowledge elicitation after analysis of farm characteristics such as milk yield and herd size.

This opinion assesses dairy-cow welfare. It does not assess plant-based drinks.

### 4.2 Farm-risk markers versus observed animal-based outcomes

The Summary and Assessment 3 conclusions distinguish:

- Farm characteristics / hazards used as risk markers. After literature review, the opinion states that currently available farm data were insufficient, or associations too weak, to classify welfare risk from commonly collected characteristics such as herd size and milk yield. Five characteristics were then selected by expert elicitation, in expert-attributed order: more than one cow per cubicle at maximum stocking rate; limited total space for housed cows (less than 7 m²/cow); cubicle dimensions inappropriate for cow size; high annual on-farm mortality, more than 8% including emergency slaughter; less than 2 months per year with access to pasture. If one or more are present, the opinion recommends a subsequent cow-welfare assessment.
- Animal-based measures as observed or scored animal outcomes. Examples named in the Summary include gait and foot-lesion scoring for lameness; clinical mastitis incidence and individual somatic cell counts; gait, hygiene and lesion scoring plus lying-down/rising deviations and agonistic interactions; observations of grooming and brush use; clinical incidence of metabolic disorders and beta-hydroxybutyrate or ketone measures for subclinical ketosis; body-condition scoring as a proxy. Assessment 3 conclusions state that farms flagged by the five characteristics can then be assessed with specified animal-based measures, except that high on-farm mortality is itself directly measurable and would be used as the farm assessment method.

The abstract states: from the available scientific literature, it was not possible to derive relevant associations between available farm data and cow welfare; therefore an EKE approach was developed.

### 4.3 Limitations stated in the inspected abstract, summary and uncertainty section

Uncertainty assessment §2.2.2: main sources are external and internal validity. External validity is very limited because of high variability among production systems and management in the EU, so results from one study will not be generalisable to other farms, areas or countries. Internal validity may be limited because some studies are small, cross-sectional, not fully controlled for confounders, and rarely use standardised measures; there is a low degree of certainty that proposed causal relationships are true effects. Certainty ranges were applied to conclusions except purely descriptive ones.

Summary: the impact of each housing system is highly variable and depends on the physical environment and management of a specific farm. For several welfare consequences, including lameness, mastitis and metabolic disorders, the Summary states that no housing system was consistently superior. The EKE risk-based scheme is recommended to be piloted before implementation. Assessment 3 conclusions: no readily available farm data associated with cow welfare were useful as farm-level risk-based indicators (stated certainty 90–100%); the five EKE characteristics are stated at 66–100% certainty.

Wiley DOI pages were inaccessible here; PMC HTML and XML of the same DOI were used. No EFSA PDF file was obtained.

## 5. Missingness and limits of this audit

- UBA fallback PDF: not retrieved (HTTP 404). Primary ifeu original was retrieved.
- EFSA Wiley/DOI pages: HTTP 403. Abstract and Summary were read from PMC.
- ifeu dairy–meat allocation method: not stated in the inspected 22-page report.
- ifeu Table 2 milk-substitute rows: no fortification, sugar, or brand information printed.
- DGE Table 2: n/a cells for cow’s milk phosphate/land/water/energy and for spelt and almond footprints, as printed.
- Geburt: inventories not reproduced; fortified drinks excluded by the study design.
- No participant data, private notes, or non-public project material were used.
- This note does not interpret user behaviour, propose a candidate feature, or change registries, contracts, app, or product copy.

## 6. Validation performed on this extraction

- Re-read ifeu Table 2 Nr. 16, 22, 24 and Table 7 Nr. 15–17 against PDF text and PDF table extraction.
- Re-read DGE Table 2 against PDF text and PDF table extraction.
- Compared DGE Table 2 figures with the corresponding ifeu rows listed above.
- Re-read Geburt §§2.1–2.3 and 3.9–3.10, Table 2 and Table 4 from the publisher PDF, and cross-checked §2.1 wording against the MDPI HTML.
- Re-read EFSA abstract, Summary, uncertainty assessment and Assessment 3 conclusions from PMC XML, and confirmed Summary presence on the PMC HTML.
- Confirmed no PDF or source dataset is added to the repository.
- CORRECTION-1: re-read DGE PDF p. 1 peer-review statement on the same retrieved PDF (SHA-256 `f54d6ec3e7c24b24307699a416789a342347fe34daa4ae479e7ca7cc503e9693`); classified DGE 2024 as an expert-consensus position statement published in the peer-review section but exempt from ordinary journal peer review. Paraphrased long verbatim table captions. Did not re-extract tables or add findings. Numeric rows, labels and units unchanged.

## Actual governance reads for this cycle

Read on starting main `1f7150e99df4651ff698b01b4d5582378aa0759f`: `AGENTS.md`; `START_HERE.md`; `PROJECT_CONSTITUTION.md`; `OWNER_CONTROL.md`; `project-state/UNIVERSAL_ISSUE_CONTROL_PLANE.md`; `project-state/LOCAL_CODEX_TASK_PUBLICATION_PROTOCOL.md` (Local Codex protocol; this task is Cursor); `project-state/SPECIALIST_AGENT_ONBOARDING.md` (Research/AP onboarding procedure; this task is a Cursor extraction, not a Research or AP specialist appointment). Live Issue #266 body and dispatch comment; Issue #264 closed; PR #265 merged.
