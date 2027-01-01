# Worktrees

## Rule

Plans, and any other work done with Superpowers, are implemented in a separate worktree, never in the main checkout.

1. Create the worktree from the local `dev` branch: `git worktree add .worktrees/<name> -b <branch> dev`
2. Implement the work there.
3. When finished, merge into the local `dev` branch.
4. Remove the worktree: `git worktree remove .worktrees/<name>`

## Why

The main checkout stays usable while the agent works, and more than one agent can work at the same time without changing each other's files.

## Project setup

- **`dev` branch:** it must exist locally. If it does not, create it from `main`: `git branch dev main`.
- **Git:** add `.worktrees/` to `.gitignore`. Check with `git check-ignore .worktrees/`.
- **Lint, tests and formatting:** make sure they ignore `.worktrees/`. In `zzlink_web`, the folder was added to the ESLint ignores so that a warning in a worktree would not fail the checks of the main checkout.

## Watch out for

- A new worktree does not include files ignored by Git, such as `node_modules/` and `.env`. Install the dependencies before verifying.
- Run the [verification](verification.md) before merging.
- Do not use `--force` to remove a worktree: when Git refuses, there are changes that would be lost.

## When it does not fit

This flow assumes one person integrating their own work, without a pull request. A project that requires PR review should replace step 3 in its `AGENTS.md`.
