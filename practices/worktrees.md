# Worktrees

## Rule

Every implementation done with Superpowers happens in its own worktree, never in the main checkout. Worktrees live in `.worktrees/`, at the project root, and that folder is in `.gitignore`.

1. Commit the spec and the plan to the local `dev` branch.
2. Create the worktree from `dev`: `git worktree add .worktrees/<name> -b <branch> dev`
3. Install the dependencies and implement the work there.
4. Run the full [verification](verification.md).
5. [Archive](plans-and-specs.md) the plan and the spec, and commit.
6. From the main checkout, merge the branch into the local `dev` branch and run the full verification again.
7. Remove the worktree and the branch: `git worktree remove .worktrees/<name>` and `git branch -d <branch>`

## Why

The main checkout stays usable while the agent works, and more than one agent can work at the same time without changing each other's files.

## Project setup

- **`dev` branch:** it must exist locally. If it does not, create it from `main`: `git branch dev main`.
- **Git:** add `.worktrees/` to `.gitignore`. Check with `git check-ignore .worktrees/`.
- **Lint, tests and formatting:** make sure they ignore `.worktrees/`. In `zzlink_web`, the folder was added to the ESLint ignores so that a warning in a worktree would not fail the checks of the main checkout.

## Watch out for

- **Native worktree tools:** Superpowers prefers them, but they may use another folder, such as `.claude/worktrees/`. `AGENTS.md` must ask for `git worktree add` explicitly.
- **Ignored files:** a new worktree does not include `node_modules/`, `.env` and the like. With Husky, the hooks do not run either until the dependencies are installed.
- **`dev` without a remote:** the Superpowers finishing skill runs `git pull` before merging. Skip it when `dev` has no upstream.
- **Merging does not trigger the pre-push hook.** That is why the verification runs again after the merge.
- **Do not use `--force`** to remove a worktree: when Git refuses, there are changes that would be lost.

## When it does not fit

This flow assumes one person integrating their own work, without a pull request. A project that requires PR review should replace the merge step in its `AGENTS.md`.
