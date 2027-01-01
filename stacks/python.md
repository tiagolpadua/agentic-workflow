# Python

Suggested tools for the capabilities in [tooling.md](../practices/tooling.md). Keep the equivalent that the project already uses.

| Capability | Suggestion |
| --- | --- |
| Formatter | `ruff format`, with `ruff format --check` in the verification |
| Linter | `ruff check` |
| Type check | mypy |
| Tests | pytest |
| Test coverage | pytest-cov, with `fail_under` in `pyproject.toml` |
| Pinned runtime | `.python-version`, and `requires-python` in `pyproject.toml` |
| Pinned dependencies | `uv.lock`, installed with `uv sync --locked` |
| Package manager settings | `[tool.uv]` in `pyproject.toml` |
| Git hooks | pre-commit, which also manages the pre-push hook |
| Verification | `make check` |

## `pyproject.toml`

```toml
[tool.uv]
# Ignores versions published less than 7 days ago.
exclude-newer = "7 days"

[tool.coverage.run]
# Also counts the files that no test imports.
source = ["src"]

[tool.coverage.report]
fail_under = 75
# Without it, 74.5% is rounded to 75% and passes.
precision = 2
show_missing = true
```

Replace `src` with the folder of the project's code. Keep the settings of Ruff, mypy and pytest in the same file.

## Verification and hooks

In the `Makefile`:

```makefile
check:
	uv run --locked ruff check .
	uv run --locked ruff format --check .
	uv run --locked mypy
	uv run --locked pytest --cov

hooks:
	uv run --locked pre-commit install
```

In `.pre-commit-config.yaml`:

```yaml
default_install_hook_types: [pre-commit, pre-push]
default_stages: [pre-commit]

repos:
  - repo: local
    hooks:
      - id: ruff-check
        name: ruff check
        entry: uv run --locked ruff check --fix
        language: system
        types_or: [python, pyi]
      - id: ruff-format
        name: ruff format
        entry: uv run --locked ruff format
        language: system
        types_or: [python, pyi]
      - id: verify
        name: full verification
        entry: make check
        language: system
        pass_filenames: false
        always_run: true
        stages: [pre-push]
```

CI runs `uv sync --locked`, and then `make check`.

## Watch out for

- The hooks are installed once per clone, with `make hooks`. Put it in the setup commands of `AGENTS.md`.
- Running the tools with `uv run --locked` in the hooks uses the same versions as the verification. Hooks that download their own versions may disagree with it.
- Tests that need an external service or an emulator should have a marker, so that the verification works without them.
- Keep `--cov` in the `Makefile`, and not in the `addopts` of pytest. There, running a single test file would fail because of the minimum coverage.
- If the project also has integration tests, run them in a separate pytest command without `--cov`.
- Add `.coverage` to `.gitignore`.
