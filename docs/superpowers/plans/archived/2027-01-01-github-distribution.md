# Alignment from GitHub Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Align a project from the GitHub URL, or with the `align-practices` skill, without a local clone.

**Architecture:** A URL becomes a temporary bare clone that takes the place of `<path>`, so the procedures stay the same. The skill makes that clone and sends the agent to the README of the latest version.

**Tech Stack:** Markdown and Git.

**Spec:** [2027-01-01-github-distribution-design.md](../../specs/archived/2027-01-01-github-distribution-design.md)

## Global Constraints

- Everything in English. Conventional Commits, with the reason in the message. Never use `--no-verify`.
- The skill does not repeat the procedure: neither the choice between applying and updating, nor the approval rule.
- The request with a local path still works.
- The release is not part of this plan. It waits for the maintainer.

## Review Focus

1. No network: the agent stops, and does not align from what it knows.
2. The agent was opened in `agentic-workflow` itself: it stops.
3. The project recorded an old version: the clone has the tags and the history to compare.
4. Unpublished work in the repository: it never reaches a project.

---

### Task 1: Accept the URL

**Files:** Modify `README.md`, `apply.md`, `update.md`.

- [x] In "How to use", the request shows the GitHub URL, with the local path as the alternative.
- [x] In "Get the published version", a first step for a URL: `git clone --bare <url> <path>`, with `<path>` as a new temporary folder. If it fails, stop and tell the user.
- [x] `apply.md` and `update.md` describe `<path>` as the folder or its temporary clone.
- [x] `npm run verify` passes. Commit.

### Task 2: The skill

**Files:** Create `skills/align-practices/SKILL.md`. Modify `README.md` (installation and table), `AGENTS.md` ("Layout") and `CHANGELOG.md` (`## Unreleased`, with nothing to do in the projects).

- [x] Run an agent with only the URL in a sample project, and record what goes wrong.
- [x] Write the skill: stop in `agentic-workflow` itself, clone, read `README.md` from the latest tag and follow "If you are an agent asked to align a project".
- [x] Run an agent with the skill in an equal project, against a local copy of the repository with this work tagged. It reads only the tagged version, follows `apply.md`, and changes nothing before approval.
- [x] `npx skills add <worktree> --list` shows `align-practices`.
- [x] `npm run verify` passes. Commit.

### Task 3: Finish

- [x] Compare the result with the spec, archive both documents, run `npm run verify` and commit.
