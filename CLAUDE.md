# jira

## Commands

```sh
bun install         # also installs the lefthook pre-commit hook
bun run check       # the gate: typecheck, lint, format:check, knip, test
bun test            # runs against a real local HTTP server, no creds
bun run typecheck   # tsc --noEmit, covers the tests too
bun run format      # prettier --write
bun run build       # tsc -p tsconfig.build.json → dist/
```

## Definition of done

- **Everything in the repo is written in English** — code, comments, docs, commit messages, issues and PRs (title and body), whatever language the task was discussed in. The only exception is localization: translations into other languages.
- **Branching:** once the repo is on GitHub (`origin` remote exists), never commit to `main` or merge locally — start each task on a fresh branch off `origin/main` named `<type>/<short-task>` (`fix/`, `feat/`, `refactor/`, `chore/`) and squash-merge on GitHub. Before the repo is on GitHub, commit straight to `main`, one logical conventional commit at a time.
- **One cohesive change = one branch = one PR.** Ship a complete feature in one PR rather than splitting by line count, but keep unrelated refactors or separate tasks in separate PRs.
- **PR title is the squash commit subject:** conventional commit with a required scope, enforced by `.github/workflows/pr-title.yml` (`feat`, `fix`, `refactor`, `chore`, `docs`, `test`, `ci`, `perf`, `revert`; lowercase imperative subject, no trailing period). Add new module scopes to that workflow. The body follows the PR template and describes this PR alone.
- **No AI attribution.** No `Assisted-by:` / `Co-Authored-By: <LLM>` trailers, no agent author/committer identities, and no "Generated with …" lines in PRs or commits.
- **Before opening:** `bun run check` green, then open the PR and report its URL.

## Architecture

`index.ts` is the public barrel. `src/` holds single-purpose modules:

- `client.ts` — `JiraClient` (`login`, `getIssue`, `getJson`, `request`) and the `JiraSession` type.
- `cookie.ts` — `extractJsessionid` from `Set-Cookie`.
- `url.ts` — URL joining and issue-path helpers.
- `issue.ts` — `parseIssue` (raw Jira JSON → `JiraIssue`).
- `errors.ts` — `JiraError`, `JiraAuthError` (401).

## Gotchas

- Import local modules with a `.js` extension even though the files are `.ts`:
  `import { x } from "./cookie.js"`. NodeNext rejects the extensionless form and
  emits the specifier verbatim, so what you write is what runs.
- Keep the library pure. In the non-test sources: no `node:` imports, no
  `process.env`, no filesystem, no module-level state. Persistence and
  configuration are the caller's, and the base URL comes only from
  `session.baseUrl`. If something seems to need ambient state, take a parameter.
- Two tsconfigs. `tsconfig.json` is `noEmit` and includes the tests, so it backs
  `typecheck`; `tsconfig.build.json` emits to `dist/` and excludes them. A new
  compiler option almost always belongs in the base one.
- `getIssue` is best-effort: `null` on not-found, network or parse failure,
  `JiraAuthError` on 401, `strict: true` to throw instead.
- Fixtures stay generic. Issue keys are `PROJ-*`, statuses are English, summaries
  are invented. No real tracker data.

## License

- The license is `AGPL-3.0-or-later`, never bare `AGPL-3.0` or `AGPL-3.0-only` (see `LICENSE` and `package.json`).
- New source files carry a two-line SPDX header in their own comment syntax:
  ```ts
  // SPDX-FileCopyrightText: 2026 The Fisher Slopworks Co
  //
  // SPDX-License-Identifier: AGPL-3.0-or-later
  ```
- Copied third-party files keep their original license notice at the top.
