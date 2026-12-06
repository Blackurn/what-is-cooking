## Why

[Issue #2](https://github.com/Blackurn/what-is-cooking/issues/2) tracks foundational setup. Pull requests need automated application checks and clear, human-led contribution guidance before any work type can be considered for greater autonomy.

## What Changes

- Run the existing application tests, including their Chromium browser flow, on every pull request.
- Clarify the configured OpenSpec workflow, separately installed CLI, and current manual, low-autonomy process.
- Provide a minimal reproducible bug-fix issue form without restricting general issues or epics.

## Capabilities

### New Capabilities

- `human-controlled-workflow`: Pull request verification, bug reporting, and human control of workflow progression.

### Modified Capabilities

None.

## Impact

- Adds a GitHub Actions workflow and a bug issue form; preserves the existing OpenSpec readiness check.
- Updates contribution and testing guidance without enabling medium autonomy, changing repository settings, or adding external services.
