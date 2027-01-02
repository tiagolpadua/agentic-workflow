# Pending items

What is still open about this repository. Resolved items are removed from this file, and the full review of 2027-01-01 is in the Git history, in commit `e6c8016`.

## Test in a real project

The procedures have never been run from start to finish in a real project. Align `zzlink_web`, which is already close, and then a project with a different stack and no `AGENTS.md`. Record here what was unclear.

Agents that only went as far as the proposal, in small sample projects, already found these points:

- `update.md` reads only the new entries but ends with the full checklist. It does not say when to propose older items that the project lacks and never recorded as deviations.
- Step 1 of the `2.0.0` changelog entry creates `dev`, and does not cover a project where `dev` already exists.
- `apply.md` does not say what to do when the repository does not show whether the project is in production.
- `stacks/javascript.md` does not cover coverage with `node:test`, nor the type check in plain JavaScript.

## Release through pull requests

While the practices change often, releases are merged locally. When they settle, go back to pull requests from `dev` to `main`:

- Require a pull request, the `check` status with the branch up to date, and merge commits in the `main` ruleset on GitHub.
- Restore the steps in "Releases" of `AGENTS.md`, as they were in version `1.1.0`.
