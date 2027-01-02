# Integration with `main`

The rules and their steps are in the "Integration with `main`" sections of the [template](../templates/AGENTS.template.md). There is one version for each path, and the `AGENTS.md` of a project has only the one it chose. This page explains the reasons and the setup.

## Choosing the path

| Path | When | Price |
| --- | --- | --- |
| Pull request | The project is in production. The merge triggers the deployment | CI and one more step in each deployment |
| Local merge | The project is not in production yet, or prefers a faster flow | No clean environment checks the work. In production, the push deploys without CI |

The choice belongs to the project. When a project that merges locally goes to production, review the choice. To change, replace the section in its `AGENTS.md` with the other version of the template, add or remove the sentence about CI in "Commands", and do the [project setup](#project-setup) of the new path.

## Why

For both paths:

- **No direct commits to `main`.** It would receive work that was not verified together with the rest, and the two branches would diverge.
- **Only when the user asks.** Finished work can wait in the integration branch and reach `main` together.
- **No rebase.** GitHub's "Rebase and merge" always creates new commits, even when nothing needs to change. The integration branch would need a force push after each pull request, which breaks the open worktrees.

For the pull request:

- **Only from the integration branch to `main`.** The pull request is the decision to deploy, not a step of each task. It gathers everything that will go to production in one place.
- **CI only on those pull requests.** Several tasks may be in progress, and running CI for each of them would use up the credits. Until then, the local [verification](verification.md) protects the integration branch.
- **Merge commit.** With squash or rebase, `main` receives different commits from those in the integration branch, and the next pull request shows the same changes again.

For the local merge:

- **Only `--ff-only`.** Both branches end in the same commit, which is the one that was verified, and there is nothing to bring back. If Git refuses, `main` has something that the integration branch does not, and someone needs to find out why.

## The price of the pull request

CI is the only clean environment, and it sees the work late. A problem that only appears there, such as a dependency missing from the lock file, is found in the pull request, among the changes of several tasks. To reduce the risk, deploy often and with few changes at a time.

## Project setup

### Pull request

In GitHub Actions, the verification runs only for pull requests to `main`:

```yaml
on:
  pull_request:
    branches: [main]
```

A deployment workflow may run on pushes to `main`, which happen when the pull request is merged. If possible, protect `main` in the repository settings, so that it requires a pull request and passing checks.

#### Deployment that does not wait for CI

Some hosting services watch the repository and publish every new commit in `main` by themselves, without looking at CI. Cloudflare Pages does this in `zzlink_web`. A merge with failing checks, or a push to `main` by mistake, goes straight to production.

In this case, the protection is the only thing between a mistake and production, so propose it to the user as part of the setup:

- require a pull request, with no mandatory approvals if only one person maintains the project;
- require the CI check that runs the verification;
- apply the rules to administrators too, because the agent usually works with the user's credentials;
- block force pushes and deletion.

If the repository or its plan does not allow protection, the rule in `AGENTS.md` is the only barrier. Tell the user.

### Local merge

If there is a remote, protect `main` from force pushes and deletion, when the service allows it. Do not require a pull request or checks, because they would block the push.
