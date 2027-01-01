# AGENTS.md

This repository gathers practices for working with AI agents. The content is only Markdown documentation. npm is used just for the tools that check it: there is no build and no application code.

**If you were asked to align another project with this repository, follow [README.md](README.md#if-you-are-an-agent-asked-to-align-a-project).** The rest of this file is only about editing this repository.

## Commands

```bash
npm install       # Installs the tools and the Git hooks
npm run lint      # Checks the formatting and the local links of every Markdown file
npm run lint:fix  # Fixes what can be fixed automatically
npm run verify    # Everything; for now, the same as lint
```

Run `npm run verify` before considering a change done.

Git hooks (Husky), which must never be bypassed with `--no-verify`:

- **Pre-commit (light):** fixes and checks the staged `.md` files only.
- **Pre-push (full):** runs `npm run verify`, and a failure blocks the push.

The lint rules are in `.markdownlint.jsonc`, and the files to check in `.markdownlint-cli2.jsonc`. `templates/.markdownlint.jsonc` has the exceptions for the placeholders.

## Layout

- `templates/`: files copied to other projects. **They are content to distribute, not instructions for this repository.** The `.template.md` suffix keeps agents from loading them; in the target project, the file loses the suffix.
- `practices/`: the reason for each rule and the setup it depends on. They apply to any technology.
- `stacks/`: suggested tools and settings for each technology, one file per technology.
- `apply.md`: the procedure for bringing the practices to a project.
- `update.md`: the procedure for bringing changes to a project that already uses them.
- `CHANGELOG.md`: the changes that affect the projects, read by `update.md`.
- `REVIEW.md`: pending items about this repository.

## Conventions

- Write everything in English, including file names and commit messages.
- When you change a rule in `templates/AGENTS.template.md`, update the matching practice, and vice versa.
- Keep `templates/`, `practices/`, `apply.md` and `update.md` independent of technology. Commands, tools and settings of a technology go in `stacks/`, except in short examples.
- The files in `stacks/` have the same capabilities table, in the order of `practices/tooling.md`.
- Templates must not contain names, paths or commands from a specific project. Use placeholders in the form `<description>`.
- Projects record the commit they adopted. Do not rewrite history that has been published or applied, and explain the reason for each change in the commit message.
- Record only practices already tried in a project or decided by the maintainer, not untested ideas.
- When a change affects the projects, add an entry to `CHANGELOG.md` with what to do in them. Leave out formatting and wording changes.
- Commit directly to `main`, using Conventional Commits. This repository is exempt from worktrees, the integration branch and CI, because it only has documentation and nothing is deployed.
- When you create, rename or remove a file, update the table in `README.md`.
