# V0.4 compatibility and review pipeline

## Accepted V0.5 UI, preserved V0.4 data compatibility

The owner accepted tonal V0.5 on 2026-12-04. It is now the generated `index.html`; `palette.html` redirects there and preserves query/hash. The green feature update is byte-preserved at `green-v04-features.html`, alongside the earlier `v04-green.html` and Classic. Neither green snapshot is regenerated. See `PREVIEW_EDITIONS.md` for checksums and the archive chooser. A single pin toggle now controls popup/pinned presentation without changing the existing draft transactions.

The JSON envelope/export version remains V0.4 and storage remains `genesyslabs-operating-blueprint-v04`; V0.5 is the UI version, not a schema migration. The owner explicitly approved PUBLIC Git publication and a Pages sharing link after visibility was disclosed. This resolves the earlier private-target hold; follow `PROJECT_STATE.md` and `DEPLOYMENT.md` for actual publication status.

## Owner review comes before publication

The owner approved the Phase 2 design direction on 2026-12-04 and supplied the GenesysLabs logo. The agreed workflow is:

1. Generate a complete local version and verify it.
2. Let the owner inspect and use the actual preview; refine it from that review.
3. After the owner is happy and authorizes publication, prepare the reviewed checkpoint and push the named branch. Deployment remains a separate action with an agreed private access model.
4. Preserve the previous runtime in an archive. The V0.3 snapshot has been prepared before replacement so it can be reviewed and published together with V0.4; it does not replace Git history or browser-data exports.

`archive/v0.3` preserves the old `index.html`, CSS and JavaScript from checkpoint `cd5ea46`. The external original `Bus-Oper-Model` is also untouched. Do not archive unrelated untracked files or include them in a checkpoint.

**Both editions remain usable:** the current workspace is `index.html`; `classic.html` embeds the unchanged V0.3 runtime and links back to the current workspace. The current sidebar links to Classic. The archive is therefore also a usable edition, not just a backup. These two paths can be served by the same future private host; separate Git branches do not themselves create two live sites. The Docker file now copies both entry points and the archive, but Docker was not run or deployed for this change.

## Source versus generated output

Editable page shell: `src/shell.html`; styles: `assets/styles.css` and `assets/workflow.css`; app: `src/app.js` and `src/workflow-ui.js`; original process data: `src/blueprint-data.js`; illustrative role mapping: `src/view-data.js`. Run `python scripts/build.py` to embed these files and the unmodified PNG into the standalone root `index.html`. No npm, CDN, web font or framework is needed.

The default twelve stage records and four route definitions are unchanged. Stage grouping and compact contract/delivery diagrams are presentation views of the existing working specification. Their open checkpoints are not new approved policies.

## Browser storage

- V0.3 continues using `genesyslabs-operating-blueprint-v02`.
- V0.4 writes only `genesyslabs-operating-blueprint-v04`.
- When the new key is absent, V0.4 can read valid legacy data as its initial in-memory model. It does not write to the legacy key. Explicit Save, import or reset writes the new key.
- Reset restores V0.4 defaults without clearing V0.3 storage. If browser storage cannot save, the UI says so and keeps the in-memory model available for JSON export.
- Storage is browser/profile/origin scoped. Changing how the file is opened may expose a different store. Export important work before changing origin.

## JSON

The envelope retains `schema: "genesyslabs-blueprint"`, `exportedAt`, `decisions` and `stages`. New exports use `version: "0.4"`. Imports accept `0.2`, `0.3` and `0.4` (and the existing schema envelope without a version) provided their actual stage records validate. No representative historical V0.2 export is available, so V0.2 compatibility is not claimed as tested.

Core stage IDs remain `01`–`12`; inputs must contain each exactly once. String fields, string-list fields, statuses and nonempty subprocess records are validated before replacing the current draft. Unknown additional stage properties are preserved by editing/export rather than silently discarded.

Optional stage custom fields use:

```json
{
  "customFields": [
    {"id": "field-example", "label": "Workshop reference", "value": ""}
  ]
}
```

This is an illustrative schema example, not a new business fact. IDs and case-insensitive labels must be unique within the stage; values are text. The UI supports adding, renaming, editing and removing fields with Save/Cancel. HTML-like text is displayed as text, not markup. Old exports without custom fields remain valid. Older applications may display only core fields; retain V0.4 exports when preserving custom-field work.

The `needs_review` record status is now selectable, as already specified in `OPERATING_MODEL.md`. A stage's status does not automatically resolve its individual legal or commercial questions.

## Additive workshop overlays

The export version remains `0.4`; existing stage/custom-field data remains compatible. Actor-specific notes are an optional `roleContributions` property on a stage:

```json
{
  "roleContributions": {
    "customer": {
      "activity": "",
      "notes": "",
      "reviewState": "unreviewed"
    }
  }
}
```

Known actor keys are `customer`, `austria`, `strategy`, `india`, `software` and `logistics`. Values contain text `activity` and `notes`, plus `reviewState` (`unreviewed`, `needs_review` or `reviewed`). These are local workshop annotations, not shared comments, a formal responsibility model or legal approval. They are validated before import and included in JSON export. Existing default records are not populated with empty notes.

An edited known conditional subprocess may retain `flowKind: "conditional"`, so renaming it does not silently convert optional handling into the routine path. Optional flow-kind values are validated (`sequence`, `choice`, `conditional`). No default-record migration is performed; retain V0.4 exports when preserving these overlays.

Popup/pinned mode and Flow/List preference are presentation settings in `genesyslabs-workspace-preferences`, separate from business data and JSON. Expanding the explorer changes geometry, not workflow facts. Unsaved stage/subprocess fields survive popup/pin switches and graph exploration; actor-note editors use their own save/cancel transaction. See `OPERATING_MODEL.md` §K for proposed branch semantics.

## Journey navigation and relational views

The main navigation has six views. Whole process is a Journey mode with shared route highlighting and the same stage editor; it does not have a separate data model or editing capability. `#overview/whole` and `#overview/branches` are bookmarkable; historical `#process` links open Whole process inside Journey. Browser back/forward restores the mode. Route filters, expanded stages and proposed-exception visibility remain in memory across Journey mode switches.

Business paths now displays each existing `PATHS` milestone's stage number and compact lifecycle name. Hover/focus traces matching milestones; selecting the lifecycle strip keeps the highlight (select again to clear). This makes existing mappings explicit without changing their targets or claiming an exhaustive route execution plan. The same source stage can have several route-specific milestone labels. Edited stage titles appear in the references rather than retaining an outdated alias.

## Historical green and tonal comparison (before acceptance)

The latest feature update remains `index.html`. The same build generates `palette.html` with identical scripts and a separate CSS palette; its V0.5 badge identifies a presentation preview, while export/schema compatibility stays at V0.4. `v04-green.html` preserves the previous green app byte-for-byte; never regenerate it. The header chooser includes all entries plus Classic. See `PREVIEW_EDITIONS.md` for the frozen checksum, UI behavior and palette scope.

Both new previews and the frozen prior V0.4 use the existing V0.4 storage key on the same origin. Saved business edits are therefore shared; palettes are not separate business models. Unsaved form inputs are protected by a confirmation before leaving a new preview. Classic keeps its older independent key. The build does not snapshot browser-held data.

The old Branches & rework screen is replaced by contextual Exceptions in the existing stage detail pane. Historical `#overview/branches` opens the lifecycle with that pane pinned. It uses `selectedId`, not a second exception-stage selection; the same-stage rule prevents mismatched context. Routine subprocess Flow uses connected rows without horizontal scrolling.

## Browser edits versus business decisions

Browser editing changes only that local draft. It does not rewrite repository source, the operating specification, the decision log, contracts or shared company knowledge. When promoting a confirmed business decision into source, update the affected data, `OPERATING_MODEL.md` and decision record together after review. Shared-Context remains an independent repository.
