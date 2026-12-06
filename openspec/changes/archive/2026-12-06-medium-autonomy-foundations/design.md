## Context

[Issue #2](https://github.com/Blackurn/what-is-cooking/issues/2) covers foundational setup. The current suite uses Node's test runner and Playwright Chromium; the existing pull request workflow checks OpenSpec readiness but does not run the application tests.

## Goals / Non-Goals

**Goals:**

- Run the existing suite for every pull request without requiring external application services.
- Make reproducible bug reporting and the current human-led workflow clear.

**Non-Goals:**

- Enable medium autonomy, automatic issue creation, merges or releases, or repository rules.
- Select Kubernetes setup as an initial eligible work type.

## Decisions

1. Add a separate pull request workflow with a stable `Application tests` job using Node 20, `npm ci`, `npx playwright install --with-deps chromium`, and `npm test`. This keeps the existing readiness check unchanged and uses Playwright's browser installation appropriate for a fresh Linux runner.
2. Add a single bug-fix issue form with only reproduction and acceptance criteria required. Leave blank issues enabled so epics and general requests remain possible, rather than imposing the bug form on all work.
3. Document the configured OpenSpec files and bundled skills separately from CLI availability. Describe medium autonomy as a future human-approved gate, not a current capability.

## Risks / Trade-offs

- The browser download adds CI time and relies on GitHub-hosted runner network access; it does not require a separate paid service.
- A form cannot guarantee a genuinely reproducible report or verifiable criteria; a person still reviews scope and readiness.
- The `Application tests` check becomes an enforced merge gate only after a maintainer makes it required in branch protection or a ruleset. This change does not alter repository settings.
