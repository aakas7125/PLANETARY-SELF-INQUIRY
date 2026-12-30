# Prominent directional choices at section ends

**Status:** Isolated offline preview. Not production navigation. Not adopted copy. Not public release.

**Task:** HQ-CURSOR-2026-12-30-010 · Issue [#288](https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/288) · Cycle INITIAL-1

**Prior artifacts preserved:** [`design-prototypes/HQ-CURSOR-2026-12-30-009/`](../HQ-CURSOR-2026-12-30-009/), [`008`](../HQ-CURSOR-2026-12-30-008/), [`007`](../HQ-CURSOR-2026-12-30-007/), and earlier climate prototypes remain unchanged. Backup ref `backup/homepage-before-climate-entry-2026-12-30` is untouched.

## Scope

This directory contains preview source, this README, and one self-contained HTML file.

- Open [`index.html`](index.html) directly in a browser. No install, server, or hosted service is required to review the built file.
- The opening view keeps the original Protect Four hero, name-the-four fields, introductory wording, and household ledger CTA.
- At the true end of each panel, large labelled destination cards show the available next choices. Home ends with equal-weight **Household Ledger ↓** and **Climate Change & Injustice →**.
- Directional arrows appear only where the existing press/scroll/swipe gesture actually works. Other destination previews keep a labelled Home choice without inventing a gesture.
- Ledger and climate stay closed until deliberately opened. Press a title, card, or arrow, or intentionally scroll or swipe in the arrow direction.
- Native reading scroll inside a long panel stays intact. Ctrl-modified wheel / trackpad pinch is left to the browser for zoom.
- Back / Home, browser Back, and keyboard activation remain available. Reduced-motion visitors get the same destinations without the pan.
- The Household Ledger uses the existing app calculator components, in-memory store, and accepted calculation.
- The climate article is the accepted [`#283` / 007 story block](../HQ-CURSOR-2026-12-30-007/index.html), copied exactly. Only the surrounding navigation wrapper differs.
- Journey, Phone inquiry, and Principles are shown as honest app destinations. The full `/journey`, `/smartphone`, and `/constitution` routes are not reproduced here.

Out of scope: production routes, `app/**` edits, backup-branch edits, source-registry or contract edits, AP corpus, hosting, Render, release, private drafts, and personal data.

## How to open

1. Download or copy this folder.
2. Open `index.html` in a current browser, including from a local `file://` path.
3. Use the header links, hero CTAs, end-of-panel cards, keyboard, or these hashes: `#home`, `#ledger`, `#story`, `#climate-change`, `#climate-injustice`, `#proof`, `#framework`, `#papers`, `#journey`, `#phone-inquiry`, `#principles`, `#close`.
4. From home, a deliberate downward scroll or swipe opens the ledger; a deliberate rightward trackpad scroll or swipe opens the climate story. At the end of the ledger or Dependencies, a further downward gesture opens the next optional step.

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
- Production adoption, hosting, and public release remain later gates.
