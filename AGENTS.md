# AGENTS.md

This repository gathers practices for working with AI agents. It contains only Markdown documentation: there is no build, no tests and no dependencies.

**If you were asked to align another project with this repository, follow [README.md](README.md#if-you-are-an-agent-asked-to-align-a-project).** The rest of this file is only about editing this repository.

## Layout

- `templates/`: files copied to other projects. **They are content to distribute, not instructions for this repository.** The `.template.md` suffix keeps agents from loading them; in the target project, the file loses the suffix.
- `practices/`: the reason for each rule and the setup it depends on.
- `apply.md`: the procedure for bringing the practices to a project.
- `update.md`: the procedure for bringing changes to a project that already uses them.

## Conventions

- Write everything in English, including file names and commit messages.
- When you change a rule in `templates/AGENTS.template.md`, update the matching practice, and vice versa.
- Templates must not contain names, paths or commands from a specific project. Use placeholders in the form `<description>`.
- Projects record the commit they adopted. Do not rewrite history that has been published or applied, and explain the reason for each change in the commit message.
- Record only practices already used in a project, not untested ideas.
- When you create, rename or remove a file, update the table in `README.md` and check the links.
