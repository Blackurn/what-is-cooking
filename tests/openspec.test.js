import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { checkOpenSpec } from '../scripts/check-openspec.mjs';

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'openspec-check-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  return {
    root,
    write(path, content) {
      const target = join(root, path);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, content);
    },
  };
}

const archive = 'openspec/changes/archive/2026-12-06-example';
const deltaPath = `${archive}/specs/example/spec.md`;
const specPath = 'openspec/specs/example/spec.md';
const requirement = '### Requirement: Example\nThe system SHALL work.\n\n#### Scenario: Success\n- **WHEN** requested\n- **THEN** it works';

test('completed active changes are blocked but incomplete proposals are allowed', (t) => {
  const f = fixture(t);
  f.write('openspec/changes/proposal/tasks.md', '- [ ] Implement\n');
  assert.deepEqual(checkOpenSpec(f.root, []), []);
  f.write('openspec/changes/finished/tasks.md', '- [x] Implement\n- [X] Verify\n');
  assert.match(checkOpenSpec(f.root, []).join('\n'), /finished.*archived/);
});

test('changed archives must have complete tasks and matching maintained requirements', (t) => {
  const f = fixture(t);
  f.write(`${archive}/tasks.md`, '- [x] Implement\n');
  f.write(deltaPath, `## ADDED Requirements\n\n${requirement}\n`);
  assert.match(checkOpenSpec(f.root, [deltaPath]).join('\n'), /maintained spec.md is missing/);
  f.write(specPath, `## Purpose\nA test.\n\n## Requirements\n\n${requirement}\n`);
  assert.deepEqual(checkOpenSpec(f.root, [deltaPath]), []);
  f.write(specPath, `## Requirements\n\n${requirement.replace('it works', 'it fails')}\n`);
  assert.match(checkOpenSpec(f.root, [deltaPath]).join('\n'), /not synced/);
  f.write(`${archive}/tasks.md`, '- [ ] Implement\n');
  assert.match(checkOpenSpec(f.root, [deltaPath]).join('\n'), /incomplete tasks/);
});

test('modified, removed, and renamed requirements are checked', (t) => {
  const f = fixture(t);
  f.write(deltaPath, `## MODIFIED Requirements\n\n${requirement}\n\n## REMOVED Requirements\n\n### Requirement: Old\nNo longer needed.\n\n## RENAMED Requirements\n\n- **FROM**: ### Requirement: Before\n- **TO**: ### Requirement: After\n`);
  f.write(specPath, `## Requirements\n\n${requirement}\n\n### Requirement: After\nRenamed.\n`);
  assert.deepEqual(checkOpenSpec(f.root, [deltaPath]), []);
  f.write(specPath, `## Requirements\n\n${requirement}\n\n### Requirement: Old\nStill here.\n\n### Requirement: Before\nNot renamed.\n`);
  const errors = checkOpenSpec(f.root, [deltaPath]).join('\n');
  assert.match(errors, /removed requirement "Old" still exists/);
  assert.match(errors, /renamed requirement/);
});

test('unchanged archives are not rechecked', (t) => {
  const f = fixture(t);
  f.write(deltaPath, `## ADDED Requirements\n\n${requirement}\n`);
  assert.deepEqual(checkOpenSpec(f.root, ['README.md']), []);
});
