# Plans and specs

## Rule

| Document | In progress | Completed |
|---|---|---|
| Spec: what to do and why | `docs/superpowers/specs/` | `docs/superpowers/specs/archived/` |
| Plan: how to do it, in steps | `docs/superpowers/plans/` | `docs/superpowers/plans/archived/` |

When the plan is **completely** implemented, move the plan and its spec together.

## Why

Only open work stays outside `archived/`. An agent in a new session can then tell what is left to do, and does not mistake an old plan for a current instruction.

## Names

Files start with the date, and the spec ends in `-design`:

- `specs/YYYY-MM-DD-<topic>-design.md`
- `plans/YYYY-MM-DD-<topic>.md`

Use the same topic in both, so the pair is easy to find.

## Dependency

The paths are those of the [Superpowers](https://github.com/obra/superpowers) plugin, which creates these documents. The `archived/` folder is a convention of these projects, so it must be stated in `AGENTS.md`.

## When archiving

- Check the code, not just the ticked boxes in the plan.
- Use `git mv`.
- If anything is left over, the plan stays open.
