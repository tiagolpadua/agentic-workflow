# Changelog

What changed for the projects in each version, and what to do in a project that already uses the practices. Newest first.

- **Patch** (`1.0.1`): nothing to do in the projects.
- **Minor** (`1.1.0`): there is something new to apply.
- **Major** (`2.0.0`): a rule already adopted changed or was removed.

## 2.1.0 (2027-01-01)

### Protection of `main` when the deployment does not wait for CI

Some hosting services publish every commit in `main` without looking at CI, so a merge with failing checks goes straight to production. See [Deployment that does not wait for CI](practices/production.md#deployment-that-does-not-wait-for-ci).

In each project that reaches `main` through a pull request:

1. Find out whether the deployment waits for CI. If it does, there is nothing to do.
2. If it does not, add to the step of "Integration with `main`" that waits for CI that the deployment does not wait for it, and never to merge while it is pending or failing.
3. Propose protecting `main` to the user, with the settings in the practice. It changes the remote repository, so do it only with their approval.

## 2.0.1 (2027-01-01)

### Alignment from GitHub

The alignment can be requested with the GitHub URL or with the `align-practices` skill, without a local clone. See [How to use](README.md#how-to-use).

Nothing to do in the projects.

## 2.0.0 (2027-01-01)

### Two paths to `main`

Work happens only in the integration branch, or in worktrees that are integrated into it, and never directly in `main`. Each project chooses how finished work reaches `main`: a pull request, for projects in production, or a local merge. See [Choosing the path](practices/production.md#choosing-the-path).

In each project:

1. If it works directly in `main`, first run `git switch -c dev main` in the main checkout. Do this update from `dev` and integrate it into `dev`, even if the current `AGENTS.md` says `main`. In "Choosing the track" and "Worktrees and integration", replace `main` with `dev` wherever it is the integration branch, or add those sections if they are missing.
2. Choose the path with the user. A project that already uses pull requests keeps them by default.
3. In `AGENTS.md`, replace the "Production" section, or add one if there is none, with the chosen version of "Integration with `main`" from the template, without the suffix in the heading. With the local merge, also remove the sentence about CI in "Commands", unless the project has CI on pull requests. Keep what is specific to the project, such as how it raises the version.
4. Update the reference to "Production" in "Choosing the track", and the two items that changed in "Limits": merging into `main` only when the user asks, and never committing directly to it.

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
