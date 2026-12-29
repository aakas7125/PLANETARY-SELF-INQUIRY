# Heat story visual V3 — offline candidate

**Status:** Offline presentation candidate. Not public PSI copy. Not a website feature. Not AP corpus. V2 remains unchanged in [`../visual-v2/`](../visual-v2/).

**Task:** HQ-CURSOR-2026-12-29-002 · Issue #264 · CORRECTION-1

**Story prototype:** [`../heat-outdoor-work-story.md`](../heat-outdoor-work-story.md)

## What this candidate changes

V3 keeps the ordinary scene, conditional work consequence, grouped evidence, and optional PSI question. It shortens repeated qualification, labels Science, AP viewpoint, and PSI reflection on the relevant panels, and places the 247 billion and 66% figures in one evidence group.

The national figure is the historical Lancet Countdown 2025 India data sheet estimate of 247 billion potential work hours lost to heat in India in 2024, across all sectors. 66% of that same total is in agriculture. The card labels it a modelled national estimate, not counted absences. It does not present 244.08 billion or any derived hour total.

The AP panel uses the accepted contextual paraphrase: an official article published under Acharya Prashant’s byline on 17 October 2026 discusses India’s outdoor work and the possible pressure of heat on earnings and families. The edited-article caveat is in the source area.

The PSI question is unchanged:

> What, if anything, does this connection between outdoor working conditions and daily life suggest about the well-being of people you care about?

## Sources

- Lancet Countdown 2025 India data sheet: https://lancetcountdown.org/wp-content/uploads/2025/10/India_Lancet-Countdown_2025_Data-Sheet-2.pdf
- Official AP article, *Climate denialism: Excuses change, dishonesty remains*, 17 October 2026: https://acharyaprashant.org/en/articles/climate-denialism-excuses-change-dishonesty-remains-acharya-prashant-on-the-pioneer-1_b38c61860

The HTML files contain those links. The PNG exports cite the source titles and years. The AP text is a paraphrase, not a verified spoken quotation.

## Files

| File | Role |
|---|---|
| `heat-story-v3-mobile.html` | Editable 390px layout |
| `heat-story-v3-desktop.html` | Editable desktop layout |
| `heat-story-v3-mobile.png` | PNG exported from the mobile HTML |
| `heat-story-v3-desktop.png` | PNG exported from the desktop HTML |
| `MANIFEST.md` | SHA-256 of the four content files |

## Word counts

Method: remove `<style>` and `<title>`, strip tags, decode entities, collapse whitespace, and split on spaces. Body counts also remove the source footer (`aside.sources`, or V2 `source-strip` / `boundary` / `footer`).

| Layout | V2 visible | V3 visible | V2 body | V3 body |
|---|---:|---:|---:|---:|
| Mobile | 310 | 265 | 269 | 223 |
| Desktop | 386 | 267 | 334 | 225 |

V3 adds the accepted AP paraphrase that V2 did not show in the body. Body copy is still shorter than V2.

## Validation

Rendered both HTML files in headless Chrome 157 at the layout widths, then exported the PNGs from those same HTML files.

- Mobile PNG: 390 × 1697
- Desktop PNG: 1180 × 1064
- Horizontal overflow: 0 on both layouts
- Source links present in HTML; no script, image, font, or other network resource loaded
- Exact question, 247 billion, 66%, caption “potential work hours lost to heat in India in 2024, across all sectors”, and conditional work wording present
- CORRECTION-1 restored that caption on both layouts and re-exported both PNGs; other V3 copy is unchanged
- 244.08 and derived hour totals absent
- V2 directory and `heat-outdoor-work-story.md` unchanged against starting main `1b879fc1d5f3444061e437a3215624c441143665`
- SHA-256 values in `MANIFEST.md` match the four content files

Inspected both exported images. The 66% share sits with the 247 billion total. Text was readable, and no clipped or overlapping labels were visible. A DOM scroll-size check reported a 2px line-box excess on a few large numerals and badges; the exported images show those glyphs intact.

## Limits

- Mobile height is close to V2 (V2 mobile PNG was 390 × 1671) because the type is larger. The card is still a vertical read, not a single phone screen.
- Desktop height is greater than the V2 four-column PNG (1440 × 721) because V3 uses stacked rows for larger type.
- No human comprehension test, outreach, or participant record was made.
- No production build was required for these isolated static files.
- Hosted CI status is recorded on the pull request after push.
- This candidate does not adopt a later Lancet revision, change the app, or authorize public use.

## Boundary

Offline HQ review only. No deployment, hosting, analytics, or production integration.
