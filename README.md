# agentic-workflow

Practices for working with AI agents on software projects, gathered in one place so they are easy to replicate and adjust. This is a documentation repository: projects do not install anything from it.

The first version was extracted from the `AGENTS.md` of the `zzlink_web` project.

## Contents

| Path | Purpose |
| --- | --- |
| [templates/AGENTS.template.md](templates/AGENTS.template.md) | Agent instructions, with placeholders to fill in for each project |
| [templates/CLAUDE.template.md](templates/CLAUDE.template.md) | Makes Claude Code read `AGENTS.md` |
| [practices/agent-instructions.md](practices/agent-instructions.md) | What to write in `AGENTS.md` and what to leave out |
| [practices/superpowers.md](practices/superpowers.md) | The development flow and its three tracks, guided by the Superpowers skills |
| [practices/verification.md](practices/verification.md) | A single verification command, light pre-commit and full pre-push |
| [practices/plans-and-specs.md](practices/plans-and-specs.md) | Where plans and specs live, and archiving them when finished |
| [practices/worktrees.md](practices/worktrees.md) | One worktree per task, integrated locally without a push |
| [practices/production.md](practices/production.md) | Pull request to `main`, only to deploy to production |
| [apply.md](apply.md) | How to bring all of this to a new or existing project |
| [update.md](update.md) | How to bring changes to a project that already uses the practices |
| [REVIEW.md](REVIEW.md) | Open findings and proposals about this repository |

The **templates** hold the text that goes into the projects, where they lose the `.template` suffix. The **practices** explain the reason for each rule and the setup it depends on. What an agent needs in order to act must be in the template, because agents in the projects do not read the practices.

## How to use

Open an AI agent in the project you want to align and ask, in any language:

> Align this project's practices with `<path to agentic-workflow>`

The same request works the first time and every time after that.

## If you are an agent asked to align a project

The project to change is the one you were opened in, not this repository. Look for the line `<!-- agentic-workflow: <commit> -->` in the project's `AGENTS.md`:

| Situation | Follow |
| --- | --- |
| The line is missing, or there is no `AGENTS.md` | [apply.md](apply.md) |
| The line has a commit | [update.md](update.md) |

In both cases, show what you intend to change and wait for approval before changing any file.

## How to adjust a practice

Run `npm install` once per clone. It installs the Git hooks that check the Markdown formatting.

1. Change the rule in the template and the explanation in the matching practice, in the same commit.
2. Explain the reason for the change in the commit message.
3. Commit it, then ask for the alignment again in each project that should receive it. Nothing is propagated automatically.

When an adjustment comes up in one project and would help the others, bring it here first.
