# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

## Project overview

<What the project is, who uses it and what it does, in two or three sentences.>

**Stack:** <language and version, framework and main libraries>

## Commands

```bash
<dev command>      # <what it does, and the local URL if there is one>
<build command>    # <what it does and where the output goes>
<lint command>     # <what it checks>
<format command>   # <what it formats>
<test command>     # <what it runs>
<coverage command> # Unit tests with coverage, fails below 75% of lines

<verify command>   # Everything: <list of the steps it runs>

# Run a single test file
<single test command>

# Once per clone
<setup command>    # <dependencies, Git hooks and other tools>
```

Run `<verify command>` before considering a change done. CI runs the same command, only on pull requests to `main`.

Git hooks, which must never be bypassed with `--no-verify`:

- **Pre-commit (light):** runs <fast fixes, such as lint and format> on staged files only.
- **Pre-push (full):** runs `<verify command>`, and a failure blocks the push.

## Architecture

### <Pattern that is not obvious from the code>

<How it works, and why it is done this way. Name what must not be "fixed".>

### Module responsibilities

| File | Purpose |
| --- | --- |
| `<path>` | <Responsibility, and the rule that must not be broken> |

### Testing scope

- **<Test type> (<tool>, `<path>`):** <what it covers>

Unit tests must cover at least 75% of the lines of the project's code. `<verify command>` measures it with <coverage tool> and fails below that. When it fails, write the missing tests: never lower the minimum, exclude code or write tests without assertions just to pass.

## Limits

- **Without asking:** commit in the task's branch, and integrate finished work as described in "Worktrees and integration".
- **Only when the user asks:** push, open a pull request, merge into `main` or deploy.
- **Ask first, even if the task seems to require it:**
  - running migrations, or deleting or changing data, outside the local development environment;
  - creating or changing credentials or `.env` files;
  - adding a dependency or service that is not in the approved plan;
  - any action with an effect outside this machine, such as sending messages, using paid resources or changing cloud settings.
- **Never:** commit directly to `main`, commit secrets, or show them in logs and replies.

## Commits

Use Conventional Commits, in <language>: `feat:`, `fix:`, `docs:`, `refactor:`, `test:` and `chore:`. Example: `fix: reject an empty name`.

## Choosing the track

Choose by risk, not only by size. When in doubt, use the full track.

| Track | When | What to do |
| --- | --- | --- |
| Trivial | Typo, text or documentation only | Commit directly to `<integration branch>` |
| Light | Small, well-defined change or bug fix, with no effect on a public contract, stored data, permissions or production behavior beyond the fix | No brainstorming, spec or plan. Use a worktree, start with a failing test when there is behavior to test, and run `<verify command>` |
| Full | Everything else | Superpowers flow, from `superpowers:brainstorming` to the merge, with a spec and a plan |

For a bug in any track, start with `superpowers:systematic-debugging`. If the Superpowers skills are not available, tell the user before continuing.

The sections "Plans and specs", "Worktrees and integration" and "Integration with `main`" take precedence over the defaults of the skills.

## Plans and specs

Plans live in `docs/superpowers/plans/` and their specs in `docs/superpowers/specs/`. Each of those directories has an `archived/` folder for completed work, which is history and not current instructions.

Work that has a plan is only finished after the plan and its spec are moved to `archived/`. If anything in the plan is left undone, both stay where they are.

## Worktrees and integration

Work in the light and full tracks happens in its own git worktree, never in the main checkout. Several tasks may be in progress at the same time, so never touch the worktrees or branches of other tasks.

1. **Start from `<integration branch>`.**
   - If the session is already in a worktree, stay in it, whatever its folder. Create a branch if there is none, and run `git merge <integration branch>` before starting, because it may have been created from an older commit.
   - Otherwise, if there is a spec and a plan, commit them to `<integration branch>` first. Then run `git worktree add .worktrees/<name> -b <branch> <integration branch>`, even if a native worktree tool is available.
2. **Install the dependencies** in the worktree. Without them, the Git hooks may be skipped silently.
3. **Implement** the work and commit it.
4. **Archive** the plan and the spec, if there are any, with `git mv`, and commit.
5. **Bring in the latest work:** run `git merge <integration branch>` in the worktree, resolve any conflicts and run `<verify command>`.
6. **Integrate:** from the main checkout, with `<integration branch>` checked out, run `git merge --ff-only <branch>`. If Git refuses because `<integration branch>` has moved, go back to step 5. If the main checkout is on another branch, or its local changes get in the way, stop and ask.
7. **Clean up:** run `git worktree remove .worktrees/<name>` and `git branch -d <branch>`. Never use `--force` or `-D`: if Git refuses, there is work that would be lost. If a tool created the worktree, leave the cleanup to it.

The integration choice is already made: do not show the menu of `superpowers:finishing-a-development-branch`, do not run `git pull`, do not open a pull request and do not push. Several tasks share `<integration branch>`, and pushing after each one would waste CI credits.

## Integration with `main` (pull request)

`main` is what runs in production. It only changes through a pull request from `<integration branch>`, and only when the user asks for a deployment. Merging the pull request triggers the deployment.

1. Run `<verify command>` on `<integration branch>`.
2. <How to raise the version and update the changelog, if the project does it.>
3. Push `<integration branch>` and open the pull request: `gh pr create --base main --head <integration branch>`, with `--title` and `--body` describing what will be deployed. Without them, the command fails when an agent runs it.
4. Wait for CI to pass. <If the deployment does not wait for CI: The deployment does not wait for CI, so never merge while it is pending or failing.> Leave the merge to the user, unless they ask for it. Use a merge commit, not squash or rebase, so that the two branches do not diverge.
5. After the merge, bring `main` back: run `git fetch origin` and `git merge origin/main` on `<integration branch>`.

While the pull request is open, push to `<integration branch>` only to fix it, because each push runs CI again and changes what will be deployed.

## Integration with `main` (local merge)

`main` only receives finished work from `<integration branch>`, through a local merge, and only when the user asks. <If a push to `main` deploys the project: The push in step 4 deploys to production, and CI does not run before it.>

1. <How to raise the version and update the changelog, if the project does it.>
2. Run `<verify command>` on `<integration branch>`, with everything committed.
3. In the main checkout, without local changes, run `git switch main`. If there is a remote, run `git fetch origin` and `git merge --ff-only origin/main`. Then run `git merge --ff-only <integration branch>`. If Git refuses any of them, or `git rev-parse main <integration branch>` does not show the same commit twice, go back to `<integration branch>`, stop and ask.
4. If there is a remote, run `git push --atomic origin main <integration branch>`, which updates both branches or none. If it is refused, go back to `<integration branch>`, stop and ask.
5. Run `git switch <integration branch>`.

When the project goes to production, ask the user whether to change to pull requests. The steps are in the template of `agentic-workflow`, and the setup in its `practices/production.md`.

## Agentic workflow

This project follows the practices of the `agentic-workflow` repository. When a rule in this file differs from them on purpose, it is listed here.

- Version: <version>
- Deviations: <none, or a list with the reason for each one>
