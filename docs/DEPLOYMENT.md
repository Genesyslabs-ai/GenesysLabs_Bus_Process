# Public GitHub Pages and local development

## Approved publication

On 2026-12-04 the owner explicitly authorized PUBLIC Git publication and a public sharing link after repository visibility was disclosed. This supersedes the earlier private-only hold for the bundled workshop model. Repository visibility is not being changed. Actual deployed commit/build verification is recorded in PROJECT_STATE.md.

**Verified live:** Pages build completed successfully at release `9b0bb5a` on 2026-12-04. Main, Classic, both green snapshots and compatibility redirect were checked in an isolated browser. All 9 entry/runtime fetches matched the committed release; no failed runtime assets or JavaScript errors. See `..\integration-review\publication\live-results.json` for local evidence.

The existing GitHub Pages site uses branch publishing (legacy/static mode), HTTPS enforced, no custom domain. The approved release source is the root of `design/phase2-operating-blueprint`; it replaces the previous `integration/v0.3-baseline` Pages source without merging into Git `main`.

## Shareable edition paths

- Main tonal V0.5: <https://genesyslabs-ai.github.io/GenesysLabs_Bus_Process/>
- Original Classic V0.3, with a link back: <https://genesyslabs-ai.github.io/GenesysLabs_Bus_Process/classic.html>
- Archived green feature update: <https://genesyslabs-ai.github.io/GenesysLabs_Bus_Process/green-v04-features.html>
- Earlier frozen green V0.4: <https://genesyslabs-ai.github.io/GenesysLabs_Bus_Process/v04-green.html>
- Former preview `/palette.html` redirects to the main entry, preserving query/hash.

These paths share one site; separate branches are unnecessary for accessing the editions. The archive files and checksums are documented in PREVIEW_EDITIONS.md. `.nojekyll` keeps this standalone HTML application in static publishing mode.

## Future release workflow

1. Edit and build locally with `python scripts/build.py`; never regenerate the frozen green archives.
2. Verify relevant app behavior and have the owner review the actual result.
3. Check Git status, explicit file list, origin, signed-in account and approved visibility. Preserve unrelated files and keep Shared-Context independent.
4. Commit and push only after authorization. A push to the configured Pages branch updates the public site after its build; local editing alone does not publish.
5. Check Pages build status/revision and verify the main and archive URLs before reporting success. Do not silently force-push, merge the default branch or change visibility.

The public site has no authentication or shared backend. Each person receives the bundled default model; edits are stored in that person's browser/profile/origin. Export/import JSON to exchange reviewed changes. Local preview and public hosting use different origins, so export valuable local drafts before changing origin. Public sharing does not authorize uploading confidential future customer data or the separate company knowledge repository.

## Local preview

```powershell
Set-Location E:\Experiments\GenesysLabs\Bus-Model
python -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000>. No package installation, framework or container is required. Stop with Ctrl+C. The active review session may use port 8764 instead.

## Supporting learning track

Docker packaging includes all edition entries and archives but build/runtime was not tested. No custom CI workflow or backend is needed for this Pages release; GitHub runs its built-in Pages build/deployment. Docker and authenticated hosting remain optional later work after the business app review loop. A private repository would not by itself authenticate a hosted site.
