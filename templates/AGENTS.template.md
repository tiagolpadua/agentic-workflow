# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

## Project overview

<What the project is, who uses it and what it does, in two or three sentences.>

**Stack:** <language, framework and main libraries>

## Commands

```bash
<dev command>      # <what it does, and the local URL if there is one>
<build command>    # <what it does and where the output goes>
<lint command>     # <what it checks>
<test command>     # <what it runs>

<verify command>   # Everything: <list of the steps it runs>

# Run a single test file
<single test command>

# Once per machine
<setup command>
```

Run `<verify command>` before considering a change done. CI runs the same command.

Pre-commit hook runs <fast fixes, such as lint and format> on staged files.

Pre-push hook runs `<verify command>`, and a failure blocks the push.

## Architecture

### <Pattern that is not obvious from the code>

<How it works, and why it is done this way. Name what must not be "fixed".>

### Module responsibilities

| File | Purpose |
|---|---|
| `<path>` | <Responsibility, and the rule that must not be broken> |

### Testing scope

- **<Test type> (<tool>, `<path>`):** <what it covers>

## Plans and specs

Plans live in `docs/superpowers/plans/` and their specs in `docs/superpowers/specs/`. When a plan is completely implemented, move both the plan and its spec to the `archived/` folder inside each of those directories.

## Worktrees

All implementation work on plans, and any other implementation done with superpowers, must happen in a separate git worktree, never in the main checkout. Worktrees live in `.worktrees/` at the project root, which is git-ignored.

1. Create the worktree from the local `dev` branch: `git worktree add .worktrees/<name> -b <branch> dev`
2. Implement the plan there.
3. When the work is finished, merge the branch into the local `dev` branch.
4. After the merge, delete the worktree: `git worktree remove .worktrees/<name>`

<!-- agentic-workflow: <commit> -->
