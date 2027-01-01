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

Git hooks, which must never be bypassed with `--no-verify`:

- **Pre-commit (light):** runs <fast fixes, such as lint and format> on staged files only.
- **Pre-push (full):** runs `<verify command>`, and a failure blocks the push.

## Architecture

### <Pattern that is not obvious from the code>

<How it works, and why it is done this way. Name what must not be "fixed".>

### Module responsibilities

| File | Purpose |
| --- | --- |
| `<path>` | <Responsibility, and the rule that must not be broken> |

### Testing scope

- **<Test type> (<tool>, `<path>`):** <what it covers>

## Superpowers

Use the Superpowers skills for features, behavior changes, refactorings and bug fixes. Only trivial edits, such as a typo, may skip them. Start with `superpowers:brainstorming`, or with `superpowers:systematic-debugging` for a bug. If the skills are not available, tell the user before continuing.

The rules in the next two sections take precedence over the defaults of the skills.

## Plans and specs

Plans live in `docs/superpowers/plans/` and their specs in `docs/superpowers/specs/`. Each of those directories has an `archived/` folder for completed work, which is history and not current instructions.

An implementation is only finished after its plan and spec are moved to `archived/`. If anything in the plan is left undone, both stay where they are.

## Worktrees

Every implementation done with Superpowers must happen in its own git worktree, never in the main checkout. Worktrees live in `.worktrees/` at the project root, which is git-ignored. Use `git worktree add` even if a native worktree tool is available, because native tools may use another folder.

1. Commit the spec and the plan to the local `dev` branch.
2. Create the worktree from `dev`: `git worktree add .worktrees/<name> -b <branch> dev`
3. Install the dependencies and implement the work there.
4. Run `<verify command>`.
5. Move the plan and the spec to their `archived/` folders with `git mv`, and commit.
6. From the main checkout, merge the branch into the local `dev` branch, without opening a pull request, and run `<verify command>` again. Do not push unless asked.
7. Delete the worktree and the branch: `git worktree remove .worktrees/<name>` and `git branch -d <branch>`

<!-- agentic-workflow: <commit> -->
