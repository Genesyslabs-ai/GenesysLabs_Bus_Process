# GenesysLabs Business Operating Blueprint — Codex instructions

**Primary goal:** design and implement an accurate, richly interactive internal visualization of the GenesysLabs.ai customer-to-operations business model. **Secondary goals:** learn Git, Docker, CI/CD and secure hosting. Do not let tooling work displace business process quality.

## Context-loading protocol (at the start of each new session)

1. **Shared company context** is in the sibling private Git clone `..\Shared-Context` (expected on this Windows workstation at `E:\Experiments\GenesysLabs\Shared-Context`). Verify that it exists and is accessible. Read **`..\Shared-Context\context\COMPANY_CORE.md`**, then selectively `PARTNERS_ECOSYSTEM.md`, `COMMERCIAL_AND_DELIVERY.md`, or `PORTFOLIO_AND_TECHNOLOGY.md` if the task requires them. Don't load the 36KB historical master unless relevant.
2. **Project-specific requirements:** read `docs/OPERATING_MODEL.md` (business specification) and `docs/memory/DECISIONS.md` (domain decisions).
3. **Latest state:** read `docs/PROJECT_STATE.md` and check `git status`, current branch and recent commits before editing.
4. **Engineering handoff:** `docs/CODEX_HANDOFF.md` for app integration, tests, and secondary technology learning.
5. If sibling context cannot be read due to sandbox/workspace permission, **say so explicitly** and request permission for that folder. Never pretend to know the latest shared-context version.

## Scope rules

- Brand spelling: **GenesysLabs.ai**. India engineering and Austria commercial/relationship management are separate actors. KeyValue is a prospective software partner; contract model not finalized.
- Preserve distinctions among **confirmed / working assumption / proposed / exploratory / open question**.
- Keep process roles, contractual entities, payment recipients and logistics routes separate; no implied automatic payment redirect or legal compliance claim.
- Preserve V0.3 app behavior and JSON compatibility unless an approved migration is specified.
- Changes to business processes must update `docs/OPERATING_MODEL.md` and their decision records, not only UI labels.
- Keep PII, account numbers, credentials, confidential customer details, legal docs and secrets out of commits.
- Codex should propose a concise change plan; after approved work, report actual tests and update `docs/PROJECT_STATE.md` and `docs/memory/SESSION_LOG.md`.
- Suggest company-wide knowledge updates via `docs/memory/SHARED_CONTEXT_PROPOSALS.md` instead of directly editing `..\Shared-Context`.
- Do not push/deploy or claim a task was tested unless actually verified and authorized.

## Current paths

- This canonical Git clone: `E:\Experiments\GenesysLabs\Bus-Model`
- Earlier V0.3 prototype ZIP extraction: `E:\Experiments\GenesysLabs\Bus-Oper-Model` (reference, not Git clone)
- Shared knowledge clone (new/proposed): `E:\Experiments\GenesysLabs\Shared-Context`
- GitHub: `https://github.com/Genesyslabs-ai/GenesysLabs_Bus_Process.git` — PUBLIC, freshly verified 2026-12-04. After being informed, the owner explicitly authorized public Git publication and GitHub Pages sharing. This supersedes the earlier private-only hold for the bundled workshop model; it does not authorize publishing future customer-sensitive additions or Shared-Context.

## Owner hierarchy

A founder's current explicit instruction supersedes older handoff docs. For content conflicts, use current confirmed owner decisions; project `OPERATING_MODEL.md` for process detail, shared context for general company facts, and `PROJECT_STATE.md` only for recent progress. Ask rather than silently resolve material legal/commercial conflicts.

## Phase 2 design and Git guidance

- For visual redesigns, use the user-supplied `visual-html-briefing` skill installed in `~/.copilot/skills/visual-html-briefing` and `~/.codex/skills/visual-html-briefing`. The reference clone is `E:\Experiments\RBI\agent-skills`; the visual reference is `E:\Experiments\RBI\Enterprise_AI_Strategy_Analysis`. Reference layout principles, not unrelated banking content or branding.
- Read `docs/DESIGN_PHASE2.md` for the proposed layout and its approval status before UI implementation. Preserve domain status semantics (`confirmed`, `proposed`, `open`, review states); do not mechanically relabel confirmed internal decisions as external research.
- Use `.github/skills/git-gh-checkpoint/SKILL.md` for reviewed Git checkpoints and manual PowerShell instructions. User-run commits/pushes remain the default unless separately authorized. Verify actual origin, account and visibility against the approved audience. The owner authorized this public release and Pages deployment; no default-branch merge is implied.
- GitHub Pages serves the root of `design/phase2-operating-blueprint`; a push to that branch updates the public site after a successful Pages build. Follow `docs/DEPLOYMENT.md`. Local edits still require review before a future push. Current `index.html` is the main app; Classic and both green archives stay at separate paths.
- Durable Git/design guidance belongs in these versioned project files and installed skills. Do not claim inaccessible hidden memory has been updated. Keep Shared-Context independent.
- Owner's release pipeline: generate a local version, owner reviews the actual app, refine, then commit/push only when authorized. Preserve the prior runtime under `archive/` with the reviewed replacement; never archive browser-held edits as if they were source. See `docs/APP_VERSIONING.md`.
- Root `index.html` is generated by `python scripts/build.py`; edit the modular sources rather than patching generated output. The supplied logo is `assets/genesyslabs-logo.png`, retained unmodified and cropped in layout.
- The accepted tonal V0.5 is generated at `index.html`, with `assets/palette.css`. `palette.html` is a compatibility redirect. `green-v04-features.html` and `v04-green.html` are frozen green snapshots; never regenerate or overwrite them. See `docs/PREVIEW_EDITIONS.md`. V0.4 JSON/storage compatibility remains; the UI badge is not a schema migration. No new relationship view is authorized without owner discussion.
- For iterative workflow UI reviews, also use the reusable project skill `.github/skills/interactive-workflow-review/SKILL.md`. It records general lessons about selection, aliases, modes, edit transactions, fitting flows and semantic palette comparisons; it does not change installed personal skills or public reference repositories.
