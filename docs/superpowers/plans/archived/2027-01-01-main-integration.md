# Integration with `main` Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Let each project choose how finished work reaches `main`: a pull request that triggers the deployment, or a local merge.

**Architecture:** The template has one version of the section for each path, and `apply.md` tells the agent to keep only the chosen one. The practices explain the choice.

**Tech Stack:** Markdown only.

**Spec:** [2027-01-01-main-integration-design.md](../../specs/archived/2027-01-01-main-integration-design.md)

## Global Constraints

- Everything in English. Conventional Commits, with the reason in the message. Never use `--no-verify`.
- No rebase on any path. Pull requests use a merge commit, and local merges use `--ff-only`.
- The integration branch is `dev` by default, may have another name, and is never `main`.
- `practices/production.md` keeps its name.
- The release itself (`2.0.0`) is not part of this plan. It waits for the maintainer.

## Review Focus

There is no code. These are the cases to walk through by reading, in Task 2:

1. A project in production that chooses the local merge: it is warned that the push deploys without CI.
2. A project without a remote: no step fails for lack of `origin`.
3. `main` has commits that the integration branch does not: the agent stops instead of creating a merge commit.
4. A project that works directly in `main` today: it is told to create `dev`.
5. A project that later goes to production: it knows where to get the other path.

---

### Task 1: Template and practices

**Files:**

- Modify: `templates/AGENTS.template.md` ("Limits", "Choosing the track", "Production")
- Modify: `practices/production.md`, `practices/worktrees.md`, `practices/limits.md`, `practices/verification.md`, `practices/agent-instructions.md`, `README.md`

**Interfaces:**

- Produces: the template headings ``## Integration with `main` (pull request)`` and ``## Integration with `main` (local merge)``, and the heading `## Choosing the path` in `practices/production.md`.

- [ ] **Step 1: Change "Limits" and "Choosing the track" in the template**

- "Only when the user asks" becomes: push, open a pull request, merge into `main` or deploy.
- "Never" becomes: commit directly to `main`, commit secrets, or show them in logs and replies.
- In "Choosing the track", the reference to "Production" becomes "Integration with `main`".

- [ ] **Step 2: Replace "Production" in the template with the two versions**

```markdown
## Integration with `main` (pull request)

`main` is what runs in production. It only changes through a pull request from `<integration branch>`, and only when the user asks for a deployment. Merging the pull request triggers the deployment.

1. Run `<verify command>` on `<integration branch>`.
2. <How to raise the version and update the changelog, if the project does it.>
3. Push `<integration branch>` and open the pull request: `gh pr create --base main --head <integration branch>`, with `--title` and `--body` describing what will be deployed. Without them, the command fails when an agent runs it.
4. Wait for CI to pass. Leave the merge to the user, unless they ask for it. Use a merge commit, not squash or rebase, so that the two branches do not diverge.
5. After the merge, bring `main` back: run `git fetch origin` and `git merge origin/main` on `<integration branch>`.

While the pull request is open, push to `<integration branch>` only to fix it, because each push runs CI again and changes what will be deployed.

## Integration with `main` (local merge)

`main` only receives finished work from `<integration branch>`, through a local merge, and only when the user asks. <If a push to `main` deploys the project: The push in step 4 deploys to production, and CI does not run before it.>

1. Run `<verify command>` on `<integration branch>`.
2. <How to raise the version and update the changelog, if the project does it.>
3. In the main checkout, without local changes, run `git switch main` and `git merge --ff-only <integration branch>`. If there is a remote, run `git fetch origin` and `git merge --ff-only origin/main` before the merge. If Git refuses any of them, go back to `<integration branch>`, stop and ask.
4. If there is a remote, run `git push origin main <integration branch>`.
5. Run `git switch <integration branch>`.
```

- [ ] **Step 3: Rewrite `practices/production.md`**

The title becomes ``# Integration with `main` ``, and the introduction says that the template has one version of the section for each path. The sections:

- "Choosing the path", with this table, and then: the choice belongs to the project. When it goes to production, replace the section in its `AGENTS.md` with the pull request version of the template, and set up CI and the protection of `main`.

  | Path | When | Price |
  | --- | --- | --- |
  | Pull request | The project is in production. The merge triggers the deployment | CI and one more step in each deployment |
  | Local merge | The project is not in production yet, or prefers a faster flow | No clean environment checks the work. In production, the push deploys without CI |

- "Why", for both paths: no direct commits to `main`, because it would receive work that was not verified with the rest, and the branches would diverge. Only when the user asks. No rebase: GitHub's "Rebase and merge" always creates new commits, and the integration branch would need a force push after each pull request, which breaks the open worktrees. With `--ff-only`, both branches end in the same commit.
- "Why", for the pull request: the existing items about pull requests only from the integration branch, CI only on them, and the merge commit.
- "The price of this choice" and "Project setup" stay, and say that they are about the pull request. "Project setup" adds, for the local merge: protect `main` from force pushes and deletion, if there is a remote.

- [ ] **Step 4: Adjust the other pages**

- `practices/worktrees.md`, "Integration branch": the default is `dev`, and a project may use another name, but never `main`, even without deployments. Remove the paragraph about small projects, and link to `production.md#choosing-the-path`.
- `practices/limits.md`: add to "Why" the reason for never committing directly to `main`, with a link to `production.md`.
- `practices/verification.md`: the CI row starts with "CI, on pull requests to `main`, if the project uses them".
- `practices/agent-instructions.md`: the "Production" row becomes "Integration with `main`".
- `README.md`: the description of `production.md` becomes "How finished work reaches `main`: pull request or local merge".

- [ ] **Step 5: Check and commit**

Run: `grep -rn '"Production"' templates practices README.md`. Expected: no output.

Run: `npm run verify`. Expected: 0 issues, 12 tests passing.

```bash
git add templates practices README.md
git commit -m "docs: let each project choose how work reaches main"
```

### Task 2: Procedures and changelog

**Files:**

- Modify: `apply.md`, `CHANGELOG.md`
- Move: this plan and its spec to the `archived/` folders

**Interfaces:**

- Consumes: the headings from Task 1.

- [ ] **Step 1: Update `apply.md`**

- "Propose", step 4: the differences include the path to `main`. Propose the pull request if the project is in production, and the local merge otherwise, with a link to `practices/production.md#choosing-the-path`. The user decides.
- "Prepare", step 2: the branch is `dev`, unless the project already uses another name. It is never `main`.
- "Apply", step 1: replace the item about `<integration branch>` with two. Replace the placeholder with the chosen branch. Keep only the chosen version of "Integration with `main`", without the suffix in the heading. With the local merge, also remove the sentence about CI in "Commands", unless the project has CI on pull requests.
- "Essential" in the checklist: `AGENTS.md` has only one "Integration with `main`" section, without a suffix.
- "If it applies": the CI item starts with "The project uses pull requests to `main`".

- [ ] **Step 2: Add the entry at the top of `CHANGELOG.md`**

```markdown
## Unreleased

### Two paths to `main`

Work happens only in the integration branch, or in worktrees that are integrated into it, and never directly in `main`. Each project chooses how finished work reaches `main`: a pull request, for projects in production, or a local merge. See [Choosing the path](practices/production.md#choosing-the-path).

In each project:

1. If it works directly in `main`, create the integration branch, `dev` by default, and add the "Worktrees and integration" rules that depend on it.
2. Choose the path with the user. A project that already uses pull requests keeps them by default.
3. In `AGENTS.md`, replace the "Production" section with the chosen version of "Integration with `main`" from the template, without the suffix in the heading. Keep what is specific to the project, such as how it raises the version.
4. Update the reference to "Production" in "Choosing the track", and the two items that changed in "Limits": merging into `main` only when the user asks, and never committing directly to it.
```

- [ ] **Step 3: Walk through the local merge in a temporary repository**

In the scratchpad, run steps 3 to 5 of the local merge in three cases: with a bare remote, without a remote, and with a commit in `main` that `dev` does not have. Expected: the first two end with `main` and `dev` in the same commit and `dev` checked out, and the third is refused by Git.

Then read the result for the five cases in "Review Focus", and fix what is unclear.

- [ ] **Step 4: Archive, verify and commit**

Move the plan and the spec with `git mv`, and fix the link between them to `../../specs/archived/`.

Run: `npm run verify`. Expected: 0 issues, 12 tests passing.

```bash
git add -A
git commit -m "docs: bring the two paths to main to the projects"
```

- [ ] **Step 5: Integrate into the local `dev`**

After the final review, in the main checkout with `dev` checked out and clean: `git merge --ff-only claude/agentic-workflow-versioning-c289d5`. Do not push.
