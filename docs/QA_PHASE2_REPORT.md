# V0.5 release verification and prior review evidence

**Date:** 2026-12-04. **Result:** PASS, 34 grouped checks (15 regression + 12 workflow-feedback + 7 release). **Release state:** tonal V0.5 accepted; owner explicitly authorized PUBLIC Git/Pages sharing after visibility disclosure. Live verification is recorded in PROJECT_STATE.md. No visibility change or default-branch merge.

## Public deployment smoke verification (2026-12-04)

The built Pages revision and pushed release matched `9b0bb5a`. All nine public entry/runtime fetches returned HTTP 200 and matched Git content (the green snapshots exactly). Four live browser groups verified V0.5 and compatible JSON export, mouse/keyboard pin transitions with an unsaved draft, 51-step Whole process filtering, Classic and both green editions, and the old preview redirect. No failed script/style/image requests or JavaScript errors. Main and Classic screenshots were visually inspected. Evidence is outside the repo in `..\integration-review\publication`; tests used an isolated profile, not the owner's browser storage.

## Local verification method

Latest release verification uses `tests/verify_feature_palette.py` against the canonical tonal entry, both frozen green snapshots, Classic and the `palette.html` compatibility redirect. Seven release groups passed, including accessible mouse/keyboard pin toggling with unsaved drafts, twelve stage flow widths, edition-switch cancellation, shared saved data and all six contrast pairs. Raw evidence: `..\integration-review\release-v05\results.json`; current baseline regression is in its `regression` subfolder. The existing twelve workflow-feedback groups also passed. Screenshots of the main app and pin states were inspected. Older comparison evidence below describes the preceding two-preview milestone.

Ran `python tests/verify_phase2.py` and `python tests/verify_workflow_feedback.py` using Playwright and installed Microsoft Edge in isolated headless contexts. The scripts can use separately installed test dependencies from `..\integration-review\python-deps`, or a normally installed Playwright package. No test dependencies are required to run the application itself.

Tests opened standalone `index.html` from `file://`; the generated entry point embeds the unchanged logo, styles, data and application. The local HTTP preview was separately checked and returned 200 at `http://127.0.0.1:8764`. The embedded in-app browser is unavailable in this session; the actual app is ready to open in the owner's browser.

## Evidence

| Check | Result |
| --- | --- |
| Baseline preservation | Archived runtime matches checkpoint `cd5ea46`, allowing Git checkout newline normalization; original process data and supplied logo match exactly |
| Offline entry point | Standalone file loads with twelve stages and embedded branding |
| Desktop fit | All six main views at 1440x900 and 1366x768: zero document/main overflow and zero panel-body overflow; all twelve journey nodes stay inside the viewport |
| Original content | Default V0.4 exported stage records exactly match archived V0.3 exported records |
| Drilldown | All twelve stage drawers open/close; detail tabs are usable |
| Stage editing | Save, cancel and cross-tab draft preservation; review state retained; browser reload persistence |
| Custom fields | Add, edit values, rename, remove; HTML-like text renders as text |
| Subprocesses | Add, edit, cancel and remove without persisting an abandoned new step |
| JSON | V0.3 import, V0.4 roundtrip and reload persistence; malformed stage-count import rejected without replacing the draft |
| Map controls | Zoom buttons, wheel, drag pan, fit, focus and software-route highlighting |
| Other views | Contract alternatives, both shipment routes/RMA, linked route/responsibility drilldowns, question filters/pagination, search and Escape |
| Responsive smoke checks | 390px mobile and 900px tablet: no horizontal document overflow; stacking/vertical scroll is intentional |
| Legacy local data | Existing V0.3 browser edits restore without automatically overwriting the old storage key |
| Storage failure | Simulated quota failure is shown as unsaved; edited in-memory data can still be exported |
| Runtime | Zero JavaScript page errors during the suite |

Latest regression results and twelve current default view/size screenshots: `E:\Experiments\GenesysLabs\integration-review\workflow-feedback\regression\results.json`. Focused results and screenshots are in the parent folder, `feedback-results.json`. Journey, pinned editor, subprocess fork, expanded explorer, actor-note editor, matrix, contracts/delivery and responsive captures were visually inspected. `docs/preview-v04.png` is a default laptop-view snapshot for the README.

## Owner-feedback checks

| Group | Verified behavior |
| --- | --- |
| Workflow canvas | Dotted surface, twelve descriptions, arrows and explicit conditional bypasses |
| Journey modes | Whole process shares route filters and all graph controls; mode history and legacy `#process` links work |
| Route relationships | Twenty-four milestone references show stage numbers/names; linked hover, keyboard and persistent stage selection/touch verified |
| Popup/pin | Unsaved values survive both presentation changes and save exactly once |
| Shared subprocess records | Flow/List use the same data; pinned detail follows selection and preserves subprocess drafts |
| Branch semantics | Stage 05 choices fork; warranty/RMA remains conditional after a title edit |
| Exceptions | Four routes and fourteen source-referenced exception/rework proposals are discoverable |
| Whole process | Actual 51 subprocesses expand; exception edges toggle; child drilldown and dynamic geometry handle longer edited sequences |
| People | Named headers; actor-specific cells including unmapped pairs; note save/cancel, grounded colors and persistence |
| Note data | JSON roundtrip preserves core/custom fields; malformed annotation import rejected |
| Content/editions | Single entity-heading/action/context hierarchy verified across every commercial and shipment alternative; subtexts visible; Classic and current edition both usable |
| Responsive/runtime | Pinned laptop and mobile layouts fit; zero JavaScript page errors across new interactions |

## Latest feature/palette verification

`tests/verify_feature_palette.py` uses a temporary loopback HTTP server and disposable Edge contexts, plus an offline-file smoke check. The server closes after the suite; the separate owner-review server remains available. Results and screenshots: `E:\Experiments\GenesysLabs\integration-review\feature-palette\results.json`; current regression results are in its `regression` subfolder. Workflow interaction results remain in `..\integration-review\workflow-feedback\feedback-results.json`.

| Group | Verified result |
| --- | --- |
| Preservation / parity | Previous green V0.4 matches the frozen SHA-256; green and tonal previews contain identical data/application scripts |
| Desktop / exception context | Both editions, six views at 1440x900 and 1366x768: no document/main/panel-body overflow; exception source and selected map stage agree; canceling dirty draft navigation preserves inputs |
| Wrapped Flow | All twelve stage flows fit their pane width in both editions; two-row sequence direction, choice forks and conditional activities remain clear |
| Shared records / edition guard | Saved records survive switching between green and tonal; unsaved form switching can be canceled without losing inputs; no schema migration |
| Contrast | All six accent/surface token pairs exceed 4.5:1 text contrast; exact measurements are in raw results |
| Entries / mobile / runtime | Edition chooser usable at 390px/touch; previous green and Classic usable; tonal entry works offline; zero JavaScript page errors |

Focused screenshots include both editions' synchronized exception panes, wrapped four-step flow, laptop map controls and mobile chooser. Full-screen structure still needs zoom for detail in expanded Whole process. No new relationship view was built. V0.5 is a cosmetic preview badge; JSON export remains V0.4. The Docker file packages the extra entries but Docker build/runtime was not tested.

## Limits and intentional behavior

- Popup/pinned editors intentionally scroll for long descriptions/forms. On mobile the pinned editor stacks; the main document may scroll vertically.
- Whole-process global fit shows structure. Use stage focus or zoom for readable labels when all stages/subprocesses are expanded. This is a structured explorer, not arbitrary graph drawing or drag-to-reorder workflow authoring.
- Stage-header aliases keep the matrix compact; full canonical names remain in tooltips and process detail. Business paths shows existing milestone-to-stage mappings, not an exhaustive route execution plan; multiple route labels can refer to the same stage. Whole-process filters highlight mapped stages and their children, rather than asserting every child applies to every route.
- Role participation remains an illustrative mapping, not a legally approved RACI. Actor notes and their review state are browser-local working annotations. Source-derived question ownership means stage context, not an assigned legal approver. Exact exception return/hold destinations remain proposed.
- Historical V0.2 exports were not available; they are not claimed as tested. No browser matrix, exhaustive accessibility audit, Docker execution, CI or hosted authentication test was performed.
- Print action is scoped to the current view; JSON export preserves the complete model. Browser-local save is not shared persistence.
- The scripted browser uses the file input directly rather than an operating-system file picker. Tests use disposable storage and synthetic edits; they do not touch the owner's existing browser sessions.
- The internal business model remains a draft for partner review. No legal, payment, importer or software-partner policy was finalized by this redesign.
