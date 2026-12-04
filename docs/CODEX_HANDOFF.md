# GenesysLabs.ai — Codex project handoff v0.5

> **Business-first.** The customer-to-operations app is the deliverable. Git, Docker, CI/CD and hosting are parallel educational infrastructure.

## Current entry point — accepted tonal V0.5 (2026-12-04)

The V0.3 integration is checkpointed at `cd5ea46`; V0.5 application checkpoint is `22dce28`, documentation checkpoint `d9ad0a4`. After PUBLIC visibility was disclosed, the owner explicitly authorized publishing the release and a public sharing link. GitHub Pages uses `design/phase2-operating-blueprint` at the repository root; pushes to that branch deploy. No default-branch merge is implied. Follow `PROJECT_STATE.md` for verified deployment state and `DEPLOYMENT.md` for live edition paths.

Public Pages was verified built at `9b0bb5a` on 2026-12-04. The main URL serves tonal V0.5; `/classic.html` serves original V0.3, and both frozen green paths remain live. Nine public entry/runtime files matched the release; four live browser groups passed in addition to the 34 local groups. Application files are unchanged by the final publication notes.

Root `index.html` is generated: edit `src/shell.html`, `assets/styles.css`, `assets/workflow.css`, `src/app.js`, `src/workflow-ui.js` and data sources, then run `python scripts/build.py`. The supplied logo is retained in `assets/genesyslabs-logo.png`. `classic.html` keeps V0.3 usable through the unchanged runtime in `archive/v0.3`, with separate browser storage from V0.4. The default business data has not changed.

Latest refinement: stronger Lifecycle/Whole process buttons and grouped tools; contextual Exceptions in the existing stage pane with one map/detail selection; no duplicate route screen; wrapped subprocess Flow. Six main views remain. Business paths retains its explicit stage mappings. Old `#process` and `#overview/branches` links still work. Stage 05 options are alternatives; warranty/RMA and logistics escalation are conditional. Failure destinations remain proposed (§K), and participation is not formal RACI.

The build now generates tonal `index.html` and a `palette.html` compatibility redirect. V0.5 retains V0.4 JSON/storage compatibility. `assets/palette.css` centralizes semantic colors. Both `green-v04-features.html` and `v04-green.html` are frozen snapshots: never overwrite them. A single accessible pin toggle replaces the presentation-button pair and preserves stage/subprocess drafts. See `PREVIEW_EDITIONS.md`. Verification covers 15 regression + 12 workflow + 7 release groups. The reusable project design skill is `.github/skills/interactive-workflow-review/SKILL.md`; no personal skill/reference clone was modified. No new relationship view was added; the proposed People → Stages → Outputs/documents diagram needs owner discussion first.

Generate locally, let the owner review the actual app, refine, then perform only an authorized checkpoint/push. No public hosting or authenticated backend is configured. Keep Shared-Context independent and exclude unrelated untracked files from staging.

## First: read the repository's root `AGENTS.md`

It defines our shared-company vs project-specific memory hierarchy and the required adjacent local `Shared-Context` clone. After reading it, load `docs/OPERATING_MODEL.md`, `docs/PROJECT_STATE.md` and `docs/memory/DECISIONS.md`. If shared context isn't installed yet, mention that clearly and use the docs in this repository without silently guessing.

## The business goal

Create an internal editable, drill-down visualization of GenesysLabs.ai's full European customer journey, from lead first contact through NDA/due diligence, Austria and India technical discovery, paid assessment where appropriate, proposal and legal/commercial gating, infrastructure build or KeyValue software execution, shipping/installation, acceptance, support, renewal or exit.

A customer may choose infrastructure, software, consulting-only, or combined delivery. There must be **separate views** for customer journey, participants/owners, contracts, money and goods. Decisions, exceptions and rework must be representable; unapproved legal/commercial steps should be visibly provisional.

For all functional details and the 12 lifecycle stages, use `docs/OPERATING_MODEL.md` as authoritative.

## Current project state / directories

- Git clone: `E:\Experiments\GenesysLabs\Bus-Model` — **modify code here**.
- V0.3 HTML prototype (ZIP extraction): `E:\Experiments\GenesysLabs\Bus-Oper-Model` — inspect and merge as source; preserve it as reference until integration is verified.
- Shared context (new/proposed clone): `E:\Experiments\GenesysLabs\Shared-Context` — company knowledge only, not where application code belongs.
- Remote: `https://github.com/Genesyslabs-ai/GenesysLabs_Bus_Process.git` (private at the last verified check; recheck if publishing).
- Do not claim prototype is already committed to remote until you inspect the actual `main` branch and verify.

## Immediate task, if V0.3 not yet integrated

1. Check `git status`, `git remote -v`, current branch and existing files.
2. Read V0.3 prototype from local extracted folder; request permission if outside your workspace; do not invent source if access is denied.
3. Give the user a short proposed integration plan, preserving remote history and any existing scaffold.
4. Merge files into the Git clone; preserve five views, click/zoom/pan, editing, local save and JSON import/export, and backward compatibility.
5. Test via a simple local server (`python -m http.server 8000`), report actual outcomes and limits.
6. Update project state and session log. Show `git diff`/`git status`; request approval before committing or pushing.

## Later product priorities

- P0: Partner validation of business stages and route/exception logic; clear distinction of assumptions from policies.
- P1: Premium intuitive visual app UX without changing unapproved business logic.
- P2: Structured, versioned business-process data model, linked documents/roles/approvals, reliable import/export.
- P3: Secondary developer learning path — Git branches/PRs, Docker, CI, authenticated hosting. No forced React migration or Kubernetes.

## How to keep ChatGPT in sync

After a meaningful milestone, update `docs/PROJECT_STATE.md` and `docs/memory/SESSION_LOG.md`, then commit/push when approved. GitHub tracks committed source; ChatGPT can inspect it via its connected GitHub integration. It **cannot** infer local edits or see private Codex session history automatically. Project-specific updates stay local to this repo; cross-project update proposals go into `docs/memory/SHARED_CONTEXT_PROPOSALS.md` for founder approval.
