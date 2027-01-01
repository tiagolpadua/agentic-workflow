# Changelog

What changed for the projects in each version, and what to do in a project that already uses the practices. Newest first.

- **Patch** (`1.0.1`): nothing to do in the projects.
- **Minor** (`1.1.0`): there is something new to apply.
- **Major** (`2.0.0`): a rule already adopted changed or was removed.

## 1.2.0 (2027-01-01)

### Title and description in the production pull request

`gh pr create` fails without a title and a description when an agent runs it, because there is no terminal to ask for them.

In each project with a "Production" section in `AGENTS.md`, add to the step that opens the pull request that the command needs `--title` and `--body`, describing what will be deployed.

## 1.1.0 (2027-01-01)

### Numbered versions

Projects now follow numbered versions of this repository, instead of commits, and only receive published versions. See [update.md](update.md#version-record).

In each project, after applying the entries that are new to it, replace the commit in the "Agentic workflow" section of `AGENTS.md` with the version, such as `- Version: 1.1.0`.

## 1.0.0 (2027-01-01)

### Minimum test coverage

Unit tests must cover at least 75% of the lines of the code, and the verification command fails below that. See [Test coverage](practices/tooling.md#test-coverage).

In each project with code:

1. Add a coverage tool, if there is none. The guides in [stacks](stacks/) have the settings for each technology.
2. Measure the current coverage, counting files without tests. If it is below 75%, show the number to the user and agree on writing the missing tests or recording a deviation.
3. Set the minimum in the tool, include it in the verification command, and [prove that it fails](practices/verification.md#prove-that-it-fails).
4. Add the coverage command and the rule in "Testing scope" to `AGENTS.md`.

### First version

First version for distribution. There is nothing to update: projects adopt it through [apply.md](apply.md).
