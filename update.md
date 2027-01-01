# Update a project

Projects are updated on demand: a change in this repository only reaches a project when you ask for it.

## Version record

The last section of each project's `AGENTS.md` holds the `agentic-workflow` commit that was evaluated and what the project does differently on purpose:

```markdown
## Agentic workflow

- Version: `<commit>`
- Deviations:
  - no CI, because the project has no remote
```

It is a visible section, and not an HTML comment, because some agents remove comments before reading the file.

## Procedure for the agent

In the commands below, `<path>` is the `agentic-workflow` folder.

1. **Read the record** in the project's `AGENTS.md`. If there is none, or the commit no longer exists, follow [apply.md](apply.md).
2. **Check the source:** run `git -C <path> status --short`. If there are uncommitted changes, tell the user, because they are not part of any version.
3. **Read the new entries** of the [changelog](CHANGELOG.md): `git -C <path> diff <commit>..HEAD -- CHANGELOG.md`

   If there are none, say that the project is up to date and stop.
4. **Classify each entry.** To see the exact text of a rule, use `git -C <path> diff <commit>..HEAD -- templates`.

   | Situation in the project | What to propose |
   | --- | --- |
   | The rule is as it was in the old version | Apply the change |
   | The entry touches a recorded deviation | Keep the deviation, and ask only if its reason is no longer valid |
   | The rule is different, with no recorded deviation | Show both versions and ask |
   | It does not apply | Leave it out and say so |

5. **Present the proposal** and wait for approval.
6. **Apply** what was approved, including the setup, following the light track of the project's `AGENTS.md`. If the verification changed, [prove that it fails](practices/verification.md#prove-that-it-fails) again.
7. **Update the record** with the output of `git -C <path> rev-parse --short HEAD`, and add what was declined to the deviations, with the reason.
8. **Go through the checklist** in [apply.md](apply.md#checklist), integrate, and report the result.
