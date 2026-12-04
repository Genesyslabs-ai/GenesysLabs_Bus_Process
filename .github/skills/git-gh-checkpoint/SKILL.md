---
name: git-gh-checkpoint
description: Prepare and verify a local Git checkpoint or an authorized GitHub CLI push for an existing repository, including manual PowerShell commands and branch/remote verification. Use for checkpoint, commit, push or GitHub publication requests; installation alone does not authorize publication.
---

# Git and GitHub checkpoint

Adapted from the Git section of [MAC_Quickstart_Public.md](https://github.com/jeckorbi/agent-skills/blob/6e2158161e20c558ae5bd2ad5ae9af56b6f07434/docs/MAC_Quickstart_Public.md). Use the host shell: PowerShell on this workstation, zsh on macOS. The source guide's example accounts, paths and organization restrictions are examples, not permissions for this repository.

## Establish the target

Read applicable `AGENTS.md` and project state. Inspect branch, status, recent history and remote before giving commands or mutating Git:

```powershell
git status --short --branch
git branch --show-current
git log -5 --oneline
git remote -v
git diff --stat
git diff
```

Keep sibling repositories independent. Leave unrelated/untracked files untouched unless the user includes them in the checkpoint. An existing clone does not need `git init`, another origin or `gh repo create`.

## Authentication and current visibility

```powershell
gh --version
gh auth status
gh api user --jq .login
gh repo view OWNER/REPO --json nameWithOwner,visibility,url
```

Use the repository resolved from the actual origin, not a remembered default. Verify the signed-in account and actual visibility against the owner's approved audience. Internal material needs a private target unless the owner explicitly approves public publication after the visibility is disclosed. If CLI authentication is missing, let the user complete `gh auth login --hostname github.com --git-protocol https --web`; never print or store tokens in source. Explain `gh auth setup-git` before changing the user's existing credential configuration. A connected GitHub tool can verify metadata but does not log the CLI in.

If an installed CLI is absent from PATH, locate the installed executable and use its full path; refresh new-terminal PATH without replacing the existing entries. On Windows, the standard GitHub CLI installation is `C:\Program Files\GitHub CLI\gh.exe`.

## Reviewable checkpoint

Prefer an isolated feature branch for new work. Fetch before assessing remote divergence when network access is authorized. Do not silently rebase, merge or force-push to resolve a rejected push.

Stage explicit reviewed paths, then inspect the staged diff and file list. `git diff` omits untracked additions; review them too. Avoid `git add .` when unrelated or sensitive files are present.

```powershell
git add PATH1 PATH2
git diff --cached --stat
git diff --cached
```

For this project, the default is user-run commit/push commands after review. If the user asks for commands, generate them without executing the commit or push. Execute only the mutations explicitly authorized in the current scope; installing tools, writing code or approving a design is not approval to publish.

```powershell
git commit -m "Concrete change and purpose"
git push -u origin BRANCH
git status --short --branch
git log -1 --oneline
git ls-remote origin refs/heads/BRANCH
```

Verify the remote SHA against the local commit before claiming the checkpoint is published. Keep commands sequential and stop on failure. For GitHub CLI multiline bodies, write exact text to a temporary file and pass `--body-file`.

## Hosting is a separate action

Check whether the branch already has automatic hosting before pushing: a configured Pages source or deployment workflow can make a push deploy. Do not change visibility or enable GitHub Pages as a shortcut for an internal app. Use the user's approved host/audience and explicit deployment authorization. A private repository does not authenticate the hosted site.
