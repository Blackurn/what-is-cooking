import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

function directories(path) {
  if (!existsSync(path)) return [];
  return readdirSync(path, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

function tasks(path) {
  if (!existsSync(path)) return [];
  return [...readFileSync(path, 'utf8').matchAll(/^\s*[-*] \[([ xX])\]/gm)].map((match) => match[1]);
}

function requirements(text) {
  const result = new Map();
  const matches = [...text.matchAll(/^### Requirement: (.+?)\s*$/gm)];
  for (const [index, match] of matches.entries()) {
    const name = match[1].trim();
    if (result.has(name)) throw new Error(`Duplicate requirement: ${name}`);
    const end = matches[index + 1]?.index ?? text.length;
    result.set(name, text.slice(match.index, end).trim().replace(/[ \t]+$/gm, ''));
  }
  return result;
}

function checkDelta(delta, spec, label, errors) {
  const maintained = requirements(spec);
  const sections = [...delta.matchAll(/^## (ADDED|MODIFIED|REMOVED|RENAMED) Requirements\s*$/gm)];
  if (!sections.length) {
    errors.push(`${label}: no recognized delta requirements`);
    return;
  }
  for (const [index, section] of sections.entries()) {
    const content = delta.slice(section.index + section[0].length, sections[index + 1]?.index ?? delta.length);
    if (section[1] === 'RENAMED') {
      const pairs = [...content.matchAll(/^\s*-\s*\*\*FROM\*\*:\s*### Requirement: (.+?)\s*\n\s*-\s*\*\*TO\*\*:\s*### Requirement: (.+?)\s*$/gm)];
      if (!pairs.length) errors.push(`${label}: invalid RENAMED requirements`);
      for (const pair of pairs) {
        if (maintained.has(pair[1].trim()) || !maintained.has(pair[2].trim())) {
          errors.push(`${label}: renamed requirement "${pair[1].trim()}" → "${pair[2].trim()}" is not synced`);
        }
      }
      continue;
    }
    const changes = requirements(content);
    if (!changes.size) errors.push(`${label}: empty ${section[1]} requirements`);
    for (const [name, text] of changes) {
      if (section[1] === 'REMOVED') {
        if (maintained.has(name)) errors.push(`${label}: removed requirement "${name}" still exists`);
      } else if (maintained.get(name) !== text) {
        errors.push(`${label}: ${section[1].toLowerCase()} requirement "${name}" is not synced`);
      }
    }
  }
}

export function checkOpenSpec(root, changedPaths) {
  const errors = [];
  const changesDir = join(root, 'openspec', 'changes');
  for (const name of directories(changesDir).filter((name) => name !== 'archive')) {
    const checks = tasks(join(changesDir, name, 'tasks.md'));
    if (checks.length && checks.every((check) => check.toLowerCase() === 'x')) {
      errors.push(`Completed change "${name}" must be synced and archived before merge.`);
    }
  }

  const archives = new Set();
  for (const path of changedPaths) {
    const match = /^openspec\/changes\/archive\/([^/]+)\//.exec(path);
    if (match) archives.add(match[1]);
  }
  for (const name of archives) {
    const archive = join(changesDir, 'archive', name);
    if (!existsSync(archive)) continue;
    if (tasks(join(archive, 'tasks.md')).some((check) => check === ' ')) {
      errors.push(`Archived change "${name}" has incomplete tasks.`);
    }
    const specsDir = join(archive, 'specs');
    for (const capability of directories(specsDir)) {
      const deltaPath = join(specsDir, capability, 'spec.md');
      const specPath = join(root, 'openspec', 'specs', capability, 'spec.md');
      if (!existsSync(deltaPath)) {
        errors.push(`${name}/${capability}: delta spec.md is missing`);
        continue;
      }
      if (!existsSync(specPath)) {
        errors.push(`${name}/${capability}: maintained spec.md is missing`);
        continue;
      }
      try {
        checkDelta(readFileSync(deltaPath, 'utf8'), readFileSync(specPath, 'utf8'), `${name}/${capability}`, errors);
      } catch (error) {
        errors.push(`${name}/${capability}: ${error.message}`);
      }
    }
  }
  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const base = process.argv[2];
  if (!base || !/^[0-9a-f]{40,64}$/i.test(base)) {
    console.error('Provide the pull request base commit SHA.');
    process.exitCode = 1;
  } else {
    try {
      const paths = execFileSync('git', ['diff', '--name-only', '--no-renames', '-z', base, 'HEAD'], { encoding: 'utf8' }).split('\0').filter(Boolean);
      const errors = checkOpenSpec(process.cwd(), paths);
      if (errors.length) {
        for (const error of errors) console.error(error);
        process.exitCode = 1;
      } else {
        console.log('OpenSpec merge readiness checks passed.');
      }
    } catch (error) {
      console.error(`OpenSpec merge readiness check failed: ${error.message}`);
      process.exitCode = 1;
    }
  }
}
