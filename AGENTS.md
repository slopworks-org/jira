# jira

Check: `bun run check`

## Invariants

- **Pure, stateless transport:** zero runtime dependencies; no module-level state, filesystem, or env access in library sources. Persistence and config belong to the caller — pass state as parameters rather than adding ambient state.
- **Generic fixtures:** `PROJ-*` keys, English statuses, invented summaries; never real Jira tracker data.

## Definition of done

- **English only** across code, comments, docs, commits, issues, and PRs (except localization).
- **Branching & PRs:** never commit to `main` or merge locally; branch off `origin/main` as `<type>/<short-task>` (`fix/`, `feat/`, `refactor/`, `chore/`), one cohesive change per PR, squash-merge on GitHub.
- **PR title & commits:** conventional commit with a required scope (enforced by `.github/workflows/pr-title.yml`; add new scopes there) and zero AI attribution in commits, PR title, or PR body.
- **Before opening:** `bun run check` green, then open the PR and report its URL.
