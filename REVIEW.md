# Review of agentic-workflow

Review of 2027-01-01, at commit `119be8a`. It covers the concepts and how the documents fit together. The findings describe that commit and are kept as written. The status below shows what has been resolved since.

## Status

| Items | Status |
| --- | --- |
| 1, 3, 5, 6 | Resolved |
| 2 | Resolved by decision: CI is a gate for production only, and its cost is documented in [production.md](practices/production.md) |
| 4 | Resolved, in [production.md](practices/production.md) |
| 7 | Resolved by decision: there is no pull request variant for tasks |
| 13 | Partly resolved: the worktree steps are now only in the template |
| 19, 20, 21, 22 | Resolved |
| 8 to 12, 14 to 18, 23 | Open |

### Decisions of the maintainer

1. Small changes skip the spec and the plan.
2. `dev` is the default integration branch, not a requirement.
3. The agent does not push after each implementation. Several tasks may be in progress, and running CI constantly would use up the credits.
4. Pull requests are only from `dev` to `main`, when a deployment to production is wanted.

## Summary

The foundation is good: one source, one request to align any project, a single verification command, and the reason next to each rule. The weak point is the development flow. It describes one ideal case, a planned feature in a project that already has `dev`, and contradicts itself or goes silent outside it.

The five points that matter most:

1. Bug fixes and small changes cannot follow the rules as written ([1](#1-the-flow-only-works-for-work-that-has-a-plan)).
2. With local merges, CI does not check anything until the work reaches `main` ([2](#2-ci-never-sees-the-work-that-is-merged-into-dev)).
3. The worktree rule loses to sessions that already start in another worktree, sometimes from an outdated base ([3](#3-sessions-that-already-start-in-a-worktree-are-not-covered)).
4. Nobody says how `dev` reaches `main` ([4](#4-there-is-no-path-from-dev-to-main)).
5. Warnings that prevent real failures stay in `practices/` and never reach the projects ([5](#5-important-warnings-never-reach-the-projects)).

The procedures have also never been run from start to finish in a real project. That test will probably teach more than further writing.

### How it was checked

- Every document was read and compared with the others.
- The rules were compared with the Superpowers 7.0.2 skills and with the Claude Code documentation on [memory](https://code.claude.com/docs/en/memory) and [worktrees](https://code.claude.com/docs/en/worktrees).
- The rules were compared with real projects, read-only. Private projects are mentioned without names.
- Findings marked **tested** were reproduced in temporary repositories.

## High priority

### 1. The flow only works for work that has a plan

[AGENTS.template.md](templates/AGENTS.template.md) sends every bug fix through Superpowers, starting with `systematic-debugging`. But step 1 of the Worktrees section is "commit the spec and the plan", and [plans-and-specs.md](practices/plans-and-specs.md) says that work is not done until both are archived. A bug fix usually has neither.

The only exemption is "trivial edits, such as a typo". Between a typo and a feature there is a lot of work: a wrong label, a dependency update, a three-line fix. An agent must either produce paperwork for it or break the rule. If it breaks the rule often, the other rules lose weight too.

One private project already solved this with a light track: small, well-defined changes skip the spec and the plan, but keep the branch, the worktree, a failing test and the verification.

**Proposal:** adopt three tracks, chosen by risk and not only by size.

| Track | When | Spec and plan | Worktree | Full verification |
| --- | --- | --- | --- | --- |
| Trivial | Typo, text, documentation | No | No | Through the hooks |
| Light | Small fix, with no change to a public contract, data or permissions | No | Yes | Yes |
| Full | Everything else, or when in doubt | Yes | Yes | Yes |

In the template, the steps about spec and plan would then start with "if there is a plan".

### 2. CI never sees the work that is merged into `dev`

[verification.md](practices/verification.md) presents CI as the confirmation "in a clean environment". The flow, however, merges locally, without a pull request and without a push. In `zzlink_web`, CI runs only for pushes to `main` and pull requests to `main`. Its `dev` branch is 10 commits ahead of `main`, and none of those commits triggered CI through this flow. In `MutumCash`, the distance is 54 commits.

So the clean environment arrives at the end, when many changes are already mixed together.

**Proposal:** run CI on pushes to `dev` too, and push `dev` at a defined moment, such as at the end of each implementation. If `dev` must stay local, the document should admit that CI is only a gate for `main`.

### 3. Sessions that already start in a worktree are not covered

The template requires `.worktrees/`, created from `dev`. The Claude desktop app and `claude --worktree` create the worktree in `.claude/worktrees/` **before** the agent reads `AGENTS.md`. The rule cannot prevent this, and the Superpowers skill tells the agent to keep the worktree it is in.

This happens in practice. `MutumCash` has the same rule in writing and has three worktrees in `.claude/worktrees/`. Two private projects that explicitly forbid that folder have four each.

The folder is the smaller problem. By default, Claude Code starts from the repository's default branch, normally `main`. One of the `MutumCash` branches is 54 commits behind `dev`, which is the entire distance between `main` and `dev`. Work can therefore start from old code.

**Proposal:** treat the base as the real rule and the folder as a preference.

- If the session is already in a worktree, do not create another. Check that the branch contains `dev`, and bring it up to date before starting.
- Otherwise, create one in `.worktrees/`.
- Ignore both folders in Git, lint, tests and formatting. `zzlink_web` does not ignore `.claude/worktrees/` today.
- For Claude Code, mention the `worktree.baseRef: "head"` setting, which starts from the current local commit.

### 4. There is no path from `dev` to `main`

The flow ends at "merge into `dev`, do not push". No document says who takes `dev` to `main`, when, or with which checks. Versioning, changelog and deployment are also missing. This is the riskiest step of the cycle and the only one without a rule.

**Proposal:** add a `release.md` practice, even if short: only when the user asks, with CI passing, how the version is raised, and what happens to `dev` afterwards.

It is also worth asking whether every project needs `dev`. In a small project with a single maintainer, where nothing is deployed automatically from `main`, worktrees merged straight into `main` would do the same job with one branch less. I would make the integration branch a placeholder in the template, `<integration branch>`, with `dev` as the suggestion.

### 5. Important warnings never reach the projects

The agent working in a project sees only that project's `AGENTS.md`. These points exist only in `practices/`:

| Warning | Consequence in the project |
| --- | --- |
| Skip `git pull` when `dev` has no upstream | The finishing skill runs a command that fails |
| Do not use `--force` to remove a worktree | Uncommitted work may be lost |
| Hooks do not run in a new worktree until dependencies are installed | Commits pass without any check (**tested**) |
| The integration choice is already made | The finishing skill still shows its menu and waits |

[superpowers.md](practices/superpowers.md) even says that the differences from the skills "must be stated in `AGENTS.md`", but the template does not say that the menu should be skipped.

**Proposal:** define a clear criterion. What the agent needs in order to act goes in the template. What a person needs in order to decide or configure goes in `practices/`.

### 6. Nothing says what to do when the merged result fails

Step 6 merges into `dev` and runs the verification again. If it fails, `dev` is already broken, and step 7 says to delete the worktree and the branch, with no condition. The Superpowers skill covers this case, but the template claims precedence over it.

Step 6 also assumes that the main checkout is on `dev` and clean. That conflicts with the reason given for worktrees, that "the main checkout stays usable while the agent works": committing the spec, merging and verifying all happen there. With two agents finishing together, both compete for the same checkout.

**Proposal:** bring `dev` into the feature branch first, verify in the worktree, and only then merge into `dev` with `--ff-only`. The result that reaches `dev` is exactly the one that was verified, so the second run is unnecessary. If `dev` moved in the meantime, the merge is refused and the agent repeats the cycle. Add: "if the main checkout is not on `dev` or has changes, stop and ask".

## Medium priority

### 7. The pull request flow is treated as an exception

[worktrees.md](practices/worktrees.md) says that a project with PR review "should replace the merge step". The replacement text does not exist, so each project will write its own, which is the divergence this repository wants to avoid. The flow is already used in two private projects, so it meets the rule of recording only proven practices.

**Proposal:** offer two ready-made blocks for the integration step, **local merge** and **pull request**, and record the choice in the project.

### 8. The version record is fragile

- **It may be invisible.** Claude Code removes block-level HTML comments from `CLAUDE.md` before the text reaches the model, and the record is an HTML comment in an imported file. An agent that trusts its context may conclude that there is no record and run the whole application again. The README should say to search the file, for example with `grep agentic-workflow: AGENTS.md`.
- **It does not say what was declined.** After an update, the commit advances even if changes were refused. Nothing remembers the refusal or the reason.
- **It does not see the whole change.** [update.md](update.md) compares only `templates` and `practices`. A new setup step or checklist item in [apply.md](apply.md) never reaches a project that already has a record.
- **It mixes in noise.** Commit `119be8a` changed mostly table formatting in those folders, and every project will have to evaluate it.

**Proposal:** replace the comment with a small visible section, which also solves item 7:

```markdown
## Agentic workflow

- Version: `<commit>`
- Integration: local merge
- Deviations: no CI, because the project has no remote
```

A changelog with only the changes that matter to projects would be a better source for updates than the raw diff.

### 9. The checklist does not prove that the verification works

[apply.md](apply.md) asks whether the commands "were run and work". A verification can run, print success and hide a failure. One private project has this defect: its script uses `if <test command> | tail -20`, and without `pipefail` the result is that of `tail`. A failing test is reported as passing (**tested**).

**Proposal:** require proof of failure. Break a test on purpose, confirm that the command and the pre-push hook refuse it, and undo the change.

### 10. The checklist has no "does not apply"

The procedure lets the project keep its own rules and remove sections, but the checklist demands `dev`, both hooks, CI and `archived/` from everyone. A documentation repository, a one-file script or a project without a remote can never complete it.

**Proposal:** mark each item as essential or conditional, and record conditional ones in the deviations of item 8.

### 11. New projects fail at the first step

The README promises support for new projects, but `git branch dev main` fails in a repository without commits (**tested**). The procedure also does not say in which branch the alignment itself is made, whether it should be committed, or whether it needs a worktree.

**Proposal:** add a short starting point to [apply.md](apply.md): make the first commit if there is none, work on a branch of its own, and commit only with approval.

### 12. Permission and safety rules are missing

The template gives the agent a lot of autonomy: it commits, merges and deletes branches. It has only one limit, "do not push unless asked". Nothing is said about:

- secrets and `.env` files;
- production data, migrations and deployment;
- deleting branches and worktrees that belong to other sessions;
- when the agent may commit. One project forbids commits without a request, the opposite of the template.

**Proposal:** add a short "Limits" section with what the agent does alone, what it asks about first and what it never does. Written instructions are not a guarantee, as item 3 shows. What must never happen deserves a technical block, such as branch protection or agent permissions.

### 13. The same rule is written in several places

The README says that templates hold the rule and practices hold the reason. In fact, the worktree steps are complete in both the template and `worktrees.md`, and archiving appears in four files. They have already drifted: only the template says "without opening a pull request" and "do not push unless asked".

**Proposal:** keep the steps only in the template. Each practice would link to them and keep the reason, the setup and the pitfalls.

## Low priority

| # | Finding | Suggestion |
| --- | --- | --- |
| 14 | "Bring it here first" (README) conflicts with "record only practices already used in a project" (`AGENTS.md`) | Try it in one project, bring it here, then distribute it |
| 15 | This repository requires CI, but has none, and does not say that it is exempt from `dev` and worktrees | Add a CI workflow with `npm run verify`, and one line about the exemption |
| 16 | `AGENTS.md` asks to check the links, but the lint does not detect links to missing files | Add a link checker to `npm run verify` |
| 17 | There is no size limit for `AGENTS.md`. The Claude Code documentation recommends up to 200 lines, and one private project has 201 | Add the limit, and move details to linked documents |
| 18 | The checklist accepts only `@AGENTS.md`, but two projects use a symbolic link, which also works | Accept both, or explain the preference |
| 19 | Precedence over the skills covers "the next two sections", which depends on their order | Name the sections |
| 20 | The Superpowers table is tied to version 7.0.2, and nobody is told to review it | Review it when the plugin has a major version |
| 21 | Code review is missing from the flow table, although the implementation skills do it at the end | Mention it in step 4 |
| 22 | The full verification runs before the merge, after it, on push and in CI | Item 6 removes one run. Measure the time before adding more |
| 23 | There is no commit message convention, although one project defines one | Decide whether it is part of the common core |

## What I would keep

- **One request for everything.** It is easy to remember and works with any agent that can read the folder.
- **Copying the rules into each project.** A reference to this folder would not work in CI, in the cloud or on another machine.
- **Updates on demand, with approval.** It is the right balance for a single maintainer.
- **A single verification command and hooks of different weights.** It is the most solid practice here, and the easiest to carry to any stack.
- **Archiving before the merge.** Code and history reach `dev` together.
- **The reason next to each rule.** It lets an agent judge cases that the rule did not foresee.

## Suggested order

1. **Fix the flow:** items 1, 3, 5 and 6, which change the same part of the template.
2. **Test it:** align `zzlink_web`, which is already close, and then a project with a different stack. Record here what was unclear.
3. **Fix the distribution:** items 8 to 11, with what the test showed.
4. **Complete it:** items 2, 4, 7 and 12.
5. **Simplify:** item 13 and the low priority list.
