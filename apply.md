# Apply to a project

For a new or existing project that does not record an `agentic-workflow` version yet. If it does, follow [update.md](update.md).

## Procedure for the agent

In the commands below, `<path>` is the `agentic-workflow` folder.

1. **Examine the project:** `AGENTS.md`, `CLAUDE.md` and other agent instructions, commands, hooks, CI, `.gitignore` and branches.
2. **Compare** it with [templates/AGENTS.template.md](templates/AGENTS.template.md) and the [practices](practices/).
3. **Present the differences** (what already exists, what is missing and what conflicts) and wait for approval. A rule of the project's own prevails, unless the user decides to replace it.
4. **Write `AGENTS.md`:**
   - fill in the placeholders with what the project really has, and remove the sections that do not apply;
   - do not describe a hook, command or CI that does not exist;
   - in an existing file, preserve the project-specific content.
5. **Unify the instructions:** if `CLAUDE.md` has content of its own, move it to `AGENTS.md` before replacing it with the content of [templates/CLAUDE.template.md](templates/CLAUDE.template.md).
6. **Set up what the rules require**, as approved in step 3:
   - a single verification command, also used by CI;
   - a light pre-commit hook and a full pre-push hook;
   - the `docs/superpowers/specs/archived/` and `docs/superpowers/plans/archived/` folders, each with a `.gitkeep`;
   - `.worktrees/` in `.gitignore`, and ignored by lint, tests and formatting;
   - the local `dev` branch.
7. **Record the version** on the last line of `AGENTS.md`, using the output of `git -C <path> rev-parse --short HEAD`. If `agentic-workflow` has uncommitted changes, tell the user first.
8. **Check** the list below and report what is still pending.

## Checklist

- [ ] `AGENTS.md` has no unfilled template placeholders (the `<name>` and `<branch>` in the Worktrees section stay)
- [ ] `CLAUDE.md` contains only `@AGENTS.md`
- [ ] The documented commands were run and work
- [ ] The Superpowers skills are available in the agent
- [ ] Pre-commit is light and only looks at staged files; pre-push runs the full verification
- [ ] Both hooks were triggered and work
- [ ] Both `archived/` folders exist and are tracked by Git
- [ ] No plan or spec that is already implemented is outside `archived/`
- [ ] The verification command is the same in `AGENTS.md`, pre-push and CI
- [ ] `git check-ignore .worktrees/` confirms the folder is ignored
- [ ] Lint, tests and formatting ignore `.worktrees/`
- [ ] The `dev` branch exists
- [ ] The last line of `AGENTS.md` records the `agentic-workflow` commit
