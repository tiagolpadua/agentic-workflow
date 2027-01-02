# Alignment from GitHub and the align-practices skill

## Intent

Aligning a project takes a local clone of this repository and a request with its path. The maintainer finds that too manual. The request should work without a clone and without remembering a path.

## Goals

- The alignment works with the GitHub URL, in any agent that can run Git.
- In agents that support skills, a short command starts it: `/align-practices` in Claude Code.
- The request with a local path still works.

## Non-goals

- An npm package of our own. Copying files does not do the work, which is to examine the project, compare and propose.
- Updating projects automatically, or without approval.
- A Claude Code plugin.

**This fails if** the skill repeats the procedure and the two drift apart, or a project receives unpublished work.

## Approaches

| Approach | Trade-off |
| --- | --- |
| A. GitHub URL only | Nothing to install, but the sentence with the URL has to be pasted every time |
| **B. GitHub URL and a thin skill (chosen)** | A short command. It is installed once per machine, and only works in agents that support skills |
| C. Our own npm package | A familiar command, but one more place to publish, Node in every project, and an agent is still needed |

The maintainer chose B, and chose not to wait for the test in a real project listed in `REVIEW.md`. The skill only points to the README, so what the test changes in the procedure should not affect it.

## Design

### GitHub URL

Only "Get the published version" in `README.md` gets a new step. When the request has a URL, the agent first runs `git clone --bare <url> <path>`, where `<path>` is a new temporary folder. The remaining steps are the same.

- The clone has the full history, because `update.md` compares two versions.
- It is bare, so there are no checked out files to read by mistake instead of those of the published version.
- If the clone fails, the agent stops and tells the user.

"How to use" shows the request with the URL first, and the local path as the alternative. `apply.md` and `update.md` describe `<path>` as the `agentic-workflow` folder or its temporary clone.

### Skill

`skills/align-practices/SKILL.md` has the name, a description that says when to use it, and a body of a few lines:

1. The project to change is the one the agent was opened in. If it is `agentic-workflow` itself, stop.
2. Clone the repository from its GitHub URL, as above, and read `README.md` from the latest version tag.
3. Follow its section for agents asked to align a project.

It does not repeat the choice between applying and updating, nor the approval rule: the README has both.

### Installation

The README documents one command, which uses the open source `skills` tool and installs from GitHub for every project of the user:

```bash
npx skills add tiagolpadua/agentic-workflow --skill align-practices -g
```

It also says that the tool needs Node 22.20 or later, sends anonymous telemetry unless `DISABLE_TELEMETRY=1` is set, and that copying the folder to `~/.claude/skills/` is enough in Claude Code.

### Other files

- `README.md`: the skill in the table of contents, and the sentence "projects do not install anything from it" stays true, because the skill is installed for the user.
- `AGENTS.md`: `skills/` in "Layout", as content to distribute and not instructions for this repository.
- `CHANGELOG.md`: an entry that says there is nothing to do in the projects, so the release is a patch.

## Verification

- `npm run verify` passes.
- `npx skills add <worktree> --list` finds the skill.
- From an empty temporary folder, the documented Git commands get version `2.0.0` from the URL, and the `git diff` of `update.md` works in the bare clone.
- After the release, the maintainer runs `/align-practices` in a real project. This also starts the test in `REVIEW.md`.

The installation and the skill only work from GitHub after the release, because both read `main` or its tags.

## Left to the builder

The exact wording, within the conventions of `AGENTS.md`.
