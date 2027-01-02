# AGENTS.md

This repository gathers practices for working with AI agents. The content is Markdown documentation, and the only code is the script that checks the version of each release. npm is used just for the tools that check all this: there is no build and no application.

**If you were asked to align another project with this repository, follow [README.md](README.md#if-you-are-an-agent-asked-to-align-a-project).** The rest of this file is only about editing this repository.

## Commands

```bash
npm install       # Installs the tools and the Git hooks
npm run lint      # Checks the formatting and the local links of every Markdown file
npm run lint:fix  # Fixes what can be fixed automatically
npm test          # Tests the version check
npm run verify    # Everything: lint and tests
```

Run `npm run verify` before considering a change done.

Git hooks (Husky), which must never be bypassed with `--no-verify`:

- **Pre-commit (light):** fixes and checks the staged `.md` files only.
- **Pre-push (full):** runs `npm run verify` and, in a push to `main`, the version check. A failure blocks the push.

The lint rules are in `.markdownlint.jsonc`, and the files to check in `.markdownlint-cli2.jsonc`. `templates/.markdownlint.jsonc` has the exceptions for the placeholders.

## Layout

- `templates/`: files copied to other projects. **They are content to distribute, not instructions for this repository.** The `.template.md` suffix keeps agents from loading them; in the target project, the file loses the suffix.
- `practices/`: the reason for each rule and the setup it depends on. They apply to any technology.
- `stacks/`: suggested tools and settings for each technology, one file per technology.
- `skills/`: the skill that users install to start the alignment. It is also content to distribute, and it must not repeat the procedure.
- `apply.md`: the procedure for bringing the practices to a project.
- `update.md`: the procedure for bringing changes to a project that already uses them.
- `CHANGELOG.md`: the changes that affect the projects, read by `update.md`.
- `REVIEW.md`: pending items about this repository.
- `scripts/`: the version check and its tests.
- `.github/workflows/`: the version tag created after each push to `main`, and the check for pull requests, which are not in use yet.
- `docs/superpowers/`: specs and plans for changes to this repository. The ones in `archived/` are history, not instructions.

## Conventions

- Write everything in English, including file names and commit messages.
- When you change a rule in `templates/AGENTS.template.md`, update the matching practice, and vice versa.
- Keep `templates/`, `practices/`, `apply.md` and `update.md` independent of technology. Commands, tools and settings of a technology go in `stacks/`, except in short examples.
- The files in `stacks/` have the same capabilities table, in the order of `practices/tooling.md`.
- Templates must not contain names, paths or commands from a specific project. Use placeholders in the form `<description>`.
- Projects record the version they adopted. Do not rewrite history that has been published or applied, and explain the reason for each change in the commit message.
- Record only practices already tried in a project or decided by the maintainer, not untested ideas.
- When a change affects the projects, add an entry under `## Unreleased`, at the top of `CHANGELOG.md`, with what to do in them. Create the section if it does not exist. Leave out formatting and wording changes.
- Commit directly to `dev`, using Conventional Commits. Work done in a worktree is integrated into `dev` with `git merge --ff-only`. This repository is exempt from mandatory worktrees, because it is almost only documentation.
- Never commit or push to `main`. It only changes through a [release](#releases).
- When you create, rename or remove a file, update the table in `README.md`.

## Releases

Every push to `main` raises the version, and the pre-push hook blocks it otherwise. For now, releases are merged locally, without a pull request, because the practices still change often. [REVIEW.md](REVIEW.md) has the plan to move to pull requests.

The type says what the version means for a project:

| Type | Meaning for a project |
| --- | --- |
| Patch | Nothing to do. The entry says so |
| Minor | There is something new to apply |
| Major | A rule already adopted changed or was removed |

Release only when the maintainer asks, which includes the merge and the push to `main`. In the main checkout:

1. On `dev`, choose the type from the entries under `## Unreleased`. If there are none, write one that says there is nothing to do in the projects, and use patch.
2. Rename `## Unreleased` to `## <version> (<YYYY-MM-DD>)`, run `npm version <version> --no-git-tag-version` and `npm run verify`, and commit as `chore: release <version>`.
3. Run `git fetch origin`, `git switch main`, `git merge --ff-only origin/main` and `git merge --ff-only dev`. If Git refuses, stop and ask.
4. Run `git push origin main dev`, and then `git switch dev`.
5. The Tag workflow creates the tag `v<version>`. Wait for it, run `git fetch --tags origin` and confirm that the tag points to `origin/main`. Without it, projects keep receiving the previous version.
