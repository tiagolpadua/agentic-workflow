# agentic-workflow

Practices for working with AI agents on software projects, gathered in one place so they are easy to replicate and adjust. This is a documentation repository: there is no code to install.

The first version was extracted from the `AGENTS.md` of the `zzlink_web` project.

## Contents

| Path | Purpose |
|---|---|
| [templates/AGENTS.template.md](templates/AGENTS.template.md) | Agent instructions, with placeholders to fill in for each project |
| [templates/CLAUDE.template.md](templates/CLAUDE.template.md) | Makes Claude Code read `AGENTS.md` |
| [practices/agent-instructions.md](practices/agent-instructions.md) | What to write in `AGENTS.md` and what to leave out |
| [practices/verification.md](practices/verification.md) | A single command, used by the agent, the hook and CI |
| [practices/plans-and-specs.md](practices/plans-and-specs.md) | Where plans and specs live and when to archive them |
| [practices/worktrees.md](practices/worktrees.md) | Isolated implementation, merged locally into `dev` |
| [apply.md](apply.md) | How to bring all of this to a new or existing project |
| [update.md](update.md) | How to bring changes to a project that already uses the practices |

The **templates** hold the text that goes into the projects, where they lose the `.template` suffix. The **practices** explain the reason for each rule and the setup it depends on.

## How to use

Follow [apply.md](apply.md) the first time and [update.md](update.md) after that. Both include a ready-made prompt to give to the agent.

## How to adjust a practice

1. Change the rule in the template and the explanation in the matching practice, in the same commit.
2. Explain the reason for the change in the commit message.
3. Ask for an update of the projects that should receive it, following [update.md](update.md). Nothing is propagated automatically.

When an adjustment comes up in one project and would help the others, bring it here first.
