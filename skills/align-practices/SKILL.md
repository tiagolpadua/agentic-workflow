---
name: align-practices
description: Use when the user asks to align, apply or update the agentic-workflow practices in the current project, such as its AGENTS.md, hooks, verification, worktrees or path to main.
---

# Align practices

The practices and the procedure are in the `agentic-workflow` repository. This skill only gets its latest published version, so always follow what you read there.

The project to change is the one you were opened in. If it is `agentic-workflow` itself, stop and tell the user to open the project to align.

1. Clone the repository into `<path>`, a new temporary folder outside the project. If it fails, or there are no tags, stop and tell the user.

   ```bash
   git clone --bare https://github.com/tiagolpadua/agentic-workflow.git <path>
   git -C <path> tag --list 'v*' --sort=-v:refname  # The first line is <latest>
   git -C <path> show <latest>:README.md
   ```

2. Follow the section "If you are an agent asked to align a project" of that README, with the same `<path>`, which is already cloned. Read the README only from `<latest>`, because the default branch may have unpublished work.
