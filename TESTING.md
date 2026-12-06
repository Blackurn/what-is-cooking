# Testing

## What exists today

The application has automated server and browser-flow tests. Install
dependencies and Playwright's Chromium, then run:

```sh
npm ci
npx playwright install chromium
npm test
```

These tests use the mock generator and do not require Ollama or Kubernetes.
GitHub Actions runs `npm test` on every pull request as **Application tests**,
installing Chromium and its Linux dependencies with
`npx playwright install --with-deps chromium`. The existing **OpenSpec merge
readiness** workflow is separate. A maintainer must configure `Application tests`
as required in branch protection or a ruleset to enforce it as a merge gate;
the workflow alone does not enforce it. There is currently no build or lint
command.

For changes to tracked files, run `git diff --check` to check for whitespace
errors. Review new files as well; that command does not include untracked files.
For documentation changes, verify links and any commands against the files in
the checkout.

## Recommended test layers

The first two layers are covered by the current test suite. The remaining
layers are recommendations for future capabilities, not currently available
or enforced checks:

- **Unit and API:** Test deterministic recipe generation, input validation,
  streaming completion and errors, disconnects, and unsupported routes.
  Use a mock generator so routine checks do not depend on Ollama.
- **Browser and integration:** Exercise ingredient submission, incremental
  rendering, completion, safe text display, and visible failure states. Use
  deterministic responses for routine checks.
- **Ollama:** When real inference is implemented, run optional checks against
  a locally available model for changes to that integration. These checks are
  not required for routine pull requests.
- **Deployment and Kubernetes:** Check configuration and deployment behavior
  only when implemented and relevant to the change's agreed scope.

## Reporting results

In the pull request, record each relevant check and its result, including
failures and useful failure details. List checks not run with the reason
(including missing tooling or unimplemented checks); do not report them as
passed. Provide evidence for acceptance criteria and request human review.
