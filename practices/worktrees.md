# Worktrees and integration

The rule and its steps are in the "Worktrees and integration" section of the [template](../templates/AGENTS.template.md). This page explains the reasons and the setup.

## Why

- **One worktree per task:** several agents can work at the same time without changing each other's files.
- **The starting point matters more than the folder.** Some tools create the worktree before the agent reads `AGENTS.md`. The Claude desktop app uses `.claude/worktrees/` and may start from `main`, which can be far behind `dev`. Fighting over the folder is useless, but starting from old code causes real conflicts.
- **Update, verify, then fast-forward.** Bringing the integration branch into the task's branch first means that the verified result is exactly the one that gets integrated. If two tasks finish together, Git refuses the second fast-forward, and that task updates and verifies again. The integration branch is never broken by a combination that nobody tested.
- **No push after each task.** With several tasks in progress, constant pushes would run CI repeatedly and use up its credits. See [production.md](production.md).

## Integration branch

It is the branch where finished work comes together. The default is `dev`, and a project may use another. Use `dev` when there are deployments to production or parallel tasks. It must exist locally: `git branch dev main`.

A small project without deployments may integrate directly into `main`. In that case, remove the "Production" section from its `AGENTS.md`.

## Project setup

- **Git:** add `.worktrees/` and `.claude/worktrees/` to `.gitignore`. Check with `git check-ignore .worktrees/ .claude/worktrees/`.
- **Lint, tests and formatting:** make sure they ignore both folders. In `zzlink_web`, a warning in a worktree would fail the checks of the main checkout.
- **Main checkout:** keep the integration branch checked out in it, because the last merge happens there.
- **Claude Code:** it starts new worktrees from the repository's default branch. The `worktree.baseRef` setting with the value `"head"` makes it start from the current local commit.

## Watch out for

- A new worktree does not include ignored files, such as installed dependencies and `.env`.
- Depending on the hook manager, a new worktree has no active hooks until the dependencies are installed, and Git gives no warning.
