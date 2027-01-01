import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { checkVersion } from './check-version.mjs';

const changelog = '# Changelog\n\nIntro.\n\n## 1.1.0 (2027-01-02)\n\nNew rule.\n\n## 1.0.0 (2027-01-01)\n\nFirst.\n';
const valid = { baseVersion: '1.0.0', version: '1.1.0', lockVersions: ['1.1.0', '1.1.0'], changelog };
const check = (changes) => checkVersion({ ...valid, ...changes });
const refuses = (changes, message) => {
  const errors = check(changes);
  assert.equal(errors.length, 1);
  assert.match(errors[0], message);
};

test('accepts a higher version with an entry', () => assert.deepEqual(check({}), []));
test('compares numbers, not text', () => assert.deepEqual(check({
  baseVersion: '1.9.0', version: '1.10.0', lockVersions: ['1.10.0', '1.10.0'],
  changelog: changelog.replace('1.1.0', '1.10.0'),
}), []));
test('accepts CRLF line endings', () =>
  assert.deepEqual(check({ changelog: changelog.replaceAll('\n', '\r\n') }), []));
test('refuses the same version', () => refuses({ baseVersion: '1.1.0' }, /higher than 1\.1\.0/));
test('refuses a lower version', () => refuses({ baseVersion: '2.0.0' }, /higher than 2\.0\.0/));
test('refuses a prerelease', () => refuses({
  version: '1.1.0-beta', lockVersions: ['1.1.0-beta', '1.1.0-beta'],
}, /X\.Y\.Z/));
test('refuses a different version in the lock file', () =>
  refuses({ lockVersions: ['1.1.0', '1.0.0'] }, /package-lock\.json/));
test('refuses an Unreleased section', () =>
  refuses({ changelog: `${changelog}\n## Unreleased\n\nPending.\n` }, /Unreleased/));
test('refuses a missing entry', () =>
  refuses({ changelog: '# Changelog\n\n## 1.0.0 (2027-01-01)\n\nFirst.\n' }, /first entry/));
test('refuses an entry without a date', () =>
  refuses({ changelog: changelog.replace(' (2027-01-02)', '') }, /first entry/));
test('refuses an entry with only subheadings', () =>
  refuses({ changelog: changelog.replace('New rule.', '### New rule') }, /empty/));
test('the command fails when the base does not exist', () => {
  const result = spawnSync(process.execPath, ['scripts/check-version.mjs', 'missing-ref'], { encoding: 'utf8' });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /missing-ref:package\.json/);
});
