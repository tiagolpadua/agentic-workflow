# Java

Suggested tools for the capabilities in [tooling.md](../practices/tooling.md). Keep the equivalent that the project already uses. The examples use Maven, and Gradle has the same capabilities.

| Capability | Suggestion |
| --- | --- |
| Formatter | Spotless with google-java-format |
| Linter | Checkstyle, or Error Prone during compilation |
| Static analysis | SpotBugs, and compiler warnings as errors: `-Xlint:all -Werror` |
| Tests | JUnit, with JaCoCo for coverage |
| Pinned runtime | `maven.compiler.release` in `pom.xml`, and `.sdkmanrc` |
| Pinned dependencies | Exact versions and BOMs in `pom.xml`, without version ranges |
| Package manager settings | Maven Wrapper (`mvnw`) and `.mvn/maven.config` |
| Git hooks | Scripts in `.githooks/` |
| Verification | `./mvnw verify` |

With Gradle, use the Gradle Wrapper, dependency locking, `gradle.properties` and `./gradlew check`.

## `.mvn/maven.config`

It is the equivalent of `.npmrc`: options that apply to every Maven command in the project.

```text
--strict-checksums
```

It makes the build fail when a downloaded file does not match its checksum. Credentials for private repositories belong in `~/.m2/settings.xml`, never in the project.

## Verification and hooks

Bind the `check` goals of Spotless, Checkstyle and SpotBugs to the build, so that `./mvnw verify` runs everything.

Java has no standard hook manager. Scripts in a folder of the repository are enough, and need no dependency:

- `.githooks/pre-commit`:

  ```sh
  #!/bin/sh
  exec ./mvnw -q spotless:check
  ```

- `.githooks/pre-push`:

  ```sh
  #!/bin/sh
  exec ./mvnw -q verify
  ```

Make both executable, and activate them once per clone:

```bash
chmod +x .githooks/*
git config core.hooksPath .githooks
```

CI runs `./mvnw verify`.

## Watch out for

- Put the activation command in the setup commands of `AGENTS.md`, because nothing runs it automatically.
- The verification must use `spotless:check`. With `spotless:apply`, it changes files and never reports a formatting problem.
- The pre-commit hook checks the whole project, and not only the staged files. If it becomes slow, limit it with the `ratchetFrom` option of Spotless.
