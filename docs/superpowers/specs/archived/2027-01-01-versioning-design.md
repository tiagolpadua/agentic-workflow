# Versioning and release flow

## Intent

Projects that adopted `agentic-workflow` should be easy to update: each one records the version it uses, reads the changelog and applies only what is new. For that, every state of `main` needs a version number of its own.

## Goals

- Every pull request merged into `main` raises the version, and GitHub blocks the merge otherwise.
- The changelog is organized by version and says what to do in the projects.
- Projects record a version number and only receive published versions.

## Non-goals

- Updating projects automatically. They are still updated on demand.
- Publishing an npm package or GitHub Releases.
- Changing how projects version themselves.

**This fails if** two different states of `main` share a number, or a project records a version that does not include everything it applied.

## Approaches

| Approach | Trade-off |
| --- | --- |
| **A. Raise the version in the pull request to `main` (chosen)** | One number per release. It is a manual step, but the check enforces it |
| B. Raise it in each task | No release step, but parallel tasks compete for the same number |
| C. release-please | Less manual work, but the pull request from `dev` is merged without a new version, and the generated changelog does not say what to do in the projects |

The maintainer chose A, and chose a blocking check over a written rule.

## Design

### Flow

1. Work is committed to `dev`. Work done in a worktree is integrated into `dev` with `--ff-only`. What affects the projects gets an entry under `## Unreleased` in `CHANGELOG.md`.
2. To release, when the maintainer asks, one commit on `dev` renames `Unreleased` to `## <version> (<date>)` and raises the version in `package.json` and `package-lock.json`.
3. Pull request from `dev` to `main`, with a merge commit.
4. After the merge, a workflow creates the tag `v<version>`, and `main` is merged back into `dev`.

### Version numbers

| Type | Meaning for a project |
| --- | --- |
| Patch | Nothing to do. The entry says so |
| Minor | There is something new to apply |
| Major | A rule already adopted changed or was removed |

### Check

A Node script without dependencies, with tests in `node --test` that are part of `npm run verify`. It compares the pull request with its base and fails unless:

- the version in `package.json` is higher than the one in the base, and `package-lock.json` has the same one;
- `CHANGELOG.md` has a non-empty entry for that version, as its first entry, and no `Unreleased` section.

It runs only in pull requests to `main`, together with `npm run verify`. It is not part of `verify`, because `dev` is normally between versions.

### GitHub settings

A ruleset on `main` requires a pull request without mandatory approvals, the check passing with the branch up to date, and merge commits. It blocks force pushes and deletion, and has no bypass.

### Projects

- **Source:** before following `apply.md` or `update.md`, the agent fetches the tags, finds the latest one and extracts it to a temporary folder with `git archive`. It reads everything from there, so the branch checked out in `agentic-workflow` and its uncommitted changes do not matter. If the fetch fails, it uses the local tags and tells the user.
- **Record:** `- Version: 1.1.0` in the project's `AGENTS.md`, instead of a commit.
- **Update:** the agent reads the changelog entries above the recorded version, and uses `git diff v<old>..v<new> -- templates` for the exact text.
- **Old records:** a commit is still accepted. The agent compares the changelog from that commit to the latest tag, and then records the number.

### Starting point

- `baa4d09`, the published `main`, becomes `v1.0.0`, which is already the number in `package.json`. The existing changelog entries go under `1.0.0`, with their text unchanged.
- This work is released as `1.1.0`. Its entry tells projects to replace the commit with the version number.

### Files

`AGENTS.md`, `README.md`, `CHANGELOG.md`, `apply.md`, `update.md`, `templates/AGENTS.template.md`, `package.json`, `package-lock.json`, the script and its tests, and two workflows.

## Calls made without asking

- The repository stays exempt from mandatory worktrees: direct commits to `dev` are fine.
- The ruleset requires the branch to be up to date, so that two open pull requests cannot use the same number.
- Creating `dev` on GitHub, pushing the first tag and creating the ruleset happen only when the maintainer confirms, at the end.

## Left to the builder

Names of the script and workflows, the structure of the tests, and the wording of the documents.
