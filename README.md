# GenesysLabs.ai Business Operating Blueprint

V0.5 is the accepted tonal edition of the internal GenesysLabs.ai customer-to-operations application. It uses the supplied logo, a connected workflow canvas, six main views and one pin toggle for popup/pinned editing. Business-process accuracy and usability are the primary objectives; Git, Docker, CI/CD and hosting are supporting learning objectives.

**Live:** [Main V0.5](https://genesyslabs-ai.github.io/GenesysLabs_Bus_Process/) · [Classic V0.3](https://genesyslabs-ai.github.io/GenesysLabs_Bus_Process/classic.html) · [Archived green feature update](https://genesyslabs-ai.github.io/GenesysLabs_Bus_Process/green-v04-features.html). Published and browser-verified on 2026-12-04. Each person's edits remain browser-local; JSON export/import exchanges reviewed drafts.

## Run locally

From this repository:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000>. No npm installation, framework, backend or Docker is required. You can also open `index.html` directly in a desktop browser: the logo, styles, data and application are embedded in this standalone file. Browser storage behavior for local files can vary.

## V0.5 application

Open [index.html](index.html) for the accepted tonal app. The old [palette.html](palette.html) URL redirects there. The [updated green edition](green-v04-features.html), [previous green V0.4](v04-green.html) and Classic remain available through the edition chooser. Both green snapshots are frozen; see [edition preservation](docs/PREVIEW_EDITIONS.md).

- Twelve clickable lifecycle stages, tabbed detail drawers and editable subprocesses.
- Six main views: journey, business paths, people/handoffs, contracts/money, delivery/support and open decisions. Journey contains Lifecycle and Whole process map modes, plus a contextual Exceptions & rework tool.
- Journey has a dotted canvas, description cards, directed links and conditional bypasses. Exceptions & rework opens the selected stage's proposed hold/return/exit paths beside the lifecycle, without repeating Business paths.
- A pin icon switches details between popup and full pinned editor, with a tooltip, accessible pressed state and preservation of unsaved inputs. Subprocess Flow/List views share the same records; route choices are forks, not a sequence.
- Journey's Whole process mode expands stages into actual subprocesses, sharing its route filters. Expand/collapse, exception routes, zoom and stage focus remain available; old `#process` links still work.
- Business paths displays the lifecycle number/name on every route milestone. A shared stage strip links matching milestones on hover, keyboard focus or a persistent stage selection, rather than relying on color alone.
- Contract and delivery tiles use one green entity heading, a white action and quieter supporting context.
- People headers show stage names and open stages; cells open actor-specific touchpoints/notes. Colors encode existing workstreams or note review state, not an invented RACI.
- Infrastructure, software/KeyValue, consulting-only and combined routes; both Austria staging and direct hardware shipment routes.
- Stage editing, optional custom fields (add/rename/edit/remove), browser-local persistence, JSON export/import, zoom/pan, focus mode and search.
- Default desktop views fit 1440x900 and 1366x768; narrower layouts stack. Detail drawers intentionally scroll when necessary.
- Both versions stay usable in this repository: current [index.html](index.html), and [classic.html](classic.html) wrapping the preserved [V0.3 runtime](archive/v0.3/index.html). They link back to each other; separate branches or deployments are unnecessary for serving both paths.

This is a working planning model, not an approved SOP. Commercial, legal, payment and partner questions must retain their documented provisional status.

## Save and exchange edits

Edits live in this browser profile's `localStorage`; they do not update application source, Git or a partner's browser. Export JSON to back up or exchange a reviewed model. Changing browser profile, protocol, host or port can select a different storage area. Export valuable edits from the previous location before switching to this copy.

V0.4 saves to `genesyslabs-operating-blueprint-v04`. On first use it can read valid V0.3 browser edits from the legacy `genesyslabs-operating-blueprint-v02` key, then writes separately; it never overwrites that legacy key. Export version is `0.4`, with the same `genesyslabs-blueprint` schema identifier, stable stage IDs and optional `customFields`. V0.3 core exports remain importable; keep V0.4 backups for custom-field metadata. See [data compatibility and versioning](docs/APP_VERSIONING.md).

## Edit and rebuild

Edit `src/shell.html`, `assets/styles.css`, `assets/workflow.css`, `src/app.js`, `src/workflow-ui.js` and the data sources, then run:

```powershell
python scripts/build.py
```

This regenerates the standalone `index.html`. Do not hand-edit the generated file. The original process data in `src/blueprint-data.js` is unchanged from the baseline.

## Source and context

| Path | Purpose |
| --- | --- |
| `index.html` | Generated standalone entry point |
| `src/shell.html` | Editable page structure |
| `assets/styles.css` | V0.4 visual system |
| `assets/genesyslabs-logo.png` | Unmodified supplied logo, cropped only in layout |
| `src/blueprint-data.js` | Default stages and route data |
| `src/app.js` | Views, editing, navigation, storage and JSON exchange |
| `src/workflow-ui.js` | Canvas/explorer, popup/pin presentation, subprocess forks and participation notes |
| `assets/workflow.css` | Workflow canvas, pinned editors and responsibility-map refinement |
| `assets/palette.css` | Reusable semantic palette for the accepted V0.5 app |
| `src/view-data.js` | Existing illustrative responsibility mapping |
| `scripts/build.py` | Dependency-free standalone HTML build |
| `tests/verify_phase2.py` | Isolated browser layout / editing / compatibility verification |
| `tests/verify_workflow_feedback.py` | Workflow branches, pinning, actor-note and Classic/current regression checks |
| `tests/verify_feature_palette.py` | Edition preservation, contextual exceptions, wrapped flows, cross-edition data and contrast checks |
| `docs/OPERATING_MODEL.md` | Project business specification |
| `docs/memory/DECISIONS.md` | Project decisions |
| `docs/PROJECT_STATE.md` | Verified local state and next priorities |
| `docs/BASELINE_VERIFICATION.md` | Integration verification and known limitations |
| `docs/FOLLOW_UP_TASKS.md` | Improvements deferred from baseline integration |
| `docs/DEPLOYMENT.md` | Local workflow and optional infrastructure learning |
| `docs/APP_VERSIONING.md` | Data compatibility, archive and owner-review pipeline |
| `docs/PREVIEW_EDITIONS.md` | Current/frozen entries, palette semantics and the deferred relationship-map proposal |

![Accepted tonal V0.5](docs/preview-v05.png)

The official application repository is `E:\Experiments\GenesysLabs\Bus-Model`. The original `..\Bus-Oper-Model` remains a reference copy. Company-wide knowledge lives in the independent sibling repository `..\Shared-Context`; consult it through `AGENTS.md` without copying it into this application repository.

## Optional Docker exercise

The optional Docker image now copies both entry points and the V0.3 archive. Docker build/runtime has not been tested for this change; the local Python server is sufficient for review. See `docs/DEPLOYMENT.md` for the later learning track.

## Review and publication

The owner accepted tonal V0.5 and, after PUBLIC visibility was disclosed, explicitly authorized public Git publication and a Pages link on 2026-12-04. Publication uses `design/phase2-operating-blueprint`, without merging the default branch. See [deployment and live paths](docs/DEPLOYMENT.md) and [verified state](docs/PROJECT_STATE.md).

The agreed pipeline is generate locally, owner review, refine, then an authorized checkpoint/push. The configured Pages branch deploys on push. Verify account/origin/audience before future releases and keep all archives. The site has no login or shared backend: each viewer gets the bundled model and saves edits only in their own browser. Export/import JSON to exchange a reviewed draft.
