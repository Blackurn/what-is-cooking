# Testing

## What exists today

This checkout has no application source, package manifest, test suite, or CI
workflow. There are therefore no application test, build, or lint commands to
run yet. [The basic application OpenSpec change](openspec/changes/basic-application/)
describes proposed work, not implemented checks.

For changes to tracked files, run `git diff --check` to check for whitespace
errors. Review new files as well; that command does not include untracked files.
For documentation changes, verify links and any commands against the files in
the checkout.

## Recommended test layers

These are recommendations for when the corresponding application and tooling
exist, not currently available or enforced checks:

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
