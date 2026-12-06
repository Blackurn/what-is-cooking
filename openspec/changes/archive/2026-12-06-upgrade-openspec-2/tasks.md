# Tasks

## 1. Migrate project integrations and guidance

- [x] 1.1 Run the official OpenSpec 2.3.0 project update with isolated home/config paths; verify the committed `.agents/skills/` integration supports Copilot and Claude.
- [x] 1.2 Update contributor documentation for the 2.3.0 skill names, project-local setup/update commands, and Node 22.20+ npm CLI requirement; verify commands and compatibility statements against official docs.

## 2. Verify preserved behavior and migration

- [x] 2.1 Verify the custom OpenSpec config, maintained specs, archived changes, package manifest, and Node 20 CI settings are unchanged; inspect the final diff.
- [x] 2.2 Run OpenSpec validation, focused readiness tests, the application test suite, and `git diff --check`; record each result.

## Verification evidence

- `npx --yes @fission-ai/openspec@2.3.0 validate --all` — passed (3 items).
- `node --test tests/openspec.test.js` — passed (4 tests).
- `npm ci` — passed (67 packages installed, 0 vulnerabilities).
- `npm test` — passed (9 tests).
- `git diff --check` — passed.
- Protected OpenSpec config/specs/archive, package manifests, and Node 20 workflow files — unchanged.
