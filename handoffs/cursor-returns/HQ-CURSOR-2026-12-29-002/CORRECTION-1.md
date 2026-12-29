# Cursor return — HQ-CURSOR-2026-12-29-002 / CORRECTION-1

Task ID: HQ-CURSOR-2026-12-29-002
Issue: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/264
PR: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/pull/265
Cycle: CORRECTION-1
Starting main SHA: 1b879fc1d5f3444061e437a3215624c441143665
Prior reviewed head: 27e7ba07cdf02c67326f8080ac446ba578d0d709
VALIDATED_IMPLEMENTATION_HEAD: 823ac7203fa1734809630fe8af08bbe71f7766e5
EVIDENCE_RETURN_HEAD: the commit that adds this return artifact and the matching lease update. Its parent is the validated implementation head.
Branch: cursor/hq-cursor-2026-12-29-002-heat-visual

## Scope implemented

Bounded CORRECTION-1 only. Both V3 figure captions now read exactly:

`potential work hours lost to heat in India in 2024, across all sectors`

Both PNG exports were regenerated from the corresponding HTML. Manifest hashes and README validation counts were updated. Other V3 copy, V2, the story prototype, and the INITIAL-1 lease and return were left unchanged.

Changed implementation files:
- design-prototypes/HQ-LC-2026-10-26-003/visual-v3/heat-story-v3-mobile.html
- design-prototypes/HQ-LC-2026-10-26-003/visual-v3/heat-story-v3-desktop.html
- design-prototypes/HQ-LC-2026-10-26-003/visual-v3/heat-story-v3-mobile.png
- design-prototypes/HQ-LC-2026-10-26-003/visual-v3/heat-story-v3-desktop.png
- design-prototypes/HQ-LC-2026-10-26-003/visual-v3/README.md
- design-prototypes/HQ-LC-2026-10-26-003/visual-v3/MANIFEST.md

Lease claim commit, before implementation: 2c3dec9dd69494e781e7131fdc89e703ae6c0748

## Validation

Toolchain: headless Chrome 157.0.8103.50. No locked npm install. Issue states no production build is needed for isolated static assets.

- Rendered both HTML files at 390px and 1180px and exported PNGs from those HTML files.
- Committed PNG dimensions: mobile 390×1697; desktop 1180×1064.
- Re-render of the committed HTML matched the committed PNG bytes.
- Horizontal overflow 0. No script, image, font, or other network resource loaded.
- Exact caption present on both layouts. Exact PSI question present. 247 billion and 66% remain grouped. Modelled-estimate / not-counted-absences label present. Conditional work qualification present. Both source URLs present in HTML. 244.08 absent.
- Manifest SHA-256 matched the four content files.
- `git diff --exit-code origin/main -- design-prototypes/HQ-LC-2026-10-26-003/visual-v2 design-prototypes/HQ-LC-2026-10-26-003/heat-outdoor-work-story.md` → 0
- HTML diffs against the reviewed INITIAL-1 head are caption-only.
- Word counts, same method as INITIAL-1: V2 mobile 310 / desktop 386; V3 mobile 265 / desktop 267. Body counts excluding source footers: V2 mobile 269 / desktop 334; V3 mobile 223 / desktop 225.
- Inspected both exported images. Caption text is fully visible. Mobile caption wraps onto a second line. Desktop caption remains one line. No clipped or overlapping labels were visible.
- npm test: not run; not required
- npm run typecheck: not run; not required
- npm run build: not run; not required
- Lockfile: unchanged; no install
- Hosted checks: recorded after push. Routine workflow is path-filtered to `app/**` and `.github/workflows/app-routine.yml`.

Rendered evidence: the V3 PNG files listed above.

## Preserved gaps

- No human comprehension test.
- Mobile card remains a vertical read.
- Later Lancet revision 244.08 was not adopted.
- Durable Issue status was not written. No native Issue-write action is available.
- Existing PR body may remain the INITIAL-1 text if the runtime cannot update it.

## Discrepancies

None against the authorized CORRECTION-1 scope.

Self-merge: NO
Executor result: VERIFIED_FOR_HQ_REVIEW
