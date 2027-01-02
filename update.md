# Update a project

Projects are updated on demand: a change in this repository only reaches a project when you ask for it.

## Version record

The last section of each project's `AGENTS.md` holds the `agentic-workflow` version that was evaluated and what the project does differently on purpose:

```markdown
## Agentic workflow

- Version: 1.1.0
- Deviations:
  - no pre-push hook, because the project has no remote
```

It is a visible section, and not an HTML comment, because some agents remove comments before reading the file.

## Procedure for the agent

`<path>` is the `agentic-workflow` folder or its temporary clone, `<latest>` is the tag of its latest version and `<source>` is the temporary folder with a copy of that version. See [Get the published version](README.md#get-the-published-version).

1. **Read the record** in the project's `AGENTS.md`. It has a version or, in projects aligned before the versions existed, a commit. Below, `<old>` is the tag of that version, such as `v1.0.0`, or that commit.
   - If there is no record, follow [apply.md](apply.md).
   - If the recorded version is higher than `<latest>`, the local copy of `agentic-workflow` is outdated. Stop and tell the user to update it. Never record a lower version.
   - If `<old>` does not exist in `<path>` for any other reason, tell the user and follow [apply.md](apply.md), keeping the recorded deviations.
2. **Check the source:** confirm that you are reading this file from `<source>`, and not from `<path>`, which may have unpublished work.
3. **Read the new entries** of the [changelog](CHANGELOG.md):
   - If the record has a version, they are the ones above that version.
   - If it has a commit, run `git -C <path> diff <old>..<latest> -- CHANGELOG.md`, and ignore text that only moved or got another heading.

   If there are none, say that the project is up to date and stop. If the record has a commit, first propose replacing it with the version.
4. **Classify each entry.** To see the exact text of a rule, use `git -C <path> diff <old>..<latest> -- templates`.

   | Situation in the project | What to propose |
   | --- | --- |
   | The rule is as it was in the old version | Apply the change |
   | The entry touches a recorded deviation | Keep the deviation, and ask only if its reason is no longer valid |
   | The rule is different, with no recorded deviation | Show both versions and ask |
   | It does not apply | Leave it out and say so |

5. **Present the proposal** and wait for approval. If an entry changes the workflow, look for rules in the project's `README.md` and other documents that would contradict it, and include them.
6. **Apply** what was approved. First check the branches, recent commits and worktrees again, because another session may have changed the project since the proposal. If that affects what was approved, show the difference and ask. Then make the changes, including the setup, following the light track of the project's `AGENTS.md`. If the verification changed, [prove that it fails](practices/verification.md#prove-that-it-fails) again.
7. **Update the record** with `<latest>` without the `v`, and add what was declined to the deviations, with the reason.
8. **Go through the checklist** in [apply.md](apply.md#checklist), integrate, and report the result.
