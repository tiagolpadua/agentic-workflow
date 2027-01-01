# Agent instructions

## Rule

The instructions live in a single file, `AGENTS.md`, at the project root. `CLAUDE.md` contains only one line:

```text
@AGENTS.md
```

## Why

Several agents read `AGENTS.md`, and Claude Code imports it through that line. With two separate texts, a rule changes in one and goes stale in the other.

## What to include

| Section | Content |
| --- | --- |
| Project overview | What the project does and its stack |
| Commands | The real commands, including how to run a single test, what to set up on each machine and what each Git hook runs |
| Architecture | Patterns the code does not make clear, with the reason |
| Testing scope | What each type of test covers |
| Choosing the track | See [superpowers.md](superpowers.md) |
| Plans and specs | See [plans-and-specs.md](plans-and-specs.md) |
| Worktrees and integration | See [worktrees.md](worktrees.md) |
| Production | See [production.md](production.md) |

Pay special attention to what looks like a mistake but is intentional. In `zzlink_web`, for example, the file explains why a lint rule is disabled and warns against adding `x-init`, because Alpine already calls `init()` by itself. Without this, an agent tends to "fix" what is right.

## What to leave out

- What is easy to find by reading the code, such as a complete list of files.
- Pending items and review results, which change quickly. In `zzlink_web`, they live in `REVIEW.md`.
- Change history, which belongs in Git and the changelog.

## Maintenance

Update `AGENTS.md` in the same piece of work that changes a command, a hook or the architecture.
