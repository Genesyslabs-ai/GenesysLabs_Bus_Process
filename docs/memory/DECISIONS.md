# Business Operating Blueprint — project-level decisions

Use this for **this application**. Company-wide decisions belong in a separate, approval-reviewed shared knowledge repository.

| Date | Decision / constraint | Status | Source / owner |
|---|---|---|---|
| 2026-11-22 | Target internal Genesys partners/team, no public workflow hosting | Confirmed pilot requirement | User |
| 2026-11-22 | Genesys Austria is default customer-facing contracting/invoicing entity for this **modeled pilot flow** | Confirmed pilot design; legal operations subject to review | User |
| 2026-11-22 | Support India→Austria→customer **and** India→customer direct shipping | Confirmed pilot requirement | User |
| 2026-11-22 | Model infrastructure, software/KeyValue, consulting-only and combined routes | Confirmed scope | User |
| 2026-11-22 | Begin standalone HTML/CSS/JS; React/TypeScript only if justified | Confirmed prototype direction | User |
| 2026-11-22 | GitHub versioned project; Codex for local development; Docker/CI later as learning tracks | Confirmed working approach | User |
| 2026-11-22 | Shared agent context architecture with sibling private repository | Proposed; not yet installed | User proposal and starter kit |
| 2026-12-04 | Keep the current app and Classic V0.3 usable at separate entry points in the same repository | Confirmed interface/versioning requirement | Owner feedback |
| 2026-12-04 | Restore a workflow canvas; add popup/pin detail mode, Flow/List subprocesses and whole-process expansion | Confirmed interface requirement | Owner feedback |
| 2026-12-04 | Expose existing route choices, conditional work and required failure/rework events visibly; exact rework/hold destinations remain proposed | Confirmed modeling scope; topology proposed for review | Owner feedback; OPERATING_MODEL.md §C/D/K |
| 2026-12-04 | Stage headers open process detail; actor-stage cells hold task context and working notes; use existing workstream colors and explicit note review status | Confirmed interface direction; no formal RACI or legal assignment | Owner feedback; OPERATING_MODEL.md §K |
| 2026-12-04 | Fold Whole process into Journey with shared route filters and all graph controls; expose existing lifecycle number/name mappings on business milestones; simplify contract/delivery heading hierarchy | Confirmed interface refinement; source stage mappings unchanged | Owner feedback; OPERATING_MODEL.md §K |
| 2026-12-04 | Preserve previous green V0.4, update features in green first, then offer a separate restrained tonal preview; contextual exceptions use one stage selection; subprocess flows wrap | Confirmed review direction; palette awaiting visual review | Owner feedback and color_palatte_suggstions.md |
| 2026-12-04 | Consider People → Stages → Outputs/documents relationships only after validating mappings and discussing value with owner | Follow-up proposal; no new view implemented or authorized | Owner request to discuss before new views |
| 2026-12-04 | Promote tonal V0.5 to main entry, archive updated green, simplify presentation to a pin toggle and prepare Git publication | Confirmed owner acceptance and publication authorization; no merge/deployment | Owner |
| 2026-12-04 | Origin currently reports PUBLIC; hold the internal release push until private-target requirements are resolved | Verified preflight finding; visibility change awaits owner decision | Authenticated gh repo view; jeckoaugustine / ADMIN |
| 2026-12-04 | Keep the repository PUBLIC and publish a public sharing link, with tonal V0.5 at index and old editions at separate paths | Confirmed owner authorization after visibility disclosure; supersedes the preceding hold for this release | Owner |

**Not yet decided:** final advance-payment recipient, consulting credit/refund mechanics, KeyValue contracting model, Incoterms/importer responsibility, SLAs/warranty specifics, legal entity structures. Preserve open state in app and `docs/OPERATING_MODEL.md`.
