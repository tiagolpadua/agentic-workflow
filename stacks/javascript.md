# JavaScript and TypeScript

Suggested tools for the capabilities in [tooling.md](../practices/tooling.md). Keep the equivalent that the project already uses.

| Capability | Suggestion |
| --- | --- |
| Formatter | Prettier, with `prettier --check` in the verification |
| Linter | ESLint with `--max-warnings 0` |
| Type check | `tsc --noEmit`, or `tsc --build` with project references |
| Tests | Vitest, and Playwright for the browser |
| Pinned runtime | `.nvmrc`, and `engines` in `package.json` |
| Pinned dependencies | `package-lock.json`, installed with `npm ci` |
| Package manager settings | `.npmrc` |
| Git hooks | Husky and lint-staged |
| Verification | `npm run verify` |

## `.npmrc`

Every npm project should have one at its root:

```ini
# Refuses a Node version outside "engines" in package.json.
engine-strict=true
# Saves exact versions, so that updates are always deliberate.
save-exact=true
# Ignores versions published less than 7 days ago (npm 11.10 or later).
min-release-age=7
```

- **`engine-strict` needs `engines`** in `package.json`. Without it, nothing is checked.
- **Older npm versions ignore `min-release-age`.** To install an urgent security fix, use `--min-release-age=0` in that command.
- **Do not use `ignore-scripts=true` with Husky.** It also disables the project's own `prepare` script, and the hooks are not installed. To control the install scripts of dependencies, recent npm versions have `strict-allow-scripts=true`, with the approved packages in `allowScripts` in `package.json`.
- **Private registry:** use `${NPM_TOKEN}` in the file, never the token itself.

## Verification and hooks

In `package.json`:

```json
"scripts": {
  "verify": "npm run lint && npm run format:check && npm test && npm run build",
  "prepare": "husky"
}
```

- `.husky/pre-commit`: `npx lint-staged`, which fixes only the staged files.
- `.husky/pre-push`: `npm run verify`
- CI: `npm ci`, and then `npm run verify`.

## Watch out for

- `npm install -D <package>` does not run `prepare`. After adding Husky, run `npm install` and confirm that `git config core.hooksPath` prints `.husky/_`.
- A new worktree has no active hooks until `npm ci` runs in it, and Git gives no warning.
- Browser tests against the production build need the build to run first.
- ESLint must ignore `.worktrees/` and `.claude/worktrees/`. Prettier already ignores what is in `.gitignore`.
