# Verification and hooks

## Rule

The project has a single command that checks everything. The agent runs it before considering a change done.

Every project also has two Git hooks:

- **Pre-commit, light:** takes a few seconds and only looks at staged files.
- **Pre-push, full:** runs the single command and blocks the push if it fails.

## Why

With a single command, "done" means the same thing to the agent, to you and to CI. If each one runs its own list, the lists drift apart and the error only shows up in CI.

The hooks have different weights because commits are frequent and pushes are not. A slow pre-commit discourages small commits and invites skipping the hook.

## Where each check runs

| When | What runs | Goal |
| --- | --- | --- |
| Pre-commit | Lint and format fixes, on staged files only | Be fast |
| Before integrating | The full command, with the latest integration branch already merged in | Prove that the change works together with the others |
| Pre-push | The full command | Keep broken code from being pushed |
| CI, on pull requests to `main`, if the project uses them | The same full command | Confirm in a clean environment before production, see [production.md](production.md) |

## How to set it up

The command may be a package manager script, a `make` target, a build tool goal or a shell script. What matters is that it is only one, and that the hook and CI call it instead of repeating its steps. The guides in [stacks](../stacks/) have examples for each technology, and [tooling.md](tooling.md) lists what it should check.

## Prove that it fails

A verification that never fails looks the same as one that passes. In a shell script, for example, `if <test command> | tail -20` reports the result of `tail`, and hides failing tests unless the script uses `set -o pipefail`.

When adopting the verification or changing how it runs, break a test on purpose in the worktree, commit the change, and confirm that the command and the hook refuse it. A simulated push to an empty temporary repository runs the real hook, without touching the project's remote:

```bash
<verify command>; echo "exit code: $?"

tmp=$(mktemp -d) && git init -q --bare "$tmp"
git push --dry-run "$tmp" HEAD:refs/heads/hook-test; echo "exit code: $?"
```

Both exit codes must be different from zero, and the output must show the broken test as the reason. Then undo the commit, repeat, and confirm that both are zero. The second part matters: a hook that always fails also looks like one that works.

Prove the [minimum coverage](tooling.md#test-coverage) too, because a broken test does not exercise it: with all tests passing, set the minimum above the current coverage, confirm that the command fails for that reason, and restore it to 75%. Also confirm that a source file without tests appears in the report with 0%.

Do not use `git hook run pre-push` for this. It does not say what is being pushed, and the pre-commit tool may then skip every check and report success.

## Watch out for

- Do not bypass the hooks with `--no-verify`. If a hook fails, fix the cause.
- Hooks must be installed by the project's setup, automatically when the technology allows it. Otherwise, the command must be among the setup commands in `AGENTS.md`.
- The verification command must not change files. Use the mode of the formatter that only checks.
- Lint warnings must cause a failure. Otherwise they pile up.
