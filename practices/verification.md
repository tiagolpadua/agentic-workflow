# Verification

## Rule

The project has a single command that checks everything. The agent runs it before considering a change done.

## Why

With a single command, "done" means the same thing to the agent, to you and to CI. If each one runs its own list, the lists drift apart and the error only shows up in CI.

## Where each check runs

| When | What runs | Goal |
|---|---|---|
| Pre-commit | Lint and format fixes, on staged files only | Be fast |
| Before finishing | The full command | Prove the change works |
| Pre-push | The full command | Keep broken code from being pushed |
| CI | The same full command | Confirm in a clean environment |

## Example: Node, as in `zzlink_web`

In `package.json`:

```json
"verify": "npm run lint && npm run format:check && npm test && npm run build && npm run test:e2e"
```

In the Husky hooks:

- `.husky/pre-commit`: `npx lint-staged`
- `.husky/pre-push`: `npm run verify`

In CI, after installing the dependencies, the verification step is just `npm run verify`.

## Watch out for

- The verification command must not change files: use `format:check`, not `format`.
- Lint warnings must cause a failure (`--max-warnings 0` in ESLint). Otherwise they pile up.
- Browser tests against the production build need the build to run first.
- In other stacks, keep the idea and swap the tool: it can be a `make` target or a script.
