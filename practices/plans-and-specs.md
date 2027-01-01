# Plans and specs

The archiving rule is in the "Plans and specs" section of the [template](../templates/AGENTS.template.md). This page explains the reason and the setup.

## Documents

| Document | In progress | Completed |
| --- | --- | --- |
| Spec: what to do and why | `docs/superpowers/specs/` | `docs/superpowers/specs/archived/` |
| Plan: how to do it, in steps | `docs/superpowers/plans/` | `docs/superpowers/plans/archived/` |

Only the full track has a spec and a plan, see [superpowers.md](superpowers.md).

## Why

Only open work stays outside `archived/`. An agent in a new session can then tell what is left to do, and does not mistake an old plan for a current instruction.

## Project setup

Create both `archived/` folders when adopting the practice. Git does not keep empty folders, so add a `.gitkeep` to each:

```bash
mkdir -p docs/superpowers/{specs,plans}/archived
touch docs/superpowers/{specs,plans}/archived/.gitkeep
```

## Why in this order

- **Committed before the worktree is created,** because a new worktree only contains committed files.
- **Archived before the final verification,** so that the code and the archiving are verified and integrated together.

When archiving, check the code, not just the ticked boxes in the plan.

## Names

Files start with the date, and the spec ends in `-design`:

- `specs/YYYY-MM-DD-<topic>-design.md`
- `plans/YYYY-MM-DD-<topic>.md`

Use the same topic in both, so the pair is easy to find.

The folders and names are those of Superpowers. The `archived/` folders are our own convention, so they must be stated in `AGENTS.md`.
