# Apply to a project

## Ready-made prompt

Open the agent in the target project and send this, replacing `<path>` with the location of the `agentic-workflow` folder:

> Read `<path>/apply.md` and apply the practices to this project. Before changing any file, show me what already exists, what is missing and what conflicts.

The same prompt works for a new or an existing project. If the project already uses the practices, follow [update.md](update.md).

## Procedure for the agent

1. **Examine the project:** `AGENTS.md`, `CLAUDE.md` and other agent instructions, commands, hooks, CI, `.gitignore` and branches.
2. **Compare** it with [templates/AGENTS.template.md](templates/AGENTS.template.md) and the [practices](practices/).
3. **Present the differences** and wait for approval. A rule of the project's own prevails, unless the user decides to replace it.
4. **Write `AGENTS.md`:**
   - fill in the placeholders with what the project really has, and remove the sections that do not apply;
   - do not describe a hook, command or CI that does not exist;
   - in an existing file, preserve the project-specific content.
5. **Unify the instructions:** if `CLAUDE.md` has content of its own, move it to `AGENTS.md` before replacing it with the content of [templates/CLAUDE.template.md](templates/CLAUDE.template.md).
6. **Set up what the rules require**, as approved in step 3: verification command, hooks, CI, ignored `.worktrees/` and `dev` branch.
7. **Record the version** on the last line of `AGENTS.md`, using the output of `git -C <path> rev-parse --short HEAD`. If `agentic-workflow` has uncommitted changes, tell the user first.
8. **Check** the list below and report what is still pending.

## Checklist

- [ ] `AGENTS.md` has no unfilled template placeholders (the `<name>` and `<branch>` in the Worktrees section stay)
- [ ] `CLAUDE.md` contains only `@AGENTS.md`
- [ ] The documented commands were run and work
- [ ] The verification command is the same in `AGENTS.md`, pre-push and CI
- [ ] `git check-ignore .worktrees/` confirms the folder is ignored
- [ ] Lint, tests and formatting ignore `.worktrees/`
- [ ] The `dev` branch exists
- [ ] The last line of `AGENTS.md` records the `agentic-workflow` commit
