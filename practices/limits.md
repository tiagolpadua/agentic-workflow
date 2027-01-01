# Limits and commits

The rules are in the "Limits" and "Commits" sections of the [template](../templates/AGENTS.template.md). This page explains the reasons and the setup.

## Why

- **Free in the task's branch.** Commits there are cheap and reversible, and Superpowers depends on them. Asking each time would only interrupt the work.
- **Ask when the effect is hard to undo or reaches other people.** Data, credentials, external services and deployments cannot be undone with Git.
- **Ask before adding dependencies.** Each one brings maintenance, size and security risk for the whole life of the project.
- **Never commit directly to `main`.** It would receive work that was not verified together with the rest. See [production.md](production.md).
- **Never commit secrets.** Removing them from the history later does not undo the leak.
- **Conventional Commits.** The prefix shows the kind of change at a glance, and the same convention in every project avoids guessing.

## Project setup

Written instructions guide the agent, but do not guarantee anything. What must never happen also deserves a technical block:

- keep `.env` files in `.gitignore`, with a `.env.example` that has no real values;
- protect `main` in the repository settings, see [production.md](production.md);
- deny dangerous commands in the agent's permissions, when it supports that.
