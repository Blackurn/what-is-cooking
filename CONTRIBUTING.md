# Contributing

Thank you for helping improve this project. Contributions of code, documentation, tests, and design feedback are welcome.

## Work tracking

**GitHub Issues are the source of truth for planned work.** Track issues on the linked What is Cooking GitHub Project board. The board is a view for managing work; do not assume that it synchronizes automatically with issues, OpenSpec, or pull requests.

Organize related work with a parent issue for an epic and child issues for individual features or bugs. Keep the GitHub issue, its related OpenSpec change (when used), and the pull request linked to one another. Include issue links in OpenSpec change documentation and pull request descriptions, and link the pull request and OpenSpec change from the issue.

The proposed board stages are:

- **Backlog** — Issues awaiting exploration or prioritization.
- **Exploring** — Investigate the problem and iteratively explore and propose an approach, using OpenSpec when appropriate. Refine the proposal with the issue and stakeholders; repeat exploration and proposal as needed. Once ready create a spec change move issue to Ready.
- **Ready** — A person has agreed on the scope and acceptance criteria, and the work is ready to implement. Do not treat an OpenSpec proposal as approval by itself.
- **In progress** — Implement the agreed scope. Keep the issue and OpenSpec change current as decisions or blockers arise. Create a Oull Request and move to In Review once the fully implemented.
- **In review** — A person reviews the pull request, the implementation, and evidence that the acceptance criteria are met, including applicable checks. Address feedback before merging.
- **Done** — The change is accepted and merged, and the issue is complete.

Use a `blocked` label to identify work that cannot proceed rather than adding a separate blocked column.

OpenSpec 2.3.0 is configured in this repository with committed, project-scoped skills under `.agents/skills/`. GitHub Copilot, including its hosted coding agent, reads these skills directly; Claude Code uses the links under `.claude/skills/`. The available workflow names include `/openspec-propose`, `/openspec-explore`, `/openspec-apply-change`, `/openspec-sync-specs`, and `/openspec-archive-change`. OpenSpec's project router is available as `/openspec`.

The project-scoped `/bug-receipt` skill is available for bug investigation
and fix closeout under `.github/skills/bug-receipt`, with links under
`.agents/skills/` and `.claude/skills/`. It is vendored from
[awesome-copilot](https://github.com/github/awesome-copilot/tree/71eb6045d40fee1158eae256bc3de22b2d86e581/skills/bug-receipt),
originally published by [lMysticl/bug-receipt](https://github.com/lMysticl/bug-receipt);
its license notices are included with the skill.

The OpenSpec CLI is installed separately from the application. To refresh this repository's skills after upgrading the CLI, run `openspec update` from the repository root. The npm-distributed CLI requires Node.js 22.20.0 or newer; the standalone CLI does not require Node.js. This does not change the application's Node.js 20 minimum or the Node 20 CI checks. The CLI is not an application dependency. If the CLI or a skill is unavailable, continue tracking and agreeing on scope in the GitHub issue; do not assume a tool or board integration will update related records for you.

Use the Bright Factory Framework (BFF) in low-autonomy mode: people write issues, agree scope, direct the work, review changes and evidence, and approve every merge and release. Run relevant checks as applicable; automation does not replace human direction, review, or approval. Work is manually coordinated today; medium autonomy is not enabled.

Before any work type can progress toward medium autonomy, a person must select and approve its scope and acceptance criteria, verify that its checks and human review gates are effective, and explicitly approve that progression. Reproducible, narrowly scoped bug fixes are a possible future candidate, not an authorization to automate them.

### OpenSpec lifecycle

When using OpenSpec:

1. Before committing, update the change's specifications and task checklist to reflect what was implemented and verified. Commit them alongside the relevant code.
2. Keep the change active while implementation and requirements are still evolving. A commit alone does not mean the change is complete.
3. Before merging, sync the completed change's delta specifications into the maintained specifications, then archive the change. In Copilot, use `/openspec-archive-change` when available and choose to sync the specs. Include both the synced specifications and the archive in the implementation pull request for human review.

The **OpenSpec merge readiness** pull request check blocks completed active changes and checks requirements in changed archives against the maintained specs. Incomplete proposals remain allowed. Requirement text must match the delta, apart from trailing whitespace; a reviewer must still verify correctness. Configure this check as required in the `main` branch protection rules or ruleset to enforce it.

The **Application tests** pull request check runs the current suite, including the Chromium browser flow. A maintainer must separately make `Application tests` required in branch protection or a ruleset for it to be an enforced merge gate; the workflow alone does not enforce it.

## Making a change

1. Find or create the relevant GitHub issue and agree on the work to be done before implementation.
2. Create a branch from the current default branch. Include the issue number in the branch name when practical, for example `123-add-recipe-history`.
3. Keep the change focused on the agreed work item.
4. Follow the existing patterns and formatting in the files you change.
5. Add or update tests when the change affects behavior, and run the relevant checks before opening a pull request. See [TESTING.md](TESTING.md) for available checks and reporting guidance.
6. Update documentation when it is affected by the change.

## Pull requests

Open a pull request against the default branch and include:

- A concise summary of the change and its motivation.
- The related GitHub issue link and OpenSpec change link, when applicable.
- Tests and other checks you ran, including any that could not be run.
- Screenshots or recordings for user-facing changes, when useful.

Keep pull requests focused and respond to review feedback. Maintainers may request changes before merging.

## Reporting bugs and proposing improvements

Create or update a GitHub issue before starting implementation. Use a child issue under the relevant epic for an individual feature or bug. The reproducible bug-fix form requires reproduction steps and testable acceptance criteria; blank issues remain available for epics and general requests. Include enough detail to understand the problem or proposal and the expected outcome. Explore and propose a solution before agreeing on scope and acceptance criteria; link related OpenSpec changes and pull requests from the issue.

For bug investigation and fix closeout, use the bug-receipt skill to record
the problem, baseline, root cause, change, proof, gaps, and evidence source.
Include the receipt in the pull request's acceptance criteria and evidence
section for human review, or provide it with the investigation when there is
no pull request. Mark missing or inconclusive evidence as `PARTIAL` or
`BLOCKED`, not verified; distinguish supplied evidence from checks run now.
The receipt supports review and does not determine eligibility, assign work,
or replace human approval.
