# Tooling

## Rule

Every project has the capabilities below, whatever its technology. The practice is the capability, and the tool is only the way to get it. The guides in [stacks](../stacks/) suggest tools for each technology.

| Capability | What it must guarantee |
| --- | --- |
| Formatter | One style, applied by a tool, with a mode that only checks |
| Linter | Common mistakes are found, and warnings cause a failure |
| Type check or static analysis | Errors are found without running the program |
| Tests | One command runs them all, and another runs a single file |
| Test coverage | Unit tests cover at least 75% of the lines, and the verification fails below that, see [Test coverage](#test-coverage) |
| Pinned runtime | The language version is recorded in a file that tools read |
| Pinned dependencies | Everyone installs exactly the same versions, and CI fails if the record is outdated |
| Package manager settings | The rules for installing are in the repository, not on each machine |
| Editor settings | `.editorconfig` defines encoding, indentation and line endings |
| Git hooks | Light pre-commit and full pre-push, installed by the project's setup |
| Verification | A single command runs all the checks, see [verification.md](verification.md) |

## Why

- **The agent trusts what it can run.** A rule checked by a tool is followed always, and a rule written in text is followed almost always. Style rules belong in the formatter and the linter, not in `AGENTS.md`.
- **Same result everywhere.** With a pinned runtime, dependencies and settings, a failure means a problem in the code, and not a difference between machines.

## Test coverage

Every project with code has a tool that measures the coverage of its unit tests. The minimum is 75% of the lines. Below that, the verification command fails, and with it the pre-push hook and CI.

- **The tool enforces the minimum.** The number is in its settings, in the repository. A report that someone has to read does not block anything.
- **All the project's code counts,** including files that no test loads. Many tools ignore those files by default, and the result looks better than it is.
- **Only unit tests count.** Browser and integration tests run through a lot of code without checking each part of it, so they are left out of the measurement.
- **Exclude only what is not written by hand,** such as generated code. Any other exclusion is a deviation, with its reason.
- **The minimum is not the goal.** Coverage shows which code was never run, not whether the tests check the right thing. Tests without assertions raise the number and protect nothing.

The minimum applies to the whole project, and only when everything runs: running a single test file must not fail because of coverage.

If an existing project is below 75%, tell the user the current number before turning the check on, because it will block every push. Write the missing tests first, or record a deviation if the user decides so.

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
