# Changelog

Only changes that affect the projects. Each entry says what changed and what to do in a project that already uses the practices. Newest first.

## 2027-01-01: minimum test coverage

Unit tests must cover at least 75% of the lines of the code, and the verification command fails below that. See [Test coverage](practices/tooling.md#test-coverage).

In each project with code:

1. Add a coverage tool, if there is none. The guides in [stacks](stacks/) have the settings for each technology.
2. Measure the current coverage, counting files without tests. If it is below 75%, show the number to the user and agree on writing the missing tests or recording a deviation.
3. Set the minimum in the tool, include it in the verification command, and [prove that it fails](practices/verification.md#prove-that-it-fails).
4. Add the coverage command and the rule in "Testing scope" to `AGENTS.md`.

## 2027-01-01

First version for distribution. There is nothing to update: projects adopt it through [apply.md](apply.md).
