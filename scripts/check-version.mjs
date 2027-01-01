// Checks that a push or pull request to main raises the version and describes it
// in the changelog. Usage: node scripts/check-version.mjs <base ref>
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const VERSION = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;

function isHigher(version, base) {
  const [a, b] = [version, base].map((value) => value.split('.').map(Number));
  const index = a.findIndex((number, i) => number !== b[i]);
  return index !== -1 && a[index] > b[index];
}

function checkChangelog(version, changelog) {
  const lines = changelog.split(/\r?\n/);
  if (lines.some((line) => /^##\s+unreleased\b/i.test(line))) {
    return ['CHANGELOG.md still has an "Unreleased" section. Rename it to the new version.'];
  }

  const isEntry = (line) => line.startsWith('## ');
  const start = lines.findIndex(isEntry);
  const heading = lines[start] ?? '';
  const date = heading.replace(`## ${version} `, '');
  if (date === heading || !/^\(\d{4}-\d{2}-\d{2}\)\s*$/.test(date)) {
    return [`The first entry in CHANGELOG.md must be "## ${version} (YYYY-MM-DD)".`];
  }

  const rest = lines.slice(start + 1);
  const end = rest.findIndex(isEntry);
  const body = end === -1 ? rest : rest.slice(0, end);
  if (!body.some((line) => line.trim() && !line.startsWith('#'))) {
    return [`The entry for ${version} in CHANGELOG.md is empty.`];
  }
  return [];
}

export function checkVersion({ baseVersion, version, lockVersions, changelog }) {
  if (!VERSION.test(version)) {
    return [`The version in package.json must be X.Y.Z, and it is "${version}".`];
  }

  const errors = [];
  if (!isHigher(version, baseVersion)) {
    errors.push(`The version in package.json must be higher than ${baseVersion}, and it is ${version}.`);
  }
  if (lockVersions.some((lockVersion) => lockVersion !== version)) {
    errors.push(`The version in package-lock.json must be ${version}. Use npm version to change it.`);
  }
  return [...errors, ...checkChangelog(version, changelog)];
}

function main(baseRef) {
  if (!baseRef) {
    throw new Error('Usage: node scripts/check-version.mjs <base ref>');
  }
  const base = execFileSync('git', ['show', `${baseRef}:package.json`], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
  return checkVersion({
    baseVersion: JSON.parse(base).version,
    version: JSON.parse(readFileSync('package.json', 'utf8')).version,
    lockVersions: [lock.version, lock.packages[''].version],
    changelog: readFileSync('CHANGELOG.md', 'utf8'),
  });
}

// Node before 24.2 does not define import.meta.main. Comparing with false makes
// the check run there too, instead of passing without checking anything.
if (import.meta.main !== false) {
  let errors;
  try {
    errors = main(process.argv[2]);
  } catch (error) {
    errors = [error.message];
  }
  errors.forEach((error) => console.error(error));
  process.exitCode = errors.length ? 1 : 0;
}
