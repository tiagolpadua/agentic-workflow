# agentic-workflow

Practices for working with AI agents on software projects in any technology, gathered in one place so they are easy to replicate and adjust. This is a documentation repository: projects do not install anything from it.

The first version was extracted from the `AGENTS.md` of the `zzlink_web` project.

## Contents

| Path | Purpose |
| --- | --- |
| [templates/AGENTS.template.md](templates/AGENTS.template.md) | Agent instructions, with placeholders to fill in for each project |
| [templates/CLAUDE.template.md](templates/CLAUDE.template.md) | Makes Claude Code read `AGENTS.md` |
| [practices/agent-instructions.md](practices/agent-instructions.md) | What to write in `AGENTS.md` and what to leave out |
| [practices/superpowers.md](practices/superpowers.md) | The development flow and its three tracks, guided by the Superpowers skills |
| [practices/verification.md](practices/verification.md) | A single verification command, light pre-commit and full pre-push |
| [practices/tooling.md](practices/tooling.md) | What every project needs: formatter, linter, tests with minimum coverage, pinned versions, hooks |
| [practices/plans-and-specs.md](practices/plans-and-specs.md) | Where plans and specs live, and archiving them when finished |
| [practices/worktrees.md](practices/worktrees.md) | One worktree per task, integrated locally without a push |
| [practices/production.md](practices/production.md) | How finished work reaches `main`: pull request or local merge |
| [practices/limits.md](practices/limits.md) | What the agent does alone, what it asks first, and commit messages |
| [stacks/javascript.md](stacks/javascript.md) | Suggested tools for JavaScript and TypeScript, including `.npmrc` |
| [stacks/python.md](stacks/python.md) | Suggested tools for Python |
| [stacks/java.md](stacks/java.md) | Suggested tools for Java |
| [stacks/flutter.md](stacks/flutter.md) | Suggested tools for Flutter |
| [skills/align-practices/SKILL.md](skills/align-practices/SKILL.md) | A shortcut that gets the latest version and starts the alignment |
| [apply.md](apply.md) | How to bring all of this to a new or existing project |
| [update.md](update.md) | How to bring changes to a project that already uses the practices |
| [CHANGELOG.md](CHANGELOG.md) | What changed for the projects in each version, used by the updates |
| [REVIEW.md](REVIEW.md) | Pending items and proposals about this repository |
| [scripts/check-version.mjs](scripts/check-version.mjs) | Refuses a push or pull request to `main` without a new version and its changelog entry |

The **templates** hold the text that goes into the projects, where they lose the `.template` suffix. The **practices** explain the reason for each rule and the setup it depends on, without assuming a technology. The **stacks** suggest the tools for each one. What an agent needs in order to act must be in the template, because agents in the projects do not read the practices.

## How to use

Open an AI agent in the project you want to align and ask, in any language:

> Align this project's practices with <https://github.com/tiagolpadua/agentic-workflow>

The same request works the first time and every time after that. The path of a local clone also works in place of the URL.

### With a skill

In agents that support skills, install the `align-practices` skill once per machine:

```bash
npx skills add tiagolpadua/agentic-workflow --skill align-practices -g
```

Then ask for the alignment without the URL, or use `/align-practices` in Claude Code. The skill always gets the latest published version, so it does not need to be updated with each release.

The [`skills`](https://github.com/vercel-labs/skills) tool is not part of this repository. It needs Node 22.20 or later, and sends anonymous telemetry unless `DISABLE_TELEMETRY=1` is set. Without it, copy the `skills/align-practices` folder to the skills folder of your agent, which is `~/.claude/skills/` in Claude Code.

## If you are an agent asked to align a project

The project to change is the one you were opened in, not this repository.

### Get the published version

Projects only receive published versions, and the default branch or a local clone may have unpublished work. So get a copy of the latest version first.

If you were given a URL, clone it into `<path>`, a new temporary folder outside the project. The clone needs the full history, because updates compare versions. If it fails, stop and tell the user.

```bash
git clone --bare <url> <path>
```

Then, with the URL or with a local path:

```bash
git -C <path> fetch --tags origin
git -C <path> tag --list 'v*' --sort=-v:refname  # The first line is <latest>
mkdir -p <source>
git -C <path> archive <latest> | tar -x -C <source>
```

- `<path>` is the `agentic-workflow` folder, or its temporary clone.
- `<latest>` is the tag of the latest version, such as `v1.1.0`.
- `<source>` is a new temporary folder, outside both repositories.

If the fetch fails, use the tags that exist locally and tell the user that there may be a newer version. If there are no tags, stop and tell the user.

From here on, read every file from `<source>`, including `apply.md` and `update.md`.

### Choose the procedure

Look for the "Agentic workflow" section in the project's `AGENTS.md`:

| Situation | Follow |
| --- | --- |
| The section is missing, or there is no `AGENTS.md` | [apply.md](apply.md) |
| The section has a version or a commit | [update.md](update.md) |

In both cases, show what you intend to change and wait for approval before changing any file.

## How to adjust a practice

Run `npm install` once per clone. It installs the Git hooks that check the Markdown formatting.

1. Try the change in one project, and record it there as a deviation.
2. If it works, bring it here: the rule in the template, the explanation in the matching practice and an entry under `## Unreleased` in [CHANGELOG.md](CHANGELOG.md), all in the same commit on `dev`.
3. Publish it in a [release](AGENTS.md#releases). Projects only receive published versions.
4. Ask for the alignment again in each project that should receive it. Nothing is propagated automatically. In the first project, the deviation is then removed.
