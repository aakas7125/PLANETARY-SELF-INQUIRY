# Remove oversized downstream navigation cards

**Status:** Isolated offline preview. Not production navigation. Not adopted copy. Not public release.

**Task:** HQ-CURSOR-2027-01-01-001 · Issue [#296](https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/296) · Cycle INITIAL-1

**Prior artifacts preserved:** [`design-prototypes/HQ-CURSOR-2026-12-31-003/`](../HQ-CURSOR-2026-12-31-003/), [`002`](../HQ-CURSOR-2026-12-31-002/), [`001`](../HQ-CURSOR-2026-12-31-001/), [`010`](../HQ-CURSOR-2026-12-30-010/), [`009`](../HQ-CURSOR-2026-12-30-009/), [`007`](../HQ-CURSOR-2026-12-30-007/), and earlier climate prototypes remain unchanged. Backup ref `backup/homepage-before-climate-entry-2026-12-30` is untouched.

## Scope

This directory contains preview source, this README, and one self-contained HTML file.

- Open [`index.html`](index.html) directly in a browser. No install, server, or hosted service is required to review the built file.
- Copied from merged prototype 003. Editorial Protect Four look, one landing destination pair, labelled name inputs, quiet footer, real calculator, frozen 007 climate story, and the accepted climate picture-frame remain.
- After the Protect Four landing page, ordinary continuous vertical scrolling reveals Household Ledger, then Dependencies, then Framework, then the closing reflection. The visitor does not stop at a panel edge for a second gesture.
- Oversized colored end-of-section destination cards after the first Back / Home are removed from Ledger, Dependencies, Framework, Closing reflection, and the separate panels. Compact Back / Home, header links, and per-panel back controls remain.
- The two landing destination cards beside the editable name fields stay. They are the first-page choices, not repeated downstream buttons.
- Skip to content moves focus into the currently visible content and does not treat `#main` as a Home route.
- Lower sections stay unmounted until they approach the viewport or a direct hash/click asks for them. Once mounted they stay mounted. Name and calculator state live in the existing household store.
- Climate Change & Injustice remains a deliberate separate choice, including the existing rightward gesture. Papers, Journey, Phone inquiry, and Principles remain direct header destinations.

## Honest loading note

This standalone `file://` preview already contains the full HTML, CSS, JavaScript, and embedded 007 story. Lazy behaviour here is deferred **rendering and mounting**, not network payload splitting. Opening the file still downloads or reads the whole bundle. Initial downloaded bytes are not reduced.

For a later actual-app adoption, genuine network deferral could use route- or section-level dynamic `import()` for Ledger, Dependencies, Framework, and the climate story, plus native lazy image decoding/`loading="lazy"` for below-fold images. That would be a separate authorized app change. This task does not edit `app/**`.

Out of scope: production routes, `app/**` edits, backup-branch edits, source-registry or contract edits, AP corpus, hosting, Render, release, private drafts, and personal data.

## How to open

1. Download or copy this folder.
2. Open `index.html` in a current browser, including from a local `file://` path.
3. Use the header links, destination cards, labelled section choices, keyboard, or these hashes: `#home`, `#ledger`, `#story`, `#climate-change`, `#climate-injustice`, `#proof`, `#framework`, `#papers`, `#journey`, `#phone-inquiry`, `#principles`, `#close`.
4. From Protect Four, keep scrolling down for the ledger and later sections. A deliberate rightward trackpad scroll or swipe opens the climate story.

Rebuild, if needed, from this directory after installing app dependencies:

```text
node build.mjs
```

The isolated build imports existing app source. It does not modify `app/**`.

## Known gaps

- Visual and navigation review only. No human-comprehension claim.
- Journey and Principles are explained, not executed.
- Phone inquiry shows the existing homepage bridge; the full inquiry route is not runnable here.
- Current app name fields default to the existing in-memory values (`You`, `The one beside you`, `A child`, `A parent`), matching the live homepage rather than empty inputs.
- File preview defers mounting only; it does not split the network payload.
- Production adoption, hosting, and public release remain later gates.
