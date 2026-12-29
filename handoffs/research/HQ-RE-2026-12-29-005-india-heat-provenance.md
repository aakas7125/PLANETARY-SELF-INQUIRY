# India heat and outdoor work | #258

HQ-RE-2026-12-29-005 · Research & Evidence · 29 December 2026 · Independent HQ review required

**Retain as a dated historical estimate only.** Panel 3 accurately reproduces the 2025 India sheet. The INITIAL-1 extraction attributed to the 2026 workbook reports **244.08 billion** potential hours for India in 2024, about **2.92 billion below** the earlier published rounded 247 billion (roughly 1.2%). The underlying 2026 workbook cells were **not independently re-read during CORRECTION-1**; see the full file fingerprint, extraction script and qualification at the end of this report. Both reported agriculture shares round to 66%. Before a human pilot HQ should explicitly choose whether to preserve the dated example or commission a separately reviewed update of the figure and citation together. Hold any claim that 247 billion is the latest estimate. No pilot clearance follows from this report.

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



## CORRECTION-1 — inspectable workbook identity and reproduction gate (29 December 2026)

**Review dependency:** [HQ independent review on PR #261](https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/pull/261#pullrequestreview-6550560400) could verify the original 2025 India sheet but could not download the 2026 workbook. This addition is a *reproducibility method with an independent file fingerprint*, **not a claim that the workbook was freshly downloaded and validated during CORRECTION-1**.

### Original file, date, hash and independent provenance

- **Lancet Countdown first-party indicator page:** https://2026.data.lancetcountdown.org/data-explorer/1.1.3-change-in-labour-capacity → "Working hours lost XLSX" download.
- **Direct first-party download:** https://2026.data.lancetcountdown.org/downloads/2026/1.1.3/1f88e382720d/lancet-countdown-2026-1.1.3-working-hours-lost.xlsx
- **Alternate canonical data host:** https://data.lancetcountdown.org/downloads/2026/1.1.3/1f88e382720d/lancet-countdown-2026-1.1.3-working-hours-lost.xlsx
- **Filename:** \`lancet-countdown-2026-1.1.3-working-hours-lost.xlsx\`; **release:** Lancet Countdown **2026** report, available from the indicator's download section. Neither the indicator page nor retrieved source establishes a per-file original publication day.
- **Independent downloader:** [Environment Dashboard, 2026 Lancet source provenance](https://environmentdashboard.org/sources/lancet-countdown-2026) and [work-hours indicator provenance](https://environmentdashboard.org/data/heat/lancet-2026/labour-hours-global), state retrieved **2026-12-20**, **1,267,580 bytes**, SHA-256 \`1f88e382720de6c99e6183c55bb600afc985fe9bf31c4ae530de251a11bd53b2\`. This checksum and size are **third-party observations**, not locally recomputed. The host claims to have parsed and checked the four sector sums and all country years in its copy. Its dataset is a derivative, **not an independent new Lancet study**.
- **CORRECTION-1 retrieval attempted:** 2026-12-29; the web PDF/text browser cannot open the XLSX binary and container network/download requests failed. **No original workbook bytes, independently computed local SHA-256, or verified source-row extract were available to this correction session.** Do not label the previously reported numeric cells as independently reverified. A new copy with a different checksum must be treated as a *different edition*, never silently processed.

### Exact sheets, field mapping and units

The source producer's 1.1.3 method defines **modelled potential hours of work lost due to heat exposure**, *not observed timesheets*, losses attributable uniquely to climate change, or payments. It uses gridded ERA5 heat exposure, sector workload and people aged above 15 employed in agriculture, construction, manufacturing and services. The [indicator About section](https://2026.data.lancetcountdown.org/data-explorer/1.1.3-change-in-labour-capacity) gives this scope and the limitations of national sector shares applied uniformly to grids; unpaid work is excluded.

| Worksheet | Source cells | Meaning |
|---|---|---|
| \`Data Guidance\` | Workbook's definitions and units (inspect before interpretation) | \`WHL*\` and total **in thousands of potential work hours**; per-worker fields use **hours per worker** and must not be substituted into total column. |
| \`2026 Report Data_Country\` | \`B\` country ISO3 = \`IND\`; \`F\` calendar year | Country × year, **one row per country-year**, including India 2016–2025. |
| Same | \`R\` = \`WHL200Serv\`; \`S\` = \`WHL300Manuf\`; \`T\` = \`WHL400sunAgr\`; \`U\` = \`WHL400sunConstr\`; \`V\` = \`TotalSunAgCon\` | Each sector in **thousands of potential hours**; \`V=R+S+T+U\`, not construction-only or a per-worker rate. |
| \`2026 Report Data_Global\` | Year \`2025\` (earlier inspection identified row 37); \`F37\` total \`TotalSunAgCon\` | Global potential labour-hours lost in **thousands of hours**. Check exact year-column and header, not just \`F37\` in isolation. |

**Expected India worksheet addresses for the ten years** (calculated from earlier *reported* 2024 row 6676, 2025 row 6870 and the dataset's 194 country-year entries; **not raw-cell confirmations in CORRECTION-1**):

| Year | Expected worksheet row | Critical cells to inspect |
|---|---:|---|
| 2016 | 5124 | \`B5124\`, \`F5124\`, \`R5124:V5124\` |
| 2017 | 5318 | \`B5318\`, \`F5318\`, \`R5318:V5318\` |
| 2018 | 5512 | \`B5512\`, \`F5512\`, \`R5512:V5512\` |
| 2019 | 5706 | \`B5706\`, \`F5706\`, \`R5706:V5706\` |
| 2020 | 5900 | \`B5900\`, \`F5900\`, \`R5900:V5900\` |
| 2021 | 6094 | \`B6094\`, \`F6094\`, \`R6094:V6094\` |
| 2022 | 6288 | \`B6288\`, \`F6288\`, \`R6288:V6288\` |
| 2023 | 6482 | \`B6482\`, \`F6482\`, \`R6482:V6482\` |
| 2024 | 6676 | \`B6676\`, \`F6676\`, \`T6676\`, \`U6676\`, \`V6676\` |
| 2025 | 6870 | \`B6870\`, \`F6870\`, \`T6870\`, \`U6870\`, \`V6870\` |

The reproduction script below **searches by ISO3 and year, not by assumed row numbers**, and prints **every underlying source value for all ten years**, thereby making the above row-address hypothesis inspectable. *Do not fill 2016–2023 from the mean or fabricate their individual values.* The particular V values recorded in INITIAL-1, \`V6676=244081528.02\` and \`V6870=208462160.09\`, are **earlier reported extraction values awaiting original-workbook re-verification**.

### Calculation definitions and previously reported results (not freshly re-run)

Let \`V_y\` be thousands of modelled potential work hours and \`T_y\` the agriculture part, both from the same India row in the same original 2026 edition.

- India **2024 total**: \`244081528.02 thousand hours ÷ 1,000,000 = 244.08152802 billion hours\` → **244.08** billion; the earlier report's 2024 agricultural share was \`100*T_2024/V_2024 ≈ 66.26%\` → **66%**. **T_2024 raw cell remains to be rechecked.**
- India **2016–2025 annual mean**: \`[sum(V_2016 … V_2025) ÷ 10] ÷ 1,000,000 ≈ 193.306\` billion hours/year → **193** billion. The published 2026 India country PDF independently gives approximately **193 billion** annually for this period. Exact underlying yearly terms were **not independently recovered during CORRECTION-1**.
- India **2016–2025 agriculture share**: \`100 * sum(T_y)/sum(V_y) ≈ 67.56%\` → **68%** (weighted by potential hours, **not** arithmetic mean of ten percentages). This is also consistent with the 2026 country's rounded **68%**. Raw year rows must still pass checksum-gated extraction.
- **Global 2025**: earlier reported \`F37 ÷ 1,000,000 ≈ 573.482\` billion → **573 billion**. The first-party indicator independently publishes a global 2025 **573 billion** headline. This is a different population and year than India's 2024 card.

Reported same-year revision: **247** billion in *2025 report's rounded India 2024 estimate* versus **244.08152802** billion from the *2026 workbook's earlier reported revised 2024 row*: \`(247 − 244.08152802)/247 × 100 = 1.1816%\`. This comparison has **mixed precision and different vintages**; it is NOT evidence that a specific labour event changed retrospectively or that exactly 2.91847 billion hours were measured as lost.

### Download, checksum-gated extraction and validation procedure

1. Download XLSX from the first-party indicator, preferring the **alternate \`data.lancetcountdown.org\` host** if the \`2026.data...\` alias fails. Open the source in a spreadsheet reader and inspect \`Data Guidance\` to confirm unit declarations.
2. Save unchanged as \`lancet-countdown-2026-1.1.3-working-hours-lost.xlsx\`. Compare its full SHA-256 and length against the *independent mirror fingerprint*; **do not override a mismatch**.
3. Save the Python block below to \`verify_lancet_india.py\`, then run \`python verify_lancet_india.py lancet-countdown-2026-1.1.3-working-hours-lost.xlsx\`. It uses the Python standard library and does not upload data or modify the workbook.
4. Save the script stdout. It reports the full 10-row IND raw values (\`R:V\`, exact worksheet row, \`B\`, \`F\`), recalculates both India aggregates, and validates the global 2025 source. If an assertion fails, **mark the affected value unresolved**; do not make a substitute figure from the expected averages. HQ can attach the minimal **10 IND lines and one global line** with source attribution if publisher licensing permits, or retain local stdout for independent inspection.

\`\`\`python
#!/usr/bin/env python3
"""Verify Lancet 2026 indicator 1.1.3 workbook and print IND 2016–25 and global 2025 cells.
Only Python standard library is needed; does not modify workbook.
Usage: python verify_lancet_india.py ORIGINAL.xlsx
"""
import sys, hashlib, zipfile, posixpath, re
from pathlib import Path
from decimal import Decimal as D
from xml.etree import ElementTree as ET

EXPECTED_SHA256 = "1f88e382720de6c99e6183c55bb600afc985fe9bf31c4ae530de251a11bd53b2"
EXPECTED_BYTES = 1267580
X = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
R = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
P = "http://schemas.openxmlformats.org/package/2006/relationships"
def tag(uri, name): return "{"+uri+"}"+name

def contents(z, name):
    return ET.fromstring(z.read(name))

def sheet_files(z):
    wb=contents(z,"xl/workbook.xml")
    rels=contents(z,"xl/_rels/workbook.xml.rels")
    ids={node.attrib["Id"]:node.attrib["Target"] for node in rels.findall(tag(P,"Relationship"))}
    for node in wb.findall(".//"+tag(X,"sheet")):
        name=node.attrib["name"]; target=ids[node.attrib[tag(R,"id")]]
        loc=target.lstrip("/") if target.startswith("/") else posixpath.normpath(posixpath.join("xl",target))
        yield name,loc

def strings(z):
    if "xl/sharedStrings.xml" not in z.namelist():return []
    root=contents(z,"xl/sharedStrings.xml")
    return ["".join((t.text or "") for t in node.iter(tag(X,"t"))) for node in root.findall(tag(X,"si"))]

def rows(z,path,ss):
    root=contents(z,path)
    for row in root.findall(".//"+tag(X,"sheetData")+"/"+tag(X,"row")):
        cells={}
        for c in row.findall(tag(X,"c")):
            key=re.match(r"([A-Z]+)",c.attrib["r"]).group(1)
            typ=c.attrib.get("t"); v=c.find(tag(X,"v"))
            raw=v.text if v is not None else None
            if typ=="s" and raw is not None: raw=ss[int(raw)]
            if typ=="inlineStr":raw="".join((t.text or "") for t in c.iter(tag(X,"t")))
            cells[key]=raw
        yield int(row.attrib["r"]),cells

def numeric(v): return D(str(v))
def billion(v):return numeric(v)/D(1000000)
def pct(a,b):return numeric(a)/numeric(b)*100

if len(sys.argv)!=2: raise SystemExit("Usage: python verify_lancet_india.py path/to/original.xlsx")
p=Path(sys.argv[1])
raw=p.read_bytes()
sha=hashlib.sha256(raw).hexdigest()
print("FILE",p.name,"BYTES",len(raw),"SHA256",sha)
if len(raw)!=EXPECTED_BYTES or sha!=EXPECTED_SHA256:
    raise SystemExit("STOP: not the externally identified 2026 original workbook edition")
with zipfile.ZipFile(p) as z:
    mapping=dict(sheet_files(z)); ss=strings(z)
    print("SHEETS",list(mapping))
    c=list(rows(z,mapping["2026 Report Data_Country"],ss))
    g=list(rows(z,mapping["2026 Report Data_Global"],ss))
    data={}
    for number,cell in c:
        if cell.get("B")=="IND" and cell.get("F") in {str(x) for x in range(2016,2026)}:
            year=int(cell["F"])
            if year in data: raise AssertionError("duplicate India year "+str(year))
            data[year]=(number,cell)
    if sorted(data)!=list(range(2016,2026)):raise AssertionError("IND 2016–25 not exactly ten years")
    total=ag=D(0)
    print("year,ExcelRow,B_ISO3,F_year,R_service_thousands,S_manufacture_thousands,T_ag_thousands,U_construction_thousands,V_total_thousands,total_billion,ag_share_pct")
    for year in sorted(data):
        nr,d=data[year]
        vals=[numeric(d[x]) for x in "RSTUV"]
        assert abs(sum(vals[:4])-vals[4])<=D("0.1"), ("sector/total mismatch",year)
        print(year,nr,d["B"],d["F"],*[str(v) for v in vals],str(billion(vals[4])),str(pct(vals[2],vals[4])))
        total+=vals[4];ag+=vals[2]
    print("IND 2024 V billions",billion(data[2024][1]["V"]))
    print("IND 2024 agriculture %",pct(data[2024][1]["T"],data[2024][1]["V"]))
    print("IND 2016–2025 mean billion hours/year",billion(total/D(10)))
    print("IND 2016–2025 agriculture share (sum T / sum V) %",pct(ag,total))
    assert abs(billion(data[2024][1]["V"])-D("244.08152802"))<D("0.00001")
    assert abs(billion(total/D(10))-D("193.306"))<D("0.01")
    assert abs(pct(ag,total)-D("67.56"))<D("0.05")
    found=[(nr,d) for nr,d in g if any(d.get(x)=="2025" for x in "ABCDE")]
    if len(found)!=1: raise AssertionError("Global 2025 year lookup ambiguous: "+str([nr for nr,_ in found]))
    nr,d=found[0]
    print("GLOBAL 2025 row",nr,"A:F",[(k,d.get(k)) for k in "ABCDEF"])
    print("GLOBAL 2025 F billion hours",billion(d["F"]))
    assert abs(billion(d["F"])-D("573.482"))<D("0.01")
print("PASS: file identity, 10 India rows, sector totals, India aggregates and global 2025.")
\`\`\`

**Licensing:** the independent mirror identifies the indicator data as **CC BY-NC-SA 4.0**, with Copernicus/ERA5 acknowledgement. The original workbook was not reproduced in this PR. Only instructions and small previously disclosed derived numbers appear here. Anyone publishing a source extract should preserve original attribution, licence, non-commercial/share-alike requirements and any indicator data-use policy restrictions.

**Final scientific access disposition:** The *historical* 247-billion/66% India 2024 panel remains independently checked against the dated 2025 India sheet. The original report's **2026 workbook-specific cell claims** (especially 244.08152802 and its exact agriculture numerator, ten-year raw series, and 573.482 at F37) are **qualified as not independently re-read in this correction session**, pending the checksum-gated run. The rounded 193 billion/68% 2016–25 and 573 billion global-2025 values have independent first-party narrative support, but the **specific workbook formulas/rows remain unverified locally**. No prototype edit or revised-value adoption is authorized.
