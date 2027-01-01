# Versioning and Release Flow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give every state of `main` its own version, and let projects update by reading only the changelog entries above the version they recorded.

**Architecture:** Work gathers in `dev`, and a pull request to `main` raises the version. A Node script, run by a required GitHub check, refuses the pull request otherwise. After the merge, a workflow creates the tag, and the project procedures read only tagged versions.

**Tech Stack:** Node 24 (`node --test`, no new dependencies), GitHub Actions, Markdown.

**Spec:** [2027-01-01-versioning-design.md](../../specs/archived/2027-01-01-versioning-design.md)

## Global Constraints

- Everything in English. Conventional Commits, with the reason for the change in the message. Never use `--no-verify`.
- No new npm dependencies.
- Versions are `X.Y.Z`, without prerelease suffixes. Tags are `vX.Y.Z`.
- Changelog headings are exactly `## Unreleased` and `## X.Y.Z (YYYY-MM-DD)`, newest first.
- Patch: nothing to do in the projects, and the entry says so. Minor: something new to apply. Major: a rule already adopted changed or was removed.
- The version check is not part of `npm run verify`.
- Tasks 1 to 4 stay in the current worktree branch. Nothing is pushed before Task 5, which needs the maintainer's confirmation.

## Review Focus

1. `1.9.0` to `1.10.0`: accepted, because numbers are compared and not text (Task 1).
2. `CHANGELOG.md` with CRLF line endings: read normally (Task 1).
3. An entry with only subheadings and no text: refused as empty (Task 1).
4. The base reference does not exist: the command fails, and never passes by accident (Task 1).
5. The tag workflow runs again for the same commit: succeeds. The same version on another commit: fails (Task 2).

---

### Task 1: Version check

**Files:**

- Create: `scripts/check-version.mjs`
- Test: `scripts/check-version.test.mjs`
- Modify: `package.json` (scripts)

**Interfaces:**

- Produces: `checkVersion({ baseVersion: string, version: string, lockVersions: string[], changelog: string }): string[]`, which returns error messages and an empty array when everything is right.
- Produces: the command `node scripts/check-version.mjs <base ref>`, with exit code 0 or 1, and `npm test`.

- [ ] **Step 1: Write the failing tests**

```js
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
  const result = spawnSync(process.execPath, ['scripts/check-version.mjs', 'missing-ref']);
  assert.equal(result.status, 1);
});
```

- [ ] **Step 2: Add the scripts to `package.json` and see the tests fail**

`"test": "node --test"` and `"verify": "npm run lint && npm test"`.

Run: `npm test`. Expected: FAIL with `ERR_MODULE_NOT_FOUND`.

- [ ] **Step 3: Implement `checkVersion` and the command in `scripts/check-version.mjs`**

- An invalid `version` returns only the `X.Y.Z` error, since the other checks depend on it.
- The errors about the changelog are exclusive, in this order: `Unreleased` section (in any letter case), first `##` heading different from `## <version> (YYYY-MM-DD)`, empty entry.
- The command reads the base with `git show <base ref>:package.json`, and the rest from the working folder. `lockVersions` is `version` and `packages[""].version`. It prints one error per line to stderr, and a missing argument or a failed `git show` exits with 1. It runs only when the file is the entry point (`import.meta.main`).

- [ ] **Step 4: Run everything**

Run: `npm run verify`. Expected: 0 lint issues and 12 tests passing.

Run: `node scripts/check-version.mjs origin/main`. Expected: exit code 1, with "higher than 1.0.0".

- [ ] **Step 5: Commit**

```bash
git add scripts package.json
git commit -m "feat: check that a release raises the version"
```

### Task 2: GitHub workflows

**Files:**

- Create: `.github/workflows/check.yml`
- Create: `.github/workflows/tag.yml`

**Interfaces:**

- Consumes: `npm run verify` and `node scripts/check-version.mjs <base ref>`.
- Produces: the check named `check`, which Task 5 makes mandatory, and the tags `vX.Y.Z`.

- [ ] **Step 1: Create `check.yml`**

```yaml
name: Check

on:
  pull_request:
    branches: [main]

permissions:
  contents: read

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
        with:
          # The version check reads package.json from origin/main.
          fetch-depth: 0
      - uses: actions/setup-node@v7
        with:
          node-version-file: .nvmrc
      - run: npm ci
      - run: npm run verify
      - run: node scripts/check-version.mjs origin/main
```

- [ ] **Step 2: Create `tag.yml`**

```yaml
name: Tag

on:
  push:
    branches: [main]

permissions:
  contents: write

jobs:
  tag:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - name: Create the version tag
        run: |
          tag="v$(node -p "require('./package.json').version")"
          existing="$(git ls-remote origin "refs/tags/$tag" | cut -f1)"
          if [ "$existing" = "$GITHUB_SHA" ]; then
            echo "$tag already points to this commit."
          elif [ -n "$existing" ]; then
            echo "$tag already belongs to $existing." >&2
            exit 1
          else
            git tag "$tag"
            git push origin "refs/tags/$tag"
          fi
```

- [ ] **Step 3: Test the tag script locally**

In the scratchpad, create a bare repository as `origin` and a clone with a `package.json` whose version is `1.1.0`. Run the script body with `GITHUB_SHA=$(git rev-parse HEAD)`: the first run creates `v1.1.0`, and the second says that it already points to this commit. Commit again and run it with the new SHA: exit code 1.

- [ ] **Step 4: Commit**

```bash
git add .github
git commit -m "ci: require a new version in pull requests and tag main"
```

### Task 3: Procedures for the projects

**Files:**

- Modify: `README.md` ("If you are an agent asked to align a project")
- Modify: `apply.md`, `update.md`
- Modify: `templates/AGENTS.template.md` (last section)

**Interfaces:**

- Produces: the README section "Get the published version", with the anchor `#get-the-published-version`, and the names `<path>` (the repository), `<source>` (the extracted folder) and `<latest>` (the latest tag).

- [ ] **Step 1: Add "Get the published version" to `README.md`, before the table that chooses the procedure**

It explains that the checked out branch may have unpublished work, and gives these commands:

```bash
git -C <path> fetch --tags origin
git -C <path> tag --list 'v*' --sort=-v:refname  # The first line is <latest>
mkdir -p <source>                               # A new temporary folder, outside both repositories
git -C <path> archive <latest> | tar -x -C <source>
```

If the fetch fails, use the local tags and tell the user. If there is no tag, stop and tell the user. From then on, read every file, including `apply.md` and `update.md`, from `<source>`. The table follows, with its links unchanged.

- [ ] **Step 2: Update `apply.md`**

- The sentence about `<path>` also defines `<source>` and `<latest>`, with a link to the README section.
- "Check the source" becomes: confirm that the files come from `<source>`, and not from the checked out branch.
- "Record the version": `<latest>` without the `v`, such as `1.1.0`.

- [ ] **Step 3: Update `update.md`**

- The record shows `- Version: 1.1.0`, and the text says version instead of commit.
- Step 1: the record may have a version or, in older projects, a commit. If there is no record, or neither the tag nor the commit exists, follow `apply.md`. `<old>` is `v<version>` or the commit.
- Step 2: the same source check as in `apply.md`.
- Step 3: with a version, read the entries above it in `<source>/CHANGELOG.md`. With a commit, run `git -C <path> diff <old>..<latest> -- CHANGELOG.md` and ignore changes that are only to headings. If nothing is new, say so, but still replace a commit with the version, after approval.
- Step 4: the command becomes `git -C <path> diff <old>..<latest> -- templates`.
- Step 7: record `<latest>` without the `v`.

- [ ] **Step 4: Update the template**

In `templates/AGENTS.template.md`, replace `` - Version: `<commit>` `` with `- Version: <version>`.

- [ ] **Step 5: Check and commit**

Run: `grep -rn 'rev-parse --short\|<commit>\|status --short' README.md apply.md update.md templates`. Expected: no output.

Run: `npm run verify`. Expected: 0 issues, 12 tests passing.

```bash
git add README.md apply.md update.md templates
git commit -m "docs: make projects follow published versions"
```

### Task 4: Repository flow and release 1.1.0

**Files:**

- Modify: `AGENTS.md`, `README.md`, `CHANGELOG.md`, `.markdownlint.jsonc`
- Modify: `package.json`, `package-lock.json` (version)
- Move: this plan and its spec to `docs/superpowers/plans/archived/` and `docs/superpowers/specs/archived/`

**Interfaces:**

- Consumes: the check from Task 1, the workflows from Task 2 and the README section from Task 3.

- [ ] **Step 1: Update `AGENTS.md`**

- Introduction: there is no application code, only Markdown and the script that checks the version.
- Commands: add `npm test`, and describe `verify` as lint and tests.
- Layout: add `scripts/`, `.github/workflows/` and `docs/superpowers/`.
- Conventions: projects record the version they adopted. Entries go under `## Unreleased`. Replace "Commit directly to `main`" with: commit directly to `dev`, or integrate a worktree into it with `git merge --ff-only`. The repository stays exempt from mandatory worktrees.
- New section "Releases", with the table of version types and these steps, only when the maintainer asks:

  1. On `dev`, choose the type from the entries in `Unreleased`. If there are none, write an entry that says there is nothing to do in the projects, and use patch.
  2. Rename `## Unreleased` to `## <version> (<date>)`, run `npm version <version> --no-git-tag-version`, run `npm run verify` and commit as `chore: release <version>`.
  3. Run `git fetch origin` and `node scripts/check-version.mjs origin/main`.
  4. Push `dev` and run `gh pr create --base main --head dev`. Leave the merge to the maintainer, always with a merge commit.
  5. After the merge, the workflow creates the tag. Run `git fetch --tags origin` and `git merge origin/main` on `dev`.

- [ ] **Step 2: Update `README.md`**

Add `scripts/check-version.mjs` to the table. In "How to adjust a practice", the changelog entry goes under `Unreleased` in `dev`, and a new step says that projects receive it only after a release, with a link to that section of `AGENTS.md`.

- [ ] **Step 3: Update `CHANGELOG.md`**

- The introduction explains the three types, and that patches have nothing to do.
- The two existing entries go under `## 1.0.0 (2027-01-01)`, as `### Minimum test coverage` and `### First version`, with their text unchanged.
- Above it goes `## 1.1.0 (<release date>)`, with `### Numbered versions`: projects now follow numbered versions instead of commits. In each project, replace the commit in "Agentic workflow" with `1.1.0`, after applying the entries that are new to it.

In `.markdownlint.jsonc`, add `"MD024": { "siblings_only": true }`, because different versions may repeat a subheading.

- [ ] **Step 4: Raise the version**

Run: `npm version 1.1.0 --no-git-tag-version`.

Run: `node scripts/check-version.mjs origin/main`. Expected: exit code 0.

- [ ] **Step 5: Prove that the check fails**

Add `## Unreleased` to the changelog and run the check. Expected: exit code 1. Undo only that line, and confirm that the check passes again.

- [ ] **Step 6: Archive, verify and commit**

Move the plan and the spec with `git mv`, and fix their relative links, which are now one level deeper.

Run: `npm run verify`. Expected: 0 issues, 12 tests passing.

```bash
git add -A
git commit -m "chore: release 1.1.0"
```

### Task 5: Publish

**Stop before this task.** Show the maintainer the list of actions below and wait for confirmation. They change the public repository and the branch open in the main checkout.

- [ ] **Step 1: Integrate into `dev`**

Confirm that the main checkout is clean and that `main` and `origin/main` are still in `baa4d09`. If not, stop and ask. In the main checkout, run `git branch dev main`, `git switch dev` and `git merge --ff-only claude/agentic-workflow-versioning-c289d5`.

- [ ] **Step 2: Publish the starting point**

```bash
git tag v1.0.0 baa4d09
git push origin refs/tags/v1.0.0
git push -u origin dev
```

- [ ] **Step 3: Protect `main`**

Save this as `ruleset.json` in the scratchpad, and run `gh api -X POST repos/tiagolpadua/agentic-workflow/rulesets --input <file>`. The `integration_id` is that of GitHub Actions.

```json
{
  "name": "main",
  "target": "branch",
  "enforcement": "active",
  "bypass_actors": [],
  "conditions": { "ref_name": { "include": ["refs/heads/main"], "exclude": [] } },
  "rules": [
    { "type": "deletion" },
    { "type": "non_fast_forward" },
    {
      "type": "pull_request",
      "parameters": {
        "required_approving_review_count": 0,
        "dismiss_stale_reviews_on_push": false,
        "require_code_owner_review": false,
        "require_last_push_approval": false,
        "required_review_thread_resolution": false,
        "allowed_merge_methods": ["merge"]
      }
    },
    {
      "type": "required_status_checks",
      "parameters": {
        "strict_required_status_checks_policy": true,
        "required_status_checks": [{ "context": "check", "integration_id": 15368 }]
      }
    }
  ]
}
```

- [ ] **Step 4: Open the pull request**

Run: `gh pr create --base main --head dev`. Expected: `check` passes, and GitHub allows only a merge commit. The maintainer merges.

- [ ] **Step 5: Confirm the release**

After the merge, run `git fetch --tags origin`. Expected: `v1.1.0` points to `origin/main`. Merge `origin/main` into `dev`.

- [ ] **Step 6: Test the project side without changing any project**

Follow "Get the published version" for `v1.1.0`, and the reading steps of `update.md` for a record of `7c75127` (an existing project) and of `1.0.0`. Expected: both find only "Numbered versions" as new. Record in `REVIEW.md` anything that was unclear.
