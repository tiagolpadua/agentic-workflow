# Superpowers

## Rule

Development is guided by the [Superpowers](https://github.com/obra/superpowers) plugin. Features, behavior changes, refactorings and bug fixes go through its skills. Only trivial edits, such as a typo, may skip them.

## Why

The skills make the agent understand the request, write down the decision and prove the result, instead of jumping straight to code. With the same plugin everywhere, the process is the same in every project.

## The flow

| Step | Skill | Result |
| --- | --- | --- |
| 1. Understand and design | `superpowers:brainstorming` | Approved spec |
| 2. Plan | `superpowers:writing-plans` | Approved plan |
| 3. Isolate | `superpowers:using-git-worktrees` | Worktree in `.worktrees/`, see [worktrees.md](worktrees.md) |
| 4. Implement | `superpowers:subagent-driven-development` or `superpowers:executing-plans`, with `superpowers:test-driven-development` | Tested code |
| 5. Verify | `superpowers:verification-before-completion` | Full verification passing, see [verification.md](verification.md) |
| 6. Archive | None, it is a rule of ours | Plan and spec in `archived/`, see [plans-and-specs.md](plans-and-specs.md) |
| 7. Integrate | `superpowers:finishing-a-development-branch` | Branch merged into `dev`, worktree removed |

For a bug, start with `superpowers:systematic-debugging` to find the cause before proposing a fix.

## Where our rules override the skills

Superpowers gives priority to the project's instructions, so these differences must be stated in `AGENTS.md`:

| Topic | Skill default (version 7.0.2) | Our rule |
| --- | --- | --- |
| Creating the worktree | Prefers the agent's native tool, which may use another folder | `git worktree add`, always in `.worktrees/` |
| Starting point | The current branch | The local `dev` branch |
| Plan and spec when done | Stay where they are | Move to `archived/` |
| Integration | Asks: merge, pull request or keep | Merge into the local `dev` |

## Setup

Superpowers is installed in the agent, not in the project. Each person installs it once per agent. In Claude Code:

```text
/plugin install superpowers@claude-plugins-official
```

For other agents, see the plugin's [README](https://github.com/obra/superpowers#installation).
