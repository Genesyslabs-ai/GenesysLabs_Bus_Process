# Accepted V0.5 and archived editions

Tonal V0.5 accepted on 2026-12-04. After PUBLIC visibility was disclosed, the owner explicitly authorized public Git publication and a Pages sharing link. The existing main URL serves `index.html`; old editions stay at the separate paths below. See `PROJECT_STATE.md` for verified deployment status and `DEPLOYMENT.md` for links.

| Entry | Purpose | Build behavior |
| --- | --- | --- |
| `index.html` | Accepted tonal V0.5, including the compact pin toggle | Generated with `assets/palette.css` |
| `palette.html` | Compatibility URL for the former preview | Redirects to `index.html`, preserving query/hash |
| `green-v04-features.html` | Green feature update before tonal promotion/pin simplification | Frozen; never regenerate or overwrite |
| `v04-green.html` | Exact green V0.4 before this refinement | Frozen; never regenerate or overwrite |
| `classic.html` | Switcher around the unchanged V0.3 runtime | Retained with `archive/v0.3` |

The header edition chooser switches between these entries. The frozen V0.4 copy is 438,780 bytes; SHA-256: `756f9b468abc251b7d6a03cf8795273205618d0027d6b185d5c893b5b596c50b`. The new build does not write it. It is a source snapshot, not an archive of browser-held edits.

The archived green feature update is 446,788 bytes; SHA-256: `76c44943a30e58a309035333a8297e07d1da848d3db4a0fd3e3f7eda4307028b`. It is also byte-preserved. The current build writes neither green file. A single pin-icon toggle now replaces the Popup/Pin details pair and long inspector text button; its pressed state and tooltip communicate presentation without removing draft protection.

`.gitattributes` disables text normalization for these two frozen HTML files so their checksums also match the stored Git blobs across operating systems. Other source files retain the normal repository line-ending behavior.

## Features first

- Lifecycle and Whole process are the two map modes, shown as stronger grouped buttons. Route filters have a distinct selected state; Whole process tools sit together on the right, wrapping at smaller widths.
- Exceptions & rework is a contextual tool in the existing stage detail pane. The lifecycle remains visible; it does not repeat the four Business paths cards. The pane uses the same selected stage as the map, including stages with no mapped exception. There is no independent exception-stage selector.
- Proposed return destinations can highlight their lifecycle stage without changing the source stage being inspected. Existing source references and proposed status remain visible.
- Routine subprocesses use connected two-column rows, rather than a horizontally scrolling strip. Choices still form a fork and conditional work remains separate. Numbers and arrows convey the sequence; long panes may scroll vertically.

## Palette second

The tonal preview follows the owner's `color_palatte_suggstions.md` and supplied swatches. The original dark foundation and green brand remain. Reusable surface/border/foreground tokens in `assets/palette.css` define sage, dusty violet, muted amber, slate blue, muted teal and dusty rose.

Color has a purpose: infrastructure/sage, software/violet, consulting/blue and combined/teal stay consistent across route filters and rows. Existing workstreams inform stage accents. Contract information uses blue; delivery handoffs use teal. Exception rework uses rose, holds use amber and the proposed expansion return uses teal. Text, numbers and status labels remain necessary; color does not assign legal responsibilities or approve policy.

The accepted V0.5 UI continues exporting schema `genesyslabs-blueprint`, version `0.4`, to preserve compatibility. The tonal app and both frozen green copies share the V0.4 storage key on the same browser origin; switching away from the current app warns about unsaved form inputs. Classic V0.3 retains its separate key. Export valuable work before changing origin/profile or resetting any draft.

## Relationship diagram proposal — not implemented

A future People → Stages → Outputs/documents diagram could answer what each actor contributes and what is handed over. Before adding it, validate actor-stage links (currently illustrative) and structure the output/document associations. It should earn its space by exposing dependencies or gaps; a decorative duplicate of the matrix would add little. No new main view was added, and owner discussion is required before implementing this proposal.

See `QA_PHASE2_REPORT.md` for actual verification and limits. Docker packaging includes all entries but was not executed.
