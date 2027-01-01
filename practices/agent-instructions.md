# Agent instructions

## Rule

The instructions live in a single file, `AGENTS.md`, at the project root. It should have at most 200 lines. `CLAUDE.md` contains only one line:

```text
@AGENTS.md
```

## Why

Several agents read `AGENTS.md`, and Claude Code imports it through that line. With two separate texts, a rule changes in one and goes stale in the other.

A symbolic link from `CLAUDE.md` to `AGENTS.md` has the same effect and is accepted where it already exists. The import is the default because symbolic links need extra setup on Windows.

The file is loaded in every session, so each line costs context, and a long file is followed less consistently. When it grows, move details to a document and link to it, saying when to read it.

## What to include

| Section | Content |
| --- | --- |
| Project overview | What the project does and its stack |
| Commands | The real commands, including how to run a single test, what to set up on each machine and what each Git hook runs |
| Architecture | Patterns the code does not make clear, with the reason |
| Testing scope | What each type of test covers, and the minimum coverage, see [tooling.md](tooling.md#test-coverage) |
| Limits and commits | See [limits.md](limits.md) |
| Choosing the track | See [superpowers.md](superpowers.md) |
| Plans and specs | See [plans-and-specs.md](plans-and-specs.md) |
| Worktrees and integration | See [worktrees.md](worktrees.md) |
| Integration with `main` | See [production.md](production.md) |
| Agentic workflow | The adopted version and the deviations, see [update.md](../update.md) |

Pay special attention to what looks like a mistake but is intentional. In `zzlink_web`, for example, the file explains why a lint rule is disabled and warns against adding `x-init`, because Alpine already calls `init()` by itself. Without this, an agent tends to "fix" what is right.

## What to leave out

- What is easy to find by reading the code, such as a complete list of files.
- Pending items and review results, which change quickly. In `zzlink_web`, they live in `REVIEW.md`.
- Change history, which belongs in Git and the changelog.
- Style rules that the formatter and the linter already check, see [tooling.md](tooling.md).

## Maintenance

Update `AGENTS.md` in the same piece of work that changes a command, a hook or the architecture.
