# Superpowers

## Rule

Development is guided by the [Superpowers](https://github.com/obra/superpowers) plugin. How much of it applies depends on the track, defined in the "Choosing the track" section of the [template](../templates/AGENTS.template.md):

| Track | Skills |
| --- | --- |
| Trivial | None |
| Light | `systematic-debugging` for bugs, `test-driven-development` and `verification-before-completion` |
| Full | The whole flow below |

## Why

The skills make the agent understand the request, write down the decision and prove the result, instead of jumping straight to code. A spec and a plan are worth their cost when there is something to decide. For a small fix they only add paperwork, and a rule that is often broken weakens the others.

The track depends on risk because a one-line change to a permission can do more harm than a large change to a test.

## The full flow

| Step | Skill | Result |
| --- | --- | --- |
| 1. Understand and design | `superpowers:brainstorming` | Approved spec |
| 2. Plan | `superpowers:writing-plans` | Approved plan |
| 3. Isolate | `superpowers:using-git-worktrees` | Worktree that starts from the integration branch, see [worktrees.md](worktrees.md) |
| 4. Implement | `superpowers:subagent-driven-development` or `superpowers:executing-plans`, with `superpowers:test-driven-development` | Tested and reviewed code |
| 5. Archive | None, it is a rule of ours | Plan and spec in `archived/`, see [plans-and-specs.md](plans-and-specs.md) |
| 6. Verify | `superpowers:verification-before-completion` | Full verification passing, see [verification.md](verification.md) |
| 7. Integrate | `superpowers:finishing-a-development-branch`, without its menu | Work in the integration branch, worktree removed |

## Where our rules override the skills

Superpowers gives priority to the project's instructions, so the template states each of these differences:

| Topic | Skill default (version 7.0.2) | Our rule |
| --- | --- | --- |
| Small changes | Brainstorming and a short design | The light track has neither |
| Creating the worktree | Prefers the agent's native tool | `git worktree add` in `.worktrees/`, unless the session is already in a worktree |
| Starting point | The current branch | The integration branch |
| Plan and spec when done | Stay where they are | Move to `archived/` |
| Integration | Asks: merge, pull request or keep | Fast-forward into the integration branch, without asking or pushing |

Review this table when the plugin gets a new major version.

## Setup

Superpowers is installed in the agent, not in the project. Each person installs it once per agent. In Claude Code:

```text
/plugin install superpowers@claude-plugins-official
```

For other agents, see the plugin's [README](https://github.com/obra/superpowers#installation).
