## 1. Pull request verification

- [x] 1.1 Add a stable application test check for every pull request, including Chromium installation.
- [x] 1.2 Preserve the existing OpenSpec readiness workflow and document the separate enforcement step.

## 2. Human-led workflow

- [x] 2.1 Clarify OpenSpec availability and the low-autonomy process and future medium gate.
- [x] 2.2 Add a minimal bug-fix form while preserving blank issues.

## 3. Verification

- [x] 3.1 Run applicable tests and validate the workflow and issue form; record results.
- [x] 3.2 Sync the completed specification and archive this change for review.

Verification: `npm ci`, `npx playwright install chromium`, and `npm test` passed locally on macOS with Node 24 (9 tests). `node --test tests/openspec.test.js` passed (4 tests). The workflow and form YAML parsed and their relevant structure was checked. The Linux browser-dependency installation and GitHub-hosted workflow have not been run locally. Repository enforcement of `Application tests` requires a separate maintainer action.
