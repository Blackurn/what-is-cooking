# Design

## Context

The repository currently commits duplicate OpenSpec 1.3.1 skills for Copilot and Claude, plus legacy prompt and command files. OpenSpec 2.3.0 uses one project-scoped `.agents/skills/` tree; GitHub Copilot reads it directly, while Claude receives links in `.claude/skills/`. The repository's application and OpenSpec readiness workflow use Node 20, while the npm-distributed OpenSpec 2.3.0 CLI requires Node 22.20 or newer.

## Goals / Non-Goals

**Goals:**
- Use the official 2.3.0 migration to install project-scoped skills for GitHub Copilot and Claude.
- Keep the CLI invocation isolated from the user's global OpenSpec configuration and avoid adding it to application dependencies.
- Update repository guidance to describe the actual skills, invocation names, and Node compatibility.
- Preserve `openspec/config.yaml`, all maintained and archived specs, and the Node 20 application and CI requirements.

**Non-Goals:**
- Retain the old `/opsx:*` commands or Copilot prompts as compatibility wrappers.
- Change OpenSpec project rules, application behavior, dependency manifests, or CI runtimes.
- Update the user's global OpenSpec CLI or configuration.

## Decisions

- **Use the official 2.3.0 `update` command.** The supported migration handles the shared skill tree, Claude skill links, and removal of old generated files. Hand-copying CLI templates could leave the repository on a mixed-version layout.
- **Retire legacy aliases.** The current prompt and command files are stock generated workflows, and OpenSpec 2.3.0 documents their replacement with named skills. Keeping them would preserve stale 1.x instructions and require separate compatibility maintenance.
- **Use a one-off pinned CLI invocation with isolated home/config paths.** Run the package via `npx @fission-ai/openspec@2.3.0` under Node 24, redirect `HOME` and `XDG_CONFIG_HOME` into session-local storage, and set `OPENSPEC_NO_UPDATE_CHECK=1`. Do not add a package dependency or change the Node 20 app/CI floor.
- **Treat this as a tooling-only change.** Set `skip_specs: true`; no application requirements change, and existing project configuration and specifications remain the source of truth.

## Risks / Trade-offs

- [Legacy invocation names stop working] → Document the new `/openspec-*` skill names and preserve the generated skills for Copilot cloud and Claude.
- [Committed Claude links may not materialize as links on some Windows checkouts] → OpenSpec's update command handles copies where links are unavailable; document its Windows guidance if relevant.
- [The npm CLI cannot run under the repository's Node 20 minimum] → Use a supported standalone installation for Node 20-only machines; keep Node 20 for application tests and the custom readiness check.

## Migration Plan

1. Run the pinned 2.3.0 update in the repository with isolated `HOME` and config paths.
2. Verify the generated target lists Copilot and Claude, and review all file changes for unintended config/spec/archive edits.
3. Update contributor guidance and run OpenSpec validation plus the repository's focused tests.
4. If the migration must be rolled back, revert only this change's tracked files; no global CLI or user configuration is changed.
