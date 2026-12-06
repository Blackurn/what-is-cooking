# Contributing

Thank you for helping improve this project. Contributions of code, documentation, tests, and design feedback are welcome.

## Work tracking

**Linear is the source of truth for planned work.** Every contribution should be associated with a Linear work item, such as an issue or project task.

Before starting:

1. Find the relevant work item in Linear and confirm its scope.
2. If there is no work item, create one in Linear or coordinate with the project maintainers before beginning.
3. Keep the Linear item up to date as work progresses, including relevant decisions or blockers.

Include the Linear work item identifier or link in your pull request description so the work stays connected. A GitHub pull request does not replace the Linear work item.

The team URL provided for this repository is [Linear team STE](https://linear.app/blackurn-recipes/team/STE/all). A specific Linear project has not yet been selected.

### Connect Linear

- A maintainer can enable the [Linear GitHub integration](https://linear.app/docs/github) and select the `Blackurn/what-is-cooking` repository. Connect your personal GitHub account in Linear as well.
- Once connected, include the issue ID in the branch name or PR title, or use `Refs STE-123` in the PR description to link without closing it on merge. Use a closing keyword such as `Fixes STE-123` only when the PR completes the issue. Replace the example ID with the real issue ID.
- The repository's `.mcp.json` prepares the official Linear MCP server for Claude Code and the Copilot harness. It requests read-write access; each user must trust the server and complete Linear sign-in and consent in their client. Scope access to the relevant team where available. Approve agent actions before they change Linear; do not commit credentials.
- In Claude Code, open the repository and use `/mcp` to authenticate. In VS Code, open the repository, select the Copilot session, and use **Chat: Open Customizations** > **MCP Servers** to start or authenticate Linear. See [Linear MCP setup](https://linear.app/docs/mcp) and [Copilot MCP setup](https://code.visualstudio.com/docs/agent-customization/mcp-servers).
- Verify the connection by asking the agent to read an existing STE issue and checking the Linear tool result. Configuration alone does not establish access.

### OpenSpec

OpenSpec is initialized for Claude Code and GitHub Copilot. Install the [OpenSpec CLI](https://github.com/Fission-AI/OpenSpec) separately if it is not already available.

For substantive changes, use the generated propose command to create a change in `openspec/changes/`, reference the Linear item, and review the proposal and requirements before implementation. Apply the tasks, collect test and review evidence in the pull request, and archive the completed change to update the maintained specs. Routine edits do not need a separate proposal.

In Claude Code, use `/opsx:propose`, `/opsx:apply`, and `/opsx:archive`. In GitHub Copilot, use the corresponding `/opsx-propose`, `/opsx-apply`, and `/opsx-archive` prompts. Reload the client after setup if the commands do not appear.

## Making a change

1. Create a branch from the current default branch. Include the Linear issue identifier in the branch name when practical, for example `abc-123-add-recipe-history`.
2. Keep the change focused on the agreed work item.
3. Follow the existing patterns and formatting in the files you change.
4. Add or update tests when the change affects behavior, and run the relevant checks before opening a pull request.
5. Update documentation when it is affected by the change.

## Pull requests

Open a pull request against the default branch and include:

- A concise summary of the change and its motivation.
- The related Linear work item identifier or link.
- Tests and other checks you ran, including any that could not be run.
- Screenshots or recordings for user-facing changes, when useful.

Keep pull requests focused and respond to review feedback. Maintainers may request changes before merging.

## Factory controls

Start at low autonomy: a person agrees the scope, reviews the change, and approves each merge and release. Choose an initial work type and baseline its results before considering more autonomy; do not change its level without the factory owner's agreement.

This repository currently contains planning documents, not an application or CI. Before relying on automated gates, add and verify the relevant build, tests, and security checks, then protect the default branch so the same checks and human review apply to all changes. Repository configuration and access permissions must be checked separately; these instructions do not enforce them.

See the [Bright Factory low-autonomy playbook](https://aiappsgbb.github.io/bff/playbooks/low/) for the full setup.

## Reporting bugs and proposing improvements

Create or update the relevant work item in Linear before starting implementation. Include enough detail to understand the problem or proposal, steps to reproduce bugs when applicable, and the expected outcome. Link related GitHub issues or pull requests from the Linear item.
