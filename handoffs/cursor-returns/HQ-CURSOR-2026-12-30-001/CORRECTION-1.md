# Cursor return — HQ-CURSOR-2026-12-30-001 / CORRECTION-1

Task ID: HQ-CURSOR-2026-12-30-001
Issue: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/268
PR: https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/pull/270
Cycle: CORRECTION-1
Branch: cursor/hq-cursor-2026-12-30-001-smartphone-visual
Starting main SHA: 555d7ccbbba464ccf3aa8dfb2ab26e8e907ce04d
Prior reviewed head: 313877270c170a93e7aaad478c9200caf9c00db4
VALIDATED_IMPLEMENTATION_HEAD: 647ea189fd5baf47b3164c94b8aee486ad45c152
EVIDENCE_RETURN_HEAD: the commit that adds this return. Its parent is the validated implementation head. This commit changes only the lease, this return artifact, and the visual evidence files named below.
Self-merge: NO
Executor result: VERIFIED_FOR_HQ_REVIEW

Durable Issue status was not written. No native Issue-write action is available.

Runtime model identity: `originalModelName` `grok-4.7`. The selected model was not changed.

## Scope implemented

Bounded CORRECTION-1 only:

1. At 320px, each stage header is a compact illustration/text row instead of a vertically stacked full-width illustration. Text size is unchanged. Collapsed records and disclosures remain visible.
2. Stages 1–4 sit in one shared production group under the existing “Generic new production” heading. Stages 6–8 sit under the short neutral label “Possible later pathways”. Dashed borders remain as a secondary cue.

Changed implementation files:

- `app/src/components/smartphone-lifecycle.tsx`
- `app/scripts/smartphone-lifecycle-visual.test.mjs`

Unchanged: illustrations, `lifecycle-presentation.mjs`, accepted labels/records/disclosures, comparison/impact routes, evaluation logic, AP wording, model factors, contracts, and source registries. INITIAL-1 lease, return, and screenshots remain. No new dependencies or external image requests.

## Collapsed guide height

Measured on the built `/smartphone` comparison route after walking the existing inquiry. Before values are the INITIAL-1 recorded main baseline.

| Viewport | Before | INITIAL-1 | CORRECTION-1 | vs before | vs INITIAL-1 |
| --- | --- | --- | --- | --- | --- |
| 320 | 2781 px | 3443 px | 3066 px | +285 px / +10.2% | −377 px |
| 390 | 2387 px | 2598 px | 2653 px | +266 px / +11.1% | +55 px |
| 1280 | 1692 px | 2007 px | 2062 px | +370 px / +21.9% | +55 px |

The 320px reduction comes from the compact header row. 390 and 1280 keep the accepted INITIAL-1 card layout; the extra 55 px is the shared group padding and the later-pathways label.

## Validation

Toolchain: Node `v22.23.4`, npm `11.19.0`, TypeScript `5.9.3`. Node 22.14.0 was not present on this runtime; CI pins 22.14.0.

- `npm ci --ignore-scripts` → 0
- Lock SHA-256 `104703239f43470938d2c8f57e6996f0b9be51ee38e8db897ea22c826cd83188` unchanged
- `npm test` → 0 (scripts 630 pass / 0 fail; TS 68/68)
- `npm run lint` → 0
- `npm run typecheck` → 0
- `npm run build` → 0

Rendered on the built public profile at `http://127.0.0.1:8082/smartphone`:

- Comparison route reached through the existing situation and inquiry path
- Guide heading anchor focused `#comparison-lifecycle-guide`
- Eight stages, nine native disclosures, nine SVGs
- Shared production group contains the first four illustrations
- “Possible later pathways” labels stages 6–8
- 320px first-stage header is a row: illustration 76×64 beside the label
- Overflow 0 at 320, 390, and 1280, including with End of life open at 320
- No clipped overflow on guide text
- No page or console errors
- No external requests from the probe
- Impact page still mounts the same eight-stage guide and later-pathways label
- Keyboard Tab from the production disclosure reached a stage summary

## Visual evidence

CORRECTION-1 captures are in this folder. INITIAL-1 files are unchanged. SHA-256:

- `CORRECTION-1-320-collapsed.png` 288x3067 `ba2624cb002eb614d6587ffd4e946c2d807022933cb9023d2a2055b6a4629869`
- `CORRECTION-1-390-collapsed.png` 358x2654 `850005dfdbb0fe9dc1e4982c1da7ed557cb67e9aac56de785998b9c409ea382a`
- `CORRECTION-1-1280-collapsed.png` 624x2063 `17e7426a176de3cdeb6fc80f274ff946bc644c4aa47f3544dd9f7fcf2ff6c092`
- `CORRECTION-1-320-production-viewport.png` 320x720 `5a76b2a88f52cac8f69854d8197f660f617594c658e50394df46fe520589764d`
- `CORRECTION-1-390-production-viewport.png` 390x844 `b5e2bcdaa16cd9cddaa3930c84869e02a7fc1983daea6f26d6b344db7c4800d9`
- `CORRECTION-1-1280-production-viewport.png` 1280x800 `f0c78183194b700d16b193df23efa7ce184bbf2dfedfb106c27fd5a4d1cc3252`
- `CORRECTION-1-320-later-viewport.png` 320x720 `55dfca4689550b52ecad705729c3fb18d4060afdfa48d98c5b45f848fa1d5117`
- `CORRECTION-1-390-later-viewport.png` 390x844 `e6e4c7290a2fb7431ab857db66a1928df48aef766b136385aab0dc0002f5a6b1`
- `CORRECTION-1-1280-later-viewport.png` 1280x800 `442d5883496beef7059d4bb27a77b291f4773e1aed28184a4743c696502aa5d2`
- `CORRECTION-1-320-use-repair-open.png` 288x4234 `ce3023caed03f0224b8082fe7518f4f3a2382c8dc7a0c39adf43c3a02c58e6c1`
- `CORRECTION-1-390-use-repair-open.png` 358x3594 `a051a99bd083f4d3f1b94802efc432cdfc74c7401c1ab7c3690609c006ac24ad`
- `CORRECTION-1-1280-use-repair-open.png` 624x2660 `a02ca0f3b70c0f653ac271d7da9be21ba3637e369a663cdf35b859e3c84a47b7`
- `CORRECTION-1-320-end-of-life-open.png` 288x5501 `d9746a0786637669544484fc7fd061d174bc9a06f2489e2bd5128dddbcc1034f`
- `CORRECTION-1-390-end-of-life-open.png` 358x4614 `b0cefa81716ec5ddf5c9e0cfd7133722cef2fe969b34c499a4a8e8889b43a6aa`
- `CORRECTION-1-1280-end-of-life-open.png` 624x3371 `fb3fdbf7b33c65448d3f4620ca9f8e2bdbf0a4ae89af228ed2bce5682ffa6cd4`
- `CORRECTION-1-320-eol-viewport.png` 320x720 `d39534d7199429ad3bf5f4cd45d9783d3b552d575945be19655e6815425fcae1`
- `CORRECTION-1-390-eol-viewport.png` 390x844 `b01b6e3f22793206f464164eccc293ecac89d6bb668384282bcc11de55c10f61`
- `CORRECTION-1-1280-eol-viewport.png` 1280x800 `56f72c6c17198f2d6020f687c3c2c5e405dfab870e2633be57142c7fee1f2daa`
- `CORRECTION-1-390-impact-guide.png` 358x2653 `7af0d9e511dd0aac26e9aa21306a0f1911fcb339639a535787e6c4f7c8b3503a`

## Preserved gaps

- Human comprehension is unverified.
- No public release or hosting.
- Isolated R3 remains a prototype only.
- Charging carbon, individual fate, and undocumented e-waste share remain as previously accepted.

## Discrepancies

None against the authorized CORRECTION-1 scope.

ROUTINE_CI: PENDING
