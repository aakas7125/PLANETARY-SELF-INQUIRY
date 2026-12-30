# Protect Four editorial homepage refinements

**Status:** Isolated offline preview. Not production navigation. Not adopted copy. Not public release.

**Task:** HQ-CURSOR-2026-12-31-002 · Issue [#292](https://github.com/aakas7125/PLANETARY-SELF-INQUIRY/issues/292) · Cycle INITIAL-1

**Prior artifacts preserved:** [`design-prototypes/HQ-CURSOR-2026-12-31-001/`](../HQ-CURSOR-2026-12-31-001/), [`010`](../HQ-CURSOR-2026-12-30-010/), [`009`](../HQ-CURSOR-2026-12-30-009/), [`007`](../HQ-CURSOR-2026-12-30-007/), and earlier climate prototypes remain unchanged. Backup ref `backup/homepage-before-climate-entry-2026-12-30` is untouched.

## Scope

This directory contains preview source, this README, and one self-contained HTML file.

- Open [`index.html`](index.html) directly in a browser. No install, server, or hosted service is required to review the built file.
- Copied from merged prototype 001. Household Ledger, climate picture-window story, navigation gestures, Ctrl-wheel exemption, and other sections stay as in 001.
- Home uses the existing Protect Four type and palette. Hero text, source links, and naming semantics are unchanged.
- The four name fields keep the actual initial household-store values (`You`, `The one beside you`, `A child`, `A parent`). Visible labels and a presentation-only muted default style make the fields look editable. Typed names stay in the store across navigation and reset restores the starting values.
- Duplicate small inline home CTAs are removed. Two equal-weight destination cards sit immediately after the name card, with the seeing-device disclaimer in a quiet footer after them. The same destination pair remains at the true end of the home panel.
- Climate Change & Injustice remains closed until deliberately opened. The accepted [`#283` / 007 story block](../HQ-CURSOR-2026-12-30-007/index.html) remains embedded byte-identically.

Out of scope: production routes, `app/**` edits, backup-branch edits, source-registry or contract edits, AP corpus, hosting, Render, release, private drafts, and personal data.

## How to open

1. Download or copy this folder.
2. Open `index.html` in a current browser, including from a local `file://` path.
3. Use the header links, destination cards, end-of-panel cards, keyboard, or these hashes: `#home`, `#ledger`, `#story`, `#climate-change`, `#climate-injustice`, `#proof`, `#framework`, `#papers`, `#journey`, `#phone-inquiry`, `#principles`, `#close`.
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
