# Contributing

Thank you for helping improve this project. Contributions of code, documentation, tests, and design feedback are welcome.

## Work tracking

**GitHub Issues is the source of truth for planned work.** Every contribution should be associated with a GitHub issue.

Before starting:

1. Find the relevant GitHub issue and confirm its scope.
2. If there is no issue, create one or coordinate with the project maintainers before beginning.
3. Keep the issue up to date as work progresses, including relevant decisions or blockers.

Reference the issue in your pull request description. Use `Fixes #123` only when merging the pull request should close the issue; otherwise use a non-closing reference such as `Related to #123`. Replace the example number with the real issue number.

### OpenSpec

OpenSpec is initialized for Claude Code and GitHub Copilot. Install the [OpenSpec CLI](https://github.com/Fission-AI/OpenSpec) separately if it is not already available.

For substantive changes, use the generated propose command to create a change in `openspec/changes/`, reference the GitHub issue, and review the proposal and requirements before implementation. Apply the tasks, collect test and review evidence in the pull request, and archive the completed change to update the maintained specs. Routine edits do not need a separate proposal.

In Claude Code, use `/opsx:propose`, `/opsx:apply`, and `/opsx:archive`. In GitHub Copilot, use the corresponding `/opsx-propose`, `/opsx-apply`, and `/opsx-archive` prompts. Reload the client after setup if the commands do not appear.

## Making a change

1. Create a branch from the current default branch. Include the issue number in the branch name when practical, for example `123-add-recipe-history`.
2. Keep the change focused on the agreed work item.
3. Follow the existing patterns and formatting in the files you change.
4. Add or update tests when the change affects behavior, and run the relevant checks before opening a pull request.
5. Update documentation when it is affected by the change.

## Pull requests

Open a pull request against the default branch and include:

- A concise summary of the change and its motivation.
- The related GitHub issue number or link.
- Tests and other checks you ran, including any that could not be run.
- Screenshots or recordings for user-facing changes, when useful.

Keep pull requests focused and respond to review feedback. Maintainers may request changes before merging.

## Factory controls

Start at low autonomy: a person agrees the scope, reviews the change, and approves each merge and release. Choose an initial work type and baseline its results before considering more autonomy; do not change its level without the factory owner's agreement.

This repository currently contains planning documents, not an application or CI. Before relying on automated gates, add and verify the relevant build, tests, and security checks, then protect the default branch so the same checks and human review apply to all changes. Repository configuration and access permissions must be checked separately; these instructions do not enforce them.

See the [Bright Factory low-autonomy playbook](https://aiappsgbb.github.io/bff/playbooks/low/) for the full setup.

## Reporting bugs and proposing improvements

Create or update the relevant GitHub issue before starting implementation. Include enough detail to understand the problem or proposal, steps to reproduce bugs when applicable, and the expected outcome. Reference related issues or pull requests.
