# Tooling

## Rule

Every project has the capabilities below, whatever its technology. The practice is the capability, and the tool is only the way to get it. The guides in [stacks](../stacks/) suggest tools for each technology.

| Capability | What it must guarantee |
| --- | --- |
| Formatter | One style, applied by a tool, with a mode that only checks |
| Linter | Common mistakes are found, and warnings cause a failure |
| Type check or static analysis | Errors are found without running the program |
| Tests | One command runs them all, and another runs a single file |
| Pinned runtime | The language version is recorded in a file that tools read |
| Pinned dependencies | Everyone installs exactly the same versions, and CI fails if the record is outdated |
| Package manager settings | The rules for installing are in the repository, not on each machine |
| Editor settings | `.editorconfig` defines encoding, indentation and line endings |
| Git hooks | Light pre-commit and full pre-push, installed by the project's setup |
| Verification | A single command runs all the checks, see [verification.md](verification.md) |

## Why

- **The agent trusts what it can run.** A rule checked by a tool is followed always, and a rule written in text is followed almost always. Style rules belong in the formatter and the linter, not in `AGENTS.md`.
- **Same result everywhere.** With a pinned runtime, dependencies and settings, a failure means a problem in the code, and not a difference between machines.

## How to choose

1. **Keep the equivalent tool that the project already uses.** Replacing it only to match a guide is not an improvement.
2. **If a capability is missing, suggest the tool from the guide** of the project's technology.
3. **If there is no guide for the technology,** use the most established tool of its ecosystem for each capability, and say which ones you chose. A guide may be added here after it is tried in a project.
4. **With more than one technology in the repository,** use each guide in its folder, and a single verification command and a single hook mechanism for all.

In an existing project, a new linter or formatter may change many files. Propose it as a separate change, and make a commit only with the automatic formatting.

## Installing dependencies safely

- Commit the lock file, and install from it in CI and in new worktrees.
- Where the package manager allows it, wait a few days before accepting a new version. Most malicious versions are found and removed soon after they are published.
- Never commit access tokens in the package manager settings. Read them from an environment variable.
