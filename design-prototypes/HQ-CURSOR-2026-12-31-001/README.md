# Scroll-linked climate story frame

**Status:** Isolated offline preview. Not production navigation. Not adopted copy. Not public release.

**Task:** HQ-CURSOR-2026-12-31-001 · Issue [#290](https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/290) · Cycle INITIAL-1

**Prior artifacts preserved:** [`design-prototypes/HQ-CURSOR-2026-12-30-010/`](../HQ-CURSOR-2026-12-30-010/), [`009`](../HQ-CURSOR-2026-12-30-009/), [`007`](../HQ-CURSOR-2026-12-30-007/), and earlier climate prototypes remain unchanged. Backup ref `backup/homepage-before-climate-entry-2026-12-30` is untouched.

## Scope

This directory contains preview source, this README, and one self-contained HTML file.

- Open [`index.html`](index.html) directly in a browser. No install, server, or hosted service is required to review the built file.
- Copied from merged prototype 010. Home, Household Ledger, navigation cards, and directional press/scroll/swipe/back/edge behaviour, including the Ctrl-wheel exemption, stay as in 010.
- Climate Change & Injustice remains closed until deliberately opened.
- In the climate story, a PSI-native picture window stays in place while nearby narrative sections scroll. The picture changes with the matching already-approved 007 illustration or data visual: warming mechanism, living things, unequal contribution/burden, then the already-approved work and reef drawings.
- Ordinary reading remains available. Reduced motion swaps pictures without animation. A short or otherwise too-small viewport keeps the original static story flow.
- The accepted [`#283` / 007 story block](../HQ-CURSOR-2026-12-30-007/index.html) remains embedded byte-identically as the canonical source and ordinary-reading fallback. Facts, captions, and sources are unchanged.

Out of scope: production routes, `app/**` edits, backup-branch edits, source-registry or contract edits, AP corpus, hosting, Render, release, private drafts, Apple media, and personal data.

## How to open

1. Download or copy this folder.
2. Open `index.html` in a current browser, including from a local `file://` path.
3. Use the header links, hero CTAs, end-of-panel cards, keyboard, or these hashes: `#home`, `#ledger`, `#story`, `#climate-change`, `#climate-injustice`, `#proof`, `#framework`, `#papers`, `#journey`, `#phone-inquiry`, `#principles`, `#close`.
4. From home, a deliberate downward scroll or swipe opens the ledger; a deliberate rightward trackpad scroll or swipe opens the climate story.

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
