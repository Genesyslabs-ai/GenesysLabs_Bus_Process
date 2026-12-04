# Business Operating Blueprint — concise session log

## 2026-12-04 — V0.5 publicly published and verified

- **Git:** release `9b0bb5a` pushed on `design/phase2-operating-blueprint`; remote SHA verified. No default-branch merge, force push or visibility change.
- **Pages:** existing public site source changed from baseline to release branch root; requested build succeeded at the same SHA, HTTPS enforced.
- **Links:** main `https://genesyslabs-ai.github.io/GenesysLabs_Bus_Process/`; original `/classic.html`; both frozen green paths and `/palette.html` compatibility redirect work.
- **Live QA:** 9 public entry/runtime files HTTP 200 and matching Git content, 4 browser groups passed; pin/drafts, 51-step expansion/filtering, JSON export, Classic/green/redirect navigation. No failed assets or JavaScript errors; screenshots inspected. Local QA remains 34 groups.
- **State:** public site serves bundled model, edits remain browser-local. Evidence in `..\integration-review\publication`. Publication notes are a subsequent docs-only checkpoint; application bytes remain unchanged.
- **Next:** team model review and explicit decisions on open gates. Shared-Context/original prototype unchanged; unrelated file excluded.

## 2026-12-04 — Public Git/Pages sharing explicitly authorized

- **Owner:** after PUBLIC visibility disclosure, requested a public link for the team, with tonal V0.5 at the main index and old editions at separate paths. This resolves the prior private-target hold for this release.
- **Preflight:** authenticated `jeckoaugustine` / ADMIN; origin remains PUBLIC. Existing Pages already serves V0.3 from `integration/v0.3-baseline`, HTTPS enforced.
- **Release plan:** push `design/phase2-operating-blueprint` and select it as the existing Pages root source; preserve Classic and both green files. No default-branch merge or visibility change.
- **Docs:** updated audience authorization, deployment paths and future publish workflow; added `.nojekyll` for static serving. Browser edits remain local; Shared-Context stays independent.
- **Next:** verify remote SHA, Pages build revision, public entry points and live app/Classic interactions, then record the deployed checkpoint.

## 2026-12-04 — Tonal V0.5 accepted; publication visibility hold

- **Owner:** accepted tonal as main, green archival, compact pin control, updated docs/design lessons and Git publication. No merge or hosting request.
- **App:** tonal now `index.html`; `palette.html` redirects with query/hash. Updated green is frozen in `green-v04-features.html`; earlier green and Classic preserved by checksum.
- **Pin:** one accessible SVG toggle replaces paired/text controls; mouse/keyboard state and preservation of stage/subprocess drafts verified.
- **Knowledge:** added reusable project `interactive-workflow-review` skill and linked it from AGENTS. No personal/global skill or public-reference modifications; frontmatter checked structurally (bundled validator lacks PyYAML).
- **QA:** 15 regression + 12 workflow + 7 release groups passed; zero JavaScript errors. Default records unchanged. Docker packaged but untested.
- **Preflight:** CLI `jeckoaugustine`, ADMIN; exact origin reports PUBLIC, superseding historical private evidence. Push held for an explicit private-target decision; no visibility change or deployment.
- **Git:** release prepared on `design/phase2-operating-blueprint` from `cd5ea46`; unrelated untracked file excluded. Product checkpoint is recorded in PROJECT_STATE after creation. Shared-Context remains independent/unchanged.
- **Checkpoint:** product committed locally as `22dce28`; a follow-up documentation/attribute commit records it and preserves the frozen CRLF snapshots without false whitespace warnings. No push to the PUBLIC origin.

## 2026-12-04 — Feature update first, separate tonal preview

- **Preserved:** exact previous green app in `v04-green.html`; Classic/source defaults unchanged. Generated green feature update and separate `palette.html`; header edition chooser works on desktop/mobile.
- **Features:** grouped map buttons and Whole process tools; contextual Exceptions alongside the lifecycle with one stage selection; removed duplicated route screen; subprocess Flow wraps with connected rows.
- **Palette:** restrained reusable semantic tokens from the owner's brief; green remains the foundation. V0.5 badge is visual only, with identical scripts and shared V0.4 saved data; unsaved switching guarded.
- **QA:** 15 regression + 12 workflow + 6 feature/palette groups passed; both editions' desktop layouts, all stage flow widths, exception sync, edit/storage/JSON compatibility, shared edits, touch and token contrast verified; zero JavaScript page errors.
- **Proposal only:** People → Stages → Outputs/documents relation map may add value after validating links; no new view added or authorized.
- **Boundary:** branch `design/phase2-operating-blueprint`, HEAD `cd5ea46`; all changes local/unstaged. Docker packaging updated but untested. No commit/push/deploy or Shared-Context changes. Owner comparison is next.

## 2026-12-04 — Journey modes and visible route relationships

- **Journey:** Whole process now lives inside Journey; removed duplicate navigation, retained graph controls, shared route highlighting, draft preservation and legacy `#process` access. Back/forward restores the mode.
- **Business paths:** each existing route milestone displays its lifecycle number/name. A shared 12-stage strip traces mappings by hover, keyboard focus or persistent selection/touch; source mappings unchanged.
- **Tiles:** removed redundant category headings; entity names are green, actions white, context retained across every commercial/shipment alternative.
- **QA:** 15 regression + 12 focused groups passed, including desktop fit, all Whole process filters, history/legacy access, mapping interactions, touch and edit/JSON compatibility; zero JavaScript page errors. Updated docs and review diff.
- **Boundary:** still `design/phase2-operating-blueprint` at `cd5ea46`; all changes local/unstaged. Classic/source defaults and Shared-Context unchanged. No commit/push/deploy; owner preview remains the next step.

## 2026-12-04 — Owner-feedback workflow refinement

- **Versioning:** current `index.html` plus `classic.html` keep both editions usable locally; original V0.3 runtime and external reference remain unchanged.
- **Journey:** dotted canvas, descriptions, popup/pinned full detail with draft preservation, Flow/List subprocesses, whole-process explorer and explicit route forks/conditional activities.
- **Modeling:** source-required failures/rework are visible; exact return/hold destinations remain labeled proposals, recorded in operating model §K and the decision log.
- **People/content:** named stage headers open process detail; cells show actor-specific work and editable notes. Existing workstream colors and note-review state avoid invented RACI. Commercial/delivery subtexts restored; Business paths preserved.
- **QA:** 15 regression + 10 focused groups passed, including compatibility, draft preservation, conditional-step rename, expanded-map geometry, note JSON validation and both editions; zero JavaScript page errors. Screenshots visually inspected.
- **Boundary:** branch `design/phase2-operating-blueprint`, HEAD `cd5ea46`; all changes local/unstaged. No commit/push/deploy. Docker packaging updated but untested. Shared-Context untouched.
- **Next:** owner reviews actual preview, then refinements or an explicitly authorized checkpoint with fresh CLI/origin/privacy verification.

## 2026-12-04 — V0.4 local preview ready for review

- **Owner direction:** design approved, supplied logo, CLI authentication reported complete; generate → actual owner review → refine → authorized push. No new commit, merge, push or deployment.
- **App:** six fitted views, real logo, drawer editing, custom fields, search/filters and source-derived question queue. Original default stage/route data and business specification unchanged.
- **Compatibility:** V0.3 runtime snapshot in `archive/v0.3`; V0.4 storage is separate with read-only legacy restoration; V0.3 JSON imports and V0.4 optional custom fields verified/documented.
- **Build:** modular editable sources generate self-contained offline `index.html` via `python scripts/build.py`; no framework/runtime dependency added.
- **QA:** 15 grouped browser checks passed, twelve desktop view/size combinations had zero document/body overflow; editing/cancel/persistence/JSON, keyboard and mobile/tablet checks passed. Storage-quota recovery and legacy restoration tested; zero JS page errors.
- **Preview:** loopback HTTP 200 at `http://127.0.0.1:8764`; embedded browser unavailable, use owner's browser or standalone file. Preview retained for review; artifacts in `..\integration-review\phase2`.
- **Next:** owner feedback on actual app, then scoped checkpoint/push after authorization and fresh identity/privacy checks. Shared-Context, external original prototype and unrelated untracked file left untouched.

## 2026-12-04 — M2 setup and Phase 2 design sketch

- **Goal:** visual redesign from the user's dashboard/skill references, with compact button-driven navigation, drawer editing and preserved business content; publication remains separately authorized.
- **Git:** created `design/phase2-operating-blueprint` from V0.3 checkpoint `cd5ea46`; unrelated pre-existing untracked file left untouched. No new commit/merge/push.
- **References:** cloned both public repos under `E:\Experiments\RBI`; Mac quickstart is inside `agent-skills/docs`. Neither reference repo was edited.
- **Skills:** installed `visual-html-briefing` and new PowerShell-oriented `git-gh-checkpoint` for Copilot/Codex; new Git skill is also in `.github/skills`. Validated Codex skill frontmatter; only the Codex design copy omits the Copilot-only argument hint.
- **Tools:** installed GitHub CLI 2.106.1; workspace terminal PATH verified. Current CLI auth check reports no login; user browser sign-in remains pending.
- **Evidence:** rendered/inspected all five reference views at 1440x900; zero document overflow or JS page errors. Artifacts live in `E:\Experiments\RBI\.review`.
- **Next:** review `../DESIGN_PHASE2.md` before UI code, as the user-supplied design skill explicitly requires sketch approval. V0.3 app/data, Shared-Context and original reference folder remain unchanged.

## 2026-11-22 — M1 local V0.3 baseline integration

- **Scope:** user-approved baseline only; no business workflow, UI or data-format changes. No commit, merge, push or deployment authorized/performed.
- **Git:** `integration/v0.3-baseline` from `main` at `209e7a97c78ccb241e45b5a5ea75f288e9877d70`; HEAD unchanged, nothing staged. Existing untracked instructions/domain docs preserved.
- **Integration:** nine app/support files copied byte-for-byte; README/ignore rules reconciled, current development guide and follow-up list added.
- **Tests:** 22 grouped checks passed against original and integrated copies in isolated headless Edge 157.0.4341.60, including five views, editing, persistence, JSON roundtrip/cross-copy import, pan/zoom/focus and laptop render; no JavaScript runtime errors. Existing 404 console warning recorded.
- **Preservation:** all 14 reference files and 16 non-Git Shared-Context files unchanged by SHA-256 manifests; independent repos retained, no company-context copy.
- **Remote:** exact application `origin` reported private via GitHub metadata on 2026-11-22; recheck before any future authorized push.
- **Limits:** historical V0.2 export not supplied; Docker/CI/hosting not tested or configured. Existing importer and view-model gaps remain follow-up proposals.
- **Next:** review full local diff and evidence, then partner validation of infrastructure and software journeys. See `../PROJECT_STATE.md` and `../BASELINE_VERIFICATION.md`; raw results/screenshots/harness are in `..\integration-review` beside the repo.

## 2026-11-22 — Context architecture handoff (V0.5)

- **Business:** Preserve customer-to-operations alpha, 12-stage flow and four routes. Contracting entity vs payment vs logistics remain separate.
- **Technical:** V0.3 static prototype available in old extracted folder; official Git clone in `Bus-Model`. Git integration not yet verified.
- **Knowledge:** designed sibling private shared-context repo + root per-project `AGENTS.md`; files prepared but not installed/committed.
- **Next:** Verify repo and sibling folder, integrate V0.3 and project docs, local browser test, update state and request Git push approval.

Subsequent entries should be short (5–10 lines), dated, refer to commit SHA if available, distinguish tests from assumptions, and link to `PROJECT_STATE.md` for current status. Do not paste full chat transcripts.
