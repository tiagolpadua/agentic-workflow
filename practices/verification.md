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
| CI, on pull requests to `main` | The same full command | Confirm in a clean environment before production, see [production.md](production.md) |

## Example: Node, as in `zzlink_web`

In `package.json`:

```json
"verify": "npm run lint && npm run format:check && npm test && npm run build && npm run test:e2e"
```

In the Husky hooks:

- `.husky/pre-commit`: `npx lint-staged`
- `.husky/pre-push`: `npm run verify`

In CI, after installing the dependencies, the verification step is just `npm run verify`.

## Prove that it fails

A verification that never fails looks the same as one that passes. In a shell script, for example, `if <test command> | tail -20` reports the result of `tail`, and hides failing tests unless the script uses `set -o pipefail`.

When adopting the verification or changing how it runs, break a test on purpose and confirm that both refuse it:

```bash
<verify command>; echo "exit code: $?"
git hook run pre-push; echo "exit code: $?"
```

Both exit codes must be different from zero. Then undo the change, and confirm that both are zero.

## Watch out for

- Do not bypass the hooks with `--no-verify`. If a hook fails, fix the cause.
- Hooks must be installed by the project's normal setup, such as the `prepare` script with Husky. A hook that depends on a manual step ends up missing on some machine.
- With Husky, `npm install -D <package>` does not run `prepare`. After adding Husky, run `npm install` and confirm that `git config core.hooksPath` prints `.husky/_`.
- The verification command must not change files: use `format:check`, not `format`.
- Lint warnings must cause a failure (`--max-warnings 0` in ESLint). Otherwise they pile up.
- Browser tests against the production build need the build to run first.
- In other stacks, keep the idea and swap the tool: it can be a `make` target or a script.
