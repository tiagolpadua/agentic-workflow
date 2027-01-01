# Plans and specs

## Rule

| Document | In progress | Completed |
| --- | --- | --- |
| Spec: what to do and why | `docs/superpowers/specs/` | `docs/superpowers/specs/archived/` |
| Plan: how to do it, in steps | `docs/superpowers/plans/` | `docs/superpowers/plans/archived/` |

Only the full track has a spec and a plan, see [superpowers.md](superpowers.md). Finishing that work includes moving both to `archived/`. It is not done until they are there.

## Why

Only open work stays outside `archived/`. An agent in a new session can then tell what is left to do, and does not mistake an old plan for a current instruction.

## Project setup

Create both `archived/` folders when adopting the practice. Git does not keep empty folders, so add a `.gitkeep` to each:

```bash
mkdir -p docs/superpowers/{specs,plans}/archived
touch docs/superpowers/{specs,plans}/archived/.gitkeep
```

## When to commit and archive

1. **Before creating the worktree,** commit the spec and the plan to the integration branch. A new worktree only contains committed files. If the session is already in a worktree, commit them there.
2. **After the implementation and before the final verification,** archive both in the worktree and commit. The code and the archiving are then verified and integrated together.

```bash
git mv docs/superpowers/specs/<spec>.md docs/superpowers/specs/archived/
git mv docs/superpowers/plans/<plan>.md docs/superpowers/plans/archived/
```

Check the code, not just the ticked boxes in the plan. If anything is left over, the plan stays open.

## Names

Files start with the date, and the spec ends in `-design`:

- `specs/YYYY-MM-DD-<topic>-design.md`
- `plans/YYYY-MM-DD-<topic>.md`

Use the same topic in both, so the pair is easy to find.

The folders and names are those of Superpowers. The `archived/` folders are our own convention, so they must be stated in `AGENTS.md`.
