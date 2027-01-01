# Production

The rule and its steps are in the "Production" section of the [template](../templates/AGENTS.template.md). This page explains the reasons and the setup.

## Why

- **Pull requests only from the integration branch to `main`.** The pull request is the decision to deploy, not a step of each task. It gathers everything that will go to production in one place.
- **Only when the user asks.** Finished work can wait in the integration branch and be deployed together.
- **CI only on those pull requests.** Several tasks may be in progress, and running CI for each of them would use up the credits. Until then, the local [verification](verification.md) protects the integration branch.
- **Merge commit.** With squash or rebase, `main` receives different commits from those in the integration branch, and the next pull request shows the same changes again.

## The price of this choice

CI is the only clean environment, and it sees the work late. A problem that only appears there, such as a dependency missing from the lock file, is found in the pull request, among the changes of several tasks. To reduce the risk, deploy often and with few changes at a time.

## Project setup

In GitHub Actions, the verification runs only for pull requests to `main`:

```yaml
on:
  pull_request:
    branches: [main]
```

A deployment workflow may run on pushes to `main`, which happen when the pull request is merged. If possible, protect `main` in the repository settings, so that it requires a pull request and passing checks.
