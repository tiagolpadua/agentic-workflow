# Update a project

Projects are updated on demand: a change in this repository only reaches a project when you ask for it.

## Ready-made prompt

Open the agent in the target project and send this, replacing `<path>` with the location of the `agentic-workflow` folder:

> Read `<path>/update.md` and update this project. Before changing any file, show me what changed and what conflicts.

## Version record

The last line of each project's `AGENTS.md` holds the `agentic-workflow` commit that was applied:

```
<!-- agentic-workflow: <commit> -->
```

It lets the agent tell what changed here from what the project customized.

## Procedure for the agent

In the commands below, `<path>` is the `agentic-workflow` folder itself.

1. **Read the record** in the project's `AGENTS.md`. If there is none, or the commit no longer exists, follow [apply.md](apply.md).
2. **Check that `agentic-workflow` has no uncommitted changes:** `git -C <path> status --short`. If it does, tell the user, because those changes are not part of any commit.
3. **See what changed** since the recorded version:
   - reasons: `git -C <path> log <commit>..HEAD -- templates practices`
   - content: `git -C <path> diff <commit>..HEAD -- templates practices`
4. **Classify each change:**

   | Situation in the project | What to propose |
   |---|---|
   | The rule matches the old template | Apply the change |
   | The rule was customized | Show both versions and ask |
   | The rule was removed or does not apply | Leave it out and say so |

5. **Present the proposal** and wait for approval.
6. **Apply** what was approved, including hooks, CI and any other setup the practice requires.
7. **Update the record** with the output of `git -C <path> rev-parse --short HEAD`, even if some changes were declined. It marks how far the changes have been evaluated.
8. **Check** the list in [apply.md](apply.md#checklist) and report the declined changes.
