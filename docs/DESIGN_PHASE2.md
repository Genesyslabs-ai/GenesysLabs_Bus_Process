# Phase 2: proposed operating blueprint experience

**Date:** 2026-12-04. **Status:** owner accepted tonal V0.5 as the main entry. Green snapshots are archived; presentation uses one accessible pin toggle. The owner explicitly authorized PUBLIC Git publication and a Pages sharing link after visibility disclosure. No default-branch merge is implied. Earlier sketches below are design history; actual deployment status is in PROJECT_STATE.md.

## Purpose and visual references

### Latest owner feedback implemented

The accepted result is tonal `index.html`; the previous preview URL redirects to it. `green-v04-features.html` and `v04-green.html` are frozen runnable archives. The compact pin toggle preserves drafts and exposes its state to assistive technology. All 34 browser groups passed. General lessons are captured in the project skill `.github/skills/interactive-workflow-review/SKILL.md`, complementing the installed design skill without changing public references or personal skill installations.

### Earlier local comparison (superseded by the acceptance above)

Green `index.html`, tonal `palette.html`, frozen previous `v04-green.html` and `classic.html` remain usable. The approved initial sketch below is design history. The current UI has two strong map-mode buttons (Lifecycle/Whole process), shared route filters and grouped expansion tools. Exceptions & rework opens the same selected stage's exception context in the existing detail pane beside the map; the duplicate route screen and independent selection were removed. The dotted canvas, descriptions, conditional bypasses, popup/pin drafts and shared Flow/List records remain. Routine subprocesses wrap into connected rows; business-path choices fork and RMA/logistics exception work stays conditional.

Business-path milestones show their existing lifecycle number/name and link to a shared 12-stage strip through hover, keyboard focus or persistent selection, applying the ACE reference's linked-routing approach without duplicating stages. Contract/delivery tiles use one green entity heading plus a white action and quieter context.

People has named stage headers and actor-specific notes, with existing workstream/note-state colors rather than invented responsibilities. The separate tonal preview uses reusable muted palette tokens from the owner's brief; it changes no workflow/data scripts and keeps green branding. The previous green app is byte-preserved. A future People → Stages → Outputs/documents view is a proposal only, subject to owner discussion and validated mappings. All 33 grouped browser checks passed; see `QA_PHASE2_REPORT.md` and `PREVIEW_EDITIONS.md`. These refinements remain local review drafts.

Help a GenesysLabs.ai partner trace a customer opportunity, understand responsibilities and dependencies, inspect open commercial decisions, and edit workshop data without reading a long document or scrolling through stacked cards.

- Design skill: `jeckorbi/agent-skills`, `visual-html-briefing`, source commit `6e2158161e20c558ae5bd2ad5ae9af56b6f07434`.
- Visual reference: `jeckorbi/Enterprise_AI_Strategy_Analysis` (local clone under `E:\Experiments\RBI`); use its hierarchy, fitted panels, diagrams, filter chips and click-open details, not its banking content or RBI brand.
- Git reference: `agent-skills/docs/MAC_Quickstart_Public.md`; Windows checkpoint guidance is registered in `.github/skills/git-gh-checkpoint`.
- Domain authority remains `OPERATING_MODEL.md`, `memory/DECISIONS.md` and the independent Shared-Context repository.

## Proposed shell

Use a dark ink workspace with restrained teal accents for GenesysLabs.ai, amber for unresolved decisions, clear text/status labels and high contrast. Keep body text readable rather than copying the reference's smallest typography. Replace the oversized welcome/header with compact working controls.

```text
GENESYSLABS.ai | Current view / short question             Search  Save status  Import  Export
--------------+--------------------------------------------------------------------------
Journey       | 12 stages           4 routes           2 shipment choices     Open questions*
Business paths+--------------------------------------------------+-----------------------
People        |                                                  | Context / next action |
Contracts     |              One large visual                    |                       |
Delivery      |        (select a node to open detail)             | Source/status labels  |
Decisions     |                                                  |                       |
--------------+--------------------------------------------------+-----------------------
Status legend | Selected route / useful one-line takeaway                                |
```

*Open-question counts are computed from the existing data; do not invent commercial KPIs or claim review completion.*

The main views fit 1440x900 without document scrolling; also inspect 1366x768. On smaller screens the layout stacks and may scroll. Full descriptions, documents and editing live in a drawer with tabs rather than shrinking all content onto the canvas. Long detail drawers may scroll intentionally.

## Proposed views and panels

| View / reader question | Hero panel / visual | Supporting panel / interaction |
| --- | --- | --- |
| Journey: how does an opportunity move? | Twelve-stage lifecycle grouped into discover, agree, deliver and operate; clickable timeline/flow with route filtering and fit/zoom/pan | Selected stage's owner, status, next gate and open-question count; open full detail drawer |
| Business paths: which route applies? | Four compact route lanes with shared start and existing infrastructure, software, consulting and combined milestones | Select a route to focus it; show source-supported bypasses, parallel work and unresolved gates without inventing approvals |
| People: who participates at each handoff? | Role/stage participation map with selectable customer, Austria, AI strategy, India, software partner and logistics/support lanes | Highlight an actor or stage; show actual recorded owners and documents; participation is not a legally approved RACI |
| Contracts: who signs, invoices and receives payment? | Separate contract and money lanes with clearly marked open checkpoints; use a model selector for KeyValue alternatives instead of chaining alternative models as sequential steps | Stage-linked documents, fee/credit questions and pending entity review; no automatic payment redirection |
| Delivery: where do goods go? | Two selectable shipment routes (Austria staging / direct customer) and a reverse-logistics/RMA lane | Export, customs, acceptance and risk questions remain open; software-only routes do not inherit physical shipping |
| Decisions: what still needs agreement? | Source-derived question queue filtered by stage/route/status, showing the existing recorded stage owner as context | Open the relevant stage to review/edit; do not imply that a stage owner is an assigned legal approver or that every question blocks execution |

Each panel carries a meaningful source/status label. Use confirmed, proposed and open domain states; reserve external Research labels for actual external research. A derived grouping or visualization is a presentation proposal, not a new business fact.

## Editing and data compatibility

- Preserve existing stage descriptions, subprocesses, roles, documents, financial/logistics text, notes and current JSON imports/exports.
- Add editing through a focused drawer: basics, subprocesses, documents/gates, commercial/logistics context and optional custom fields. Include add/rename/value/remove for custom fields, with clear save/cancel behavior.
- Existing exports must still import. New optional custom fields should use an explicitly documented additive extension; no silent migration, changed legal policy or forced field completion. Confirm the export/version strategy during implementation review before changing the data format.
- Keep editable source files in the repository. Provide a generated standalone offline HTML artifact if following the skill's single-file delivery pattern; avoid making a framework a prerequisite.
- Keep autosave browser-local, preserve export backups and expose actual save failure. Do not describe localStorage as shared collaboration or cloud persistence.

## Verification and release boundary

After sketch approval, implement on `design/phase2-operating-blueprint`; preserve the committed V0.3 checkpoint and original prototype reference. Test all views and details, editing/add/remove/cancel, persistence, valid/invalid JSON imports, backward compatibility, keyboard/Escape, filter/hash routing and responsive fit. Adapt the supplied QA to Windows if required, capturing and inspecting every view at 1440x900; document any intentional detail-pane scrolling.

Hosting remains undecided. The application is internal; do not copy the reference's public GitHub Pages deployment. Prepare an authenticated deployment plan separately, verify repository visibility immediately before any authorized push and review the exact result before publishing.

The reference skill requires: **"Sketch before code. Propose views → panels → visual per panel ... and get approval."** The owner approved this direction on 2026-12-04, noting that further feedback will follow seeing the app. V0.4 remains a local review preview, not an approved business SOP or publication authorization.
