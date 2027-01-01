# Integration with `main`

## Intent

`main` only receives finished work that comes from `dev`, and each project chooses how: through a pull request, which triggers the deployment, or through a local merge, which is faster while there is no production to protect.

## Goals

- All work happens in `dev`, or in a worktree with its own branch that is integrated into `dev`. Nobody commits directly to `main`.
- A project in production uses a pull request by default, and its merge triggers the deployment.
- A project that is not in production yet, or that prefers a faster flow, merges locally.
- The `AGENTS.md` of a project describes only the path it chose.

## Non-goals

- Rebase. GitHub's "Rebase and merge" always creates new commits, so `dev` would diverge from `main` after each pull request. The maintainer gave it up for this reason.
- Changing how worktrees are integrated into `dev`, or how this repository is released, which already follows the local path.

**This fails if** an agent follows the wrong path and deploys by accident.

## Approaches

| Approach | Trade-off |
| --- | --- |
| **A. Only the chosen path in the project (chosen)** | The agent cannot follow the wrong one. Changing paths means getting the other version from the template |
| B. Both paths and a field with the choice | Changing paths is a one-word edit, but the agent reads rules that do not apply |

The maintainer chose A, and the local merge with `--ff-only`.

## Design

### Template

The "Production" section gives way to two versions of "Integration with `main`". The headings end in "(pull request)" and "(local merge)", and the project keeps one, without the suffix.

**Pull request:** the current steps, with a merge commit and `main` merged back into the integration branch. It says that the merge triggers the deployment.

**Local merge**, only when the user asks:

1. Run `<verify command>` on the integration branch, and raise the version if the project does it.
2. From the main checkout, without local changes, switch to `main`. If there is a remote, fetch and bring `origin/main` in with `--ff-only`.
3. Run `git merge --ff-only <integration branch>`. If Git refuses, stop and ask.
4. If there is a remote, push `main` and the integration branch.
5. Switch back to the integration branch.

If a push to `main` deploys the project, the section warns that it does so without CI running first.

"Limits" gains two items: merging into `main` only when the user asks, and never committing directly to it.

### `apply.md`

- The agent proposes a path: pull request if the project is in production, local merge otherwise. The user decides.
- The integration branch is `dev`, or another name that the project already uses, but never `main`.
- With the local merge, the project removes the mentions of CI on pull requests that do not apply.
- The checklist confirms that only one path remains.

### Practices

`production.md` explains both paths, when to change from one to the other, and why there is no rebase. `worktrees.md` no longer lets small projects work directly in `main`. The other pages that mention pull requests to `main` or the "Production" section are adjusted.

### Changelog

The entry under `Unreleased` tells each project to choose a path, rename the "Production" section, add the two limits and, if it works directly in `main`, create `dev`. Since a rule already adopted changes, the next version is major: `2.0.0`.

## Calls made without asking

- The file `practices/production.md` keeps its name, so that existing links still work.
- The name of the integration branch stays configurable, with `dev` as the default.

## Left to the builder

The exact wording.
