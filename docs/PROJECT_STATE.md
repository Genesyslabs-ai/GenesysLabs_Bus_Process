# GenesysLabs Business Operating Blueprint — current project state

**Updated:** 2026-12-04. **Status:** Tonal V0.5 is publicly live and verified on GitHub Pages; Classic and both green archives remain usable. Owner explicitly authorized public sharing after visibility disclosure. Release branch pushed; no visibility change or default-branch merge. Local QA: 34 groups; live verification: 4 groups plus 9 exact runtime/entry checks.

## Project purpose and hierarchy

- **Main objective:** accurate editable visualization of the GenesysLabs.ai customer-to-operations business process, including branching infra, software/KeyValue, consulting and combined offerings.
- **Technical learning objective:** Git, VS Code Codex, Docker, CI/CD and private hosting (secondary).
- **Company context source:** independent sibling `E:\Experiments\GenesysLabs\Shared-Context` Git clone, verified readable. Company knowledge is referenced there, not copied here; no shared-context files were modified.
- **Project-specific business source of truth:** `docs/OPERATING_MODEL.md`.
- **Technical handoff:** `docs/CODEX_HANDOFF.md` and repository `AGENTS.md`.
- **Decisions / history:** `docs/memory/DECISIONS.md`, `SESSION_LOG.md`.

## Repository and local source

- Canonical GitHub: `https://github.com/Genesyslabs-ai/GenesysLabs_Bus_Process`
- Canonical local Git clone: `E:\Experiments\GenesysLabs\Bus-Model`
- Existing V0.3 source extracted from ZIP: `E:\Experiments\GenesysLabs\Bus-Oper-Model`
- Shared-company local clone remote: `https://github.com/Genesyslabs-ai/GenesysLabs_Shared_Context.git` (verified from local Git configuration; its live remote metadata was not queried).

## Verified V0.3 integration milestone (2026-11-22 history)

- Dedicated branch: `integration/v0.3-baseline`, created from local `main` at `209e7a97c78ccb241e45b5a5ea75f288e9877d70` (`Initial commit`). HEAD is unchanged; nothing is staged.
- Copied `index.html`, `assets/styles.css`, `src/app.js`, `src/blueprint-data.js`, `.editorconfig`, `.dockerignore`, `Dockerfile`, `compose.yaml` and `docs/preview-v03.png`. All nine match the original source byte-for-byte (SHA-256).
- Reconciled README and ignore rules; added a current local-development guide. Preserved the official operating specification, decision log and handoff rather than overwriting them with older prototype docs.
- Updated this state file and session log; added baseline verification and proposed follow-up tasks. `AGENTS.md` and the existing context/handoff docs were already untracked before integration and remain unstaged.
- Ran the same isolated headless Microsoft Edge suite against the original and integrated app using temporary Python loopback HTTP servers. All 22 grouped checks passed, including original-export import into the integrated copy. Details and limits: `BASELINE_VERIFICATION.md`.
- Browser tests covered five views, twelve stage inspectors, stage/subprocess editing, reload persistence, JSON roundtrip/rejection, reset, pan/zoom/focus and laptop rendering. No JavaScript runtime errors occurred; both copies logged an existing missing-resource 404 console warning.
- Hash manifests verified all 14 original prototype files and all 16 non-Git shared-context files remained untouched. The repositories remain independent; no submodule or nested repository was introduced.
- GitHub metadata for the exact `origin` repository reported **private** on 2026-11-22. Recheck immediately before any future authorized push; this observation does not authorize publishing.
- Docker was retained as optional source material and was not run. No CI, deployment, authentication or hosted service was configured. Test servers/browser contexts were closed; review artifacts are outside the application repository in `..\integration-review`.

## Active milestone

**M3 — Public V0.5 published, preserving old editions.**

| Field | Verified status |
|---|---|
| Branch and product checkpoint | `design/phase2-operating-blueprint`; local application commit `22dce28` from V0.3 baseline `cd5ea46`; a documentation/attribute checkpoint records this release |
| Git working tree status | Release branch pushed and remote SHA verified. Unrelated pre-existing untracked file remains excluded; only publication notes follow the release |
| App / data | V0.5 UI; original twelve default stage records and four route definitions unchanged; V0.3 core JSON accepted, V0.4 additive export schema retained |
| Local browser test | 34 grouped checks passed (15 regression + 12 workflow-feedback + 7 release); canonical tonal app at both desktop sizes, all stage flows, mouse/keyboard pin toggling with draft preservation, archives/alias/data guards, contrast and mobile checks; zero JavaScript page errors |
| Shared-Context clone present | Readable independent Git clone; original local modifications left untouched |
| Commit / merge / push / deploy | Product `22dce28`; published Pages release `9b0bb5a`; remote and successful deployed revision matched. No default-branch merge or visibility change |

## Phase 2 setup evidence (2026-12-04)

- Cloned public `jeckorbi/Enterprise_AI_Strategy_Analysis` into `E:\Experiments\RBI\Enterprise_AI_Strategy_Analysis` at `f23818310fbb0dd6cadfb3c46b4ff9780384a631`; reference remains unmodified.
- Cloned public `jeckorbi/agent-skills` into `E:\Experiments\RBI\agent-skills` at `6e2158161e20c558ae5bd2ad5ae9af56b6f07434`; `docs/MAC_Quickstart_Public.md` is inside this repo, not a separate repo. Reference remains unmodified.
- Installed `visual-html-briefing` in both `C:\Users\jecko\.copilot\skills` and `C:\Users\jecko\.codex\skills`. Codex copy removes only the unsupported Copilot `argument-hint` frontmatter field; instruction body and supporting resources retained. Available for discovery on the next turn.
- Added `.github/skills/git-gh-checkpoint/SKILL.md`, adapted to PowerShell/manual review and this project's private-publication boundary; installed matching personal copies for Copilot and Codex. It is versioned locally but not committed/pushed.
- Validated new Git skill and the adapted Codex design skill with the official skill validator using the existing `experiment_agents` Python environment. No extra validation dependency was installed.
- Installed official GitHub CLI 2.106.1 via `winget` and verified its version. `gh auth status` in the current execution context reports no login; user browser authentication is still needed before CLI-authenticated actions. Installing the CLI did not authenticate it.
- Updated `E:\Experiments\Experiments.code-workspace` terminal PATH to include the GitHub CLI alongside Docker, preserving existing PATH entries. Verified command resolution; new VS Code terminals receive the setting. This workspace file is outside both GenesysLabs repositories.
- Rendered and visually inspected all five reference-dashboard views at 1440x900 using isolated headless Edge: zero document overflow and zero JavaScript page errors. Inspection artifacts are outside the app repo in `E:\Experiments\RBI\.review`. This is reference inspection, not a new verification of unchanged V0.3.
- Created `docs/DESIGN_PHASE2.md`: proposed compact shell, five retained domain views plus source-derived decision desk, drawer editing/custom fields and compatibility/QA plan. The user-supplied skill requires sketch approval before UI implementation.
- Shared-Context and the original `Bus-Oper-Model` reference were not modified. No public-site settings or hosting resources were created.

## V0.4 implementation and verification (2026-12-04)

- Owner approved the design definitions, reported CLI authentication completed, supplied `D:\work\GenesysLabs\Genesys Green Centred.png`, and requested generate → owner review → refine → authorized push, with the old version archived. CLI identity/remote visibility will be reverified at publication time; no publishing was attempted now.
- Built six compact views: journey, routes, people/handoffs, contracts/money, delivery/support and source-derived open questions. Added search, filter chips, stage detail drawers, custom fields and reliable save/cancel for subprocess editing.
- Logo copied unchanged into `assets/genesyslabs-logo.png` (SHA-256 verified); its outer whitespace is cropped in SVG layout. No generated replacement or raster alteration.
- Snapshot `archive/v0.3` preserves the old entry point, CSS and JavaScript from checkpoint `cd5ea46`; verified against Git with only newline normalization allowed. Archive is linked from the new UI and remains unpushed alongside the new version.
- Original `src/blueprint-data.js` is unchanged. Contract/shipment diagrams remain visibly provisional. JSON exports identify V0.4 and preserve the core schema with optional `customFields`; details: `APP_VERSIONING.md`. Subsequent owner-feedback topology/annotation decisions are documented below and in operating model §K.
- New browser storage key is separate from V0.3. Verified legacy-edit restoration, no overwrite of legacy storage, and truthful storage-failure reporting with export recovery.
- Editable modular sources build a self-contained offline `index.html` using `python scripts/build.py`. No new runtime framework or service dependency.
- `python tests/verify_phase2.py` passed all 15 grouped checks, including old JSON import, V0.4 roundtrip, UI editing, all twelve stage drawers, subprocess/custom-field operations, route/contract/shipment selection, search, pagination, keyboard/Escape, pan/zoom and responsive checks. All twelve desktop view/size combinations had zero page/body overflow. Screenshots visually inspected. See `QA_PHASE2_REPORT.md`.
- Local loopback preview served HTTP 200 at `http://127.0.0.1:8764`; the in-app browser surface is unavailable, so the owner can open the URL in their browser or open standalone `index.html`. The temporary preview is retained for this review; stop it when review ends. No public hosting exists.
- Updated README, handoff/versioning/design notes, project state and session log. Nothing staged or committed. Shared-Context and the original external prototype remain untouched.

## Owner-feedback refinement (2026-12-04)

- Both editions are usable from the same repository: current `index.html` and `classic.html` (switcher around the unchanged V0.3 runtime). Separate branches are unnecessary for browsing both. They remain local, not deployed websites.
- Journey now has a dotted, connected pan/zoom canvas with descriptions. Full stage details can open as a popup or be pinned beside the canvas; unsaved drafts survive presentation switches. Stage questions appear in the detail view.
- Subprocess Flow/List modes share the same records. The four business-path options form a fork; warranty/RMA and logistics escalation are conditional activities rather than routine sequential steps. Whole-process explorer expands actual stage/subprocess records; global fit shows structure, with stage focus/zoom for reading.
- Branches & rework exposes source-required exception events. Exact return/hold destinations are labeled proposed; see `OPERATING_MODEL.md` §K. No legal, payment or partner policy was finalized.
- People headers display stage names and open full stage details. Actor-stage cells open contribution context and editable browser-local notes, including unmapped cells. Workstream colors use existing source groups; optional note review colors do not imply an approved RACI. Contracts/money and delivery tile subtexts are visible again. Business paths remain intact.
- Added optional `roleContributions` and subprocess `flowKind` metadata without modifying default stage records. Compatibility and preferences are documented in `APP_VERSIONING.md`.
- All 15 regression and 10 focused checks passed. Verified expanded maps, edited sequence geometry, choice/conditional semantics, draft preservation, note validation/JSON roundtrip, both versions and responsive fit. Updated source/build documentation and preview. Docker packaging includes both editions but was not executed.
- Shared-Context and the external V0.3 source remain independent and untouched. No staging, commit, merge, push or deployment; fresh CLI identity/origin/privacy checks remain required before an authorized push.

## Journey consolidation and route relationships (2026-12-04)

- Removed the separate Process explorer navigation item after verifying it used the same stage editor. Whole process is now a Journey mode with shared Infrastructure/Software/Consulting/Combined filters and all expansion, collapse, stage-focus and exception controls. Child nodes/edges reflect route highlighting. Old `#process` bookmarks work; mode URLs and browser history are supported.
- Business paths retains its four routes and original milestone-to-stage IDs. Every tile now shows the lifecycle number/name, linked to a shared 12-stage strip. Hover/keyboard focus traces matching milestones; selecting a stage keeps the trace, including on touch. This draws on the ACE reference's linked routing visual without adding unrelated data or another lifecycle.
- Contract/delivery tiles have one green entity heading, a white action and supporting context; removed the redundant uppercase category label. All existing content remains in source.
- Verified six desktop views at both target sizes, all four Whole process filters plus All routes, graph controls, mode history/legacy links, relational highlighting, all contract/shipment alternatives, touch and the existing edit/data compatibility suite. Latest results: 15 regression + 12 focused groups. No default business-record changes, staging, commits, pushes or deployment.

## Contextual exceptions, flow fit and palette comparison (2026-12-04)

- Preserved the exact previous green app as `v04-green.html` (checksum in `PREVIEW_EDITIONS.md`). Green `index.html` has the new features; separate `palette.html` adds only the V0.5 tonal presentation. A header chooser switches editions. Classic remains usable.
- Lifecycle/Whole process buttons are grouped and visually stronger; route filters have clear button/selection states. Whole process tools sit together on the right, wrapping at narrower widths.
- Removed the duplicative Branches & rework route screen. Exceptions now open in the existing stage pane beside the lifecycle or expanded map. One stage selection controls the map, heading and exception context. No mapped cases is shown truthfully; return destinations highlight their stage without replacing the source context. Existing proposed routes remain proposals.
- Subprocess Flow wraps into two-column connected rows; all twelve stage flows fit the pane width in both editions. Choice forks and conditional RMA/logistics handling remain separate.
- Tonal tokens follow the owner's palette brief: green brand/foundation retained; violet software, blue consulting/contracts/information, teal combined/delivery, amber holds/decisions and rose rework. Both entries have identical scripts and V0.4 JSON/storage compatibility. Saved records are shared on the same origin; unsaved form switching is guarded.
- Verified 15 regression + 12 workflow + 6 feature/palette groups, including 24 default edition/view/size combinations, all stage flows, exception synchronization, shared saved edits, draft guards, offline entries, touch and all six accent/surface contrast pairs above 4.5:1. Evidence: `..\integration-review\feature-palette` and workflow-feedback results. Docker packaging updated, not executed.
- Proposed People → Stages → Outputs/documents relationships for later validation/discussion; no new main view added. Original default data, the external prototype and Shared-Context remain untouched. No staging, commit, push or deployment.

## Accepted V0.5 release and publication preflight (2026-12-04)

- Owner accepted the tonal palette, requested green archival, a pin-symbol toggle, updated project/general design knowledge and Git publication.
- `index.html` is now the tonal V0.5 main entry. `palette.html` preserves the old preview URL by redirecting with query/hash intact. Updated green is frozen as `green-v04-features.html`; earlier green `v04-green.html` and Classic remain untouched. Checksums: `PREVIEW_EDITIONS.md`.
- One accessible pin-icon toggle replaces the Popup/Pin pair and long inspector text button. Pressed state, action tooltip and keyboard activation are verified; stage and subprocess drafts survive presentation switches.
- Added `.github/skills/interactive-workflow-review/SKILL.md` as reusable general guidance linked from `AGENTS.md`. Personal/global skills and the public reference clones were not modified. Frontmatter was structurally checked; the bundled validator could not run because PyYAML is absent in this Python environment.
- All 34 grouped browser checks passed. Current results: `..\integration-review\release-v05\results.json` and `regression\results.json`, plus workflow-feedback results. Canonical app, both archives, Classic and offline alias work; default business records remain unchanged. Docker packaging is updated but untested.
- **Actual origin:** `https://github.com/Genesyslabs-ai/GenesysLabs_Bus_Process.git`. Fresh authenticated GitHub CLI verification returned **PUBLIC**, account `jeckoaugustine`, permission ADMIN, default branch `main`. This supersedes the older private observation. Do not push this internal release until the private-publication requirement is resolved; changing visibility needs an explicit owner decision.
- Release target remains `design/phase2-operating-blueprint`; no default-branch merge or website deployment. Shared-Context and the external prototype are unchanged; the unrelated untracked file is excluded.
- **Local product checkpoint:** `22dce28` — `Promote tonal V0.5 blueprint with contextual workflows and pin toggle`. The subsequent documentation/attribute checkpoint records this product SHA and declares the frozen CRLF snapshots correctly for Git whitespace checks; runtime files and their checksums remain unchanged.

## Explicit public-sharing authorization (2026-12-04)

- After being informed that origin is PUBLIC, the owner requested publishing a public link for the team, with V0.5 at the main index and old editions at separate links. This supersedes the preceding hold for this release. Repository visibility stays PUBLIC; no public/private conversion is requested.
- Fresh preflight verified `jeckoaugustine`, ADMIN, exact origin `Genesyslabs-ai/GenesysLabs_Bus_Process`. Existing Pages is already PUBLIC and built from `integration/v0.3-baseline`, root path, HTTPS enforced. The approved release will update its source to `design/phase2-operating-blueprint` without merging `main`.
- Main and edition paths are in `DEPLOYMENT.md`. The app remains browser-local for edits; a public URL does not create shared persistence or authentication. Shared-Context is not being published or modified.
- Remote refs were fetched before publication. `origin/main` is `b49ee34` (the existing V0.3 baseline merge); the release branch preserves its own history. No force push or default-branch change.

## Verified public publication (2026-12-04)

- **Source:** `design/phase2-operating-blueprint` pushed to the existing PUBLIC origin. Remote release SHA and successful Pages build both matched `9b0bb5a96eeb22e3d5a627753cf3ebca33bcdb12` (`Authorize public Pages release with main and archived edition links`). Application content remains product checkpoint `22dce28`; subsequent documentation-only pushes do not change app bytes.
- **Hosting:** existing Pages source changed from `integration/v0.3-baseline` to release branch root. Requested build completed with `status: built`, no build error. PUBLIC site, HTTPS enforced, no custom domain. No default-branch merge or repository visibility change.
- **Main:** <https://genesyslabs-ai.github.io/GenesysLabs_Bus_Process/> — accepted tonal V0.5 at `index.html`.
- **Classic:** <https://genesyslabs-ai.github.io/GenesysLabs_Bus_Process/classic.html> — original V0.3 with a link back to current.
- **Green:** `green-v04-features.html` and `v04-green.html` remain usable. Former `palette.html` redirects to the main entry and preserves the requested Journey mode.
- **Live QA:** all 9 fetched entry/runtime files returned HTTP 200 and matched committed content; frozen green snapshots matched byte-for-byte. Four live browser groups passed: correct V0.5/export schema; pin/keyboard/draft handling and 51-step expansion/filtering; Classic/green/redirect navigation; no failed script/style/image requests or JavaScript errors. Main and Classic screenshots visually inspected.
- Evidence: `..\integration-review\publication\live-results.json`, `live-main-v05.png`, `live-classic-v03.png`. Disposable browser contexts only; no owner browser data or server-side model changes. Existing local QA remains 34 passing groups.
- Shared-Context and the external prototype are unchanged. Public hosting serves the bundled model; team edits remain separate browser-local drafts. Re-export important local drafts before changing origin.

## Next milestones after verified publication

1. Team reviews the published model and validates the infrastructure/software journeys, roles and unresolved gates; avoid treating it as an approved SOP.
2. Maintain local-build, owner-review, authorized-push workflow for subsequent changes; the configured release branch deploys on push. Keep all archive paths and exclude unrelated files.
3. Validate an infrastructure path and a KeyValue-only path end-to-end with Joice/Jecko/Arshad. Preserve unresolved commercial/legal gates.
4. Verify historical V0.2 JSON compatibility when a representative export is available; existing V0.3 roundtrip evidence remains in `BASELINE_VERIFICATION.md`.
5. Decide the private hosting/access model separately after local app review. Do not copy the public reference's GitHub Pages deployment.

## Update protocol

After substantive work, record actual commit/branch, files changed, verified tests, open questions, next product milestone, next infrastructure-learning milestone, and whether changes are local or pushed. Add a concise dated entry to `docs/memory/SESSION_LOG.md`. Propose cross-project facts via `SHARED_CONTEXT_PROPOSALS.md` rather than mutating the company knowledge repository without approval.

## Re-entry prompt for ChatGPT

> Review the latest pushed `Genesyslabs-ai/GenesysLabs_Bus_Process` repository, especially `docs/PROJECT_STATE.md`, `docs/OPERATING_MODEL.md`, and `docs/memory/SESSION_LOG.md`. Summarize the last verified milestone, current business-process gaps, and next priority. Check the latest shared context repo too if installed/connected; do not assume the two repos are synchronized.
