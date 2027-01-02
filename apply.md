# Apply to a project

For a new or existing project whose `AGENTS.md` has no "Agentic workflow" section yet. If it does, follow [update.md](update.md), which sends you back here only when the recorded version cannot be found.

## Procedure for the agent

`<path>` is the `agentic-workflow` folder or its temporary clone, `<latest>` is the tag of its latest version and `<source>` is the temporary folder with a copy of that version. See [Get the published version](README.md#get-the-published-version).

### Propose

1. **Check the source:** confirm that you are reading this file from `<source>`, and not from `<path>`, which may have unpublished work.
2. **Examine the project:** its technologies and tools, the current unit test coverage, `AGENTS.md`, `CLAUDE.md` and other agent instructions, the workflow rules in the `README.md` and other documents for people, commands, hooks, CI, `.gitignore`, branches, worktrees and remotes.
3. **Compare** it with [templates/AGENTS.template.md](templates/AGENTS.template.md) and the [practices](practices/). For the tools, use [practices/tooling.md](practices/tooling.md) and the guide for each technology in [stacks](stacks/).
4. **Present the differences** (what already exists, what is missing and what conflicts, including rules in the `README.md` that would contradict the new `AGENTS.md`) and [the path to `main`](practices/production.md#choosing-the-path), and wait for approval. Propose the pull request if the project is in production, and the local merge otherwise. The user decides. A rule of the project's own prevails, unless the user decides to replace it. Until then, do not change any file.

### Prepare

The alignment follows the light track, in its own worktree, so it does not interfere with work in progress.

1. Check the state of the repository again: branches, recent commits and worktrees. Another session may have changed it since the proposal. If the change affects what was approved, show the difference and ask.
2. If the repository has no commits, ask the user to approve the first one. Branches and worktrees need it.
3. Create the integration branch if it does not exist. If the main checkout has no local changes, switch it to that branch. It is `dev`, unless the project already uses another name. It is never `main`.
4. In the integration branch, add `.worktrees/` and `.claude/worktrees/` to `.gitignore` and commit. If the main checkout is on another branch or has local changes, stop and ask.
5. Create the worktree: `git worktree add .worktrees/align-practices -b chore/align-practices <integration branch>`. If the session is already in a worktree, stay in it and run `git merge <integration branch>`.

### Apply

1. **Write `AGENTS.md`:**
   - fill in the placeholders with what the project really has, and remove the sections that do not apply;
   - replace `<integration branch>` with the chosen branch;
   - keep only the chosen version of "Integration with `main`", without the suffix in the heading. With the local merge, also remove the sentence about CI in "Commands", unless the project has CI on pull requests;
   - do not describe a hook, command or CI that does not exist;
   - in an existing file, preserve the project-specific content.
2. **Unify the instructions:** if `CLAUDE.md` has content of its own, move it to `AGENTS.md` before replacing it with the content of [templates/CLAUDE.template.md](templates/CLAUDE.template.md). If it is a symbolic link to `AGENTS.md`, keep it.
3. **Correct the other documents:** where the `README.md` or another document contradicts the new `AGENTS.md`, such as in how to use pull requests, correct it as approved.
4. **Set up what the rules require**, as approved. The reasons and details are in the [practices](practices/).
5. **Record the version and the deviations** in the "Agentic workflow" section. The version is `<latest>` without the `v`, such as `1.1.0`.
6. **Go through the checklist** below.
7. **Integrate** as described in the project's new `AGENTS.md`, and report the deviations and what is still pending.

## Checklist

An item that applies but was declined by the user goes to the deviations, with the reason.

### Essential

- [ ] `AGENTS.md` has no unfilled template placeholders (the `<name>` and `<branch>` in "Worktrees and integration" stay) and at most 200 lines
- [ ] `CLAUDE.md` contains only `@AGENTS.md`, or is a symbolic link to `AGENTS.md`
- [ ] No other document in the project, such as the `README.md`, contradicts `AGENTS.md`
- [ ] The documented commands were run and work
- [ ] A single verification command checks everything
- [ ] The verification was [proven to fail](practices/verification.md#prove-that-it-fails) when something is broken
- [ ] The integration branch exists locally, and it is not `main`
- [ ] No rule in `AGENTS.md` tells the agent to commit or integrate tasks directly into `main`
- [ ] `AGENTS.md` has only one "Integration with `main`" section, without a suffix in the heading
- [ ] `git check-ignore .worktrees/ .claude/worktrees/` confirms that both folders are ignored
- [ ] The version and the deviations are recorded

### If it applies

- [ ] The project has code: each capability in [tooling.md](practices/tooling.md) exists, with the project's own tool or the one suggested in [stacks](stacks/)
- [ ] The project has code: the verification fails when unit tests cover less than [75% of the lines](practices/tooling.md#test-coverage), and this was proven
- [ ] The project has code or documents that tools can check: light pre-commit on staged files and full pre-push, both triggered and working
- [ ] The project has lint, tests or formatting: they ignore both worktree folders
- [ ] The project uses pull requests to `main`: CI runs the verification on pull requests to `main`, and not on pushes to the integration branch
- [ ] A merge into `main` deploys without waiting for CI: `main` is [protected](practices/production.md#deployment-that-does-not-wait-for-ci), or the user decided otherwise
- [ ] The project uses the full track: the Superpowers skills are available, both `archived/` folders are tracked by Git, and no implemented plan or spec is outside them
- [ ] The project uses secrets: `.env` files are ignored by Git
