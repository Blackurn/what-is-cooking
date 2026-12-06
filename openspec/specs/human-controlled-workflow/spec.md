## Purpose
Define pull request checks and issue reporting that support a human-controlled contribution workflow.

## Requirements

### Requirement: Pull request application checks
The repository SHALL run its existing application test suite on every pull request as the stable `Application tests` status check, using a compatible Node runtime and the Playwright Chromium browser, while retaining the existing OpenSpec readiness check. The guidance SHALL identify repository-level enforcement of the check as a separate maintainer action.

#### Scenario: Pull request is opened or updated
- **WHEN** a pull request targets any branch
- **THEN** GitHub Actions installs the application dependencies and Chromium with its Linux dependencies and runs `npm test`
- **AND** the existing OpenSpec readiness workflow remains unchanged

### Requirement: Human-directed work
The contribution guidance SHALL describe the current low-autonomy workflow, the configured OpenSpec resources and separately installed CLI, and a future human-approved gate before any work type can progress to medium autonomy.

#### Scenario: Work is proposed or delivered
- **WHEN** contributors plan or implement a change
- **THEN** people write issues, agree scope, and review and approve every merge and release
- **AND** the guidance does not claim that medium autonomy is enabled

### Requirement: Reproducible bug reporting
The repository SHALL offer a bug-fix issue form requiring reproduction steps and testable acceptance criteria without preventing contributors from opening general issues or epics.

#### Scenario: A contributor reports a bug
- **WHEN** the contributor uses the bug-fix form
- **THEN** reproduction steps and testable acceptance criteria are required

#### Scenario: A contributor proposes other work
- **WHEN** the contributor creates an epic or general issue
- **THEN** a blank issue remains available
