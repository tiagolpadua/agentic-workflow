# Java

Suggested tools for the capabilities in [tooling.md](../practices/tooling.md). Keep the equivalent that the project already uses. The examples use Maven, and Gradle has the same capabilities.

| Capability | Suggestion |
| --- | --- |
| Formatter | Spotless with google-java-format |
| Linter | Checkstyle, or Error Prone during compilation |
| Static analysis | SpotBugs, and compiler warnings as errors: `-Xlint:all -Werror` |
| Tests | JUnit |
| Test coverage | JaCoCo, with a minimum in its `check` goal |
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

## Test coverage

In the `plugins` of `pom.xml`:

```xml
<plugin>
  <groupId>org.jacoco</groupId>
  <artifactId>jacoco-maven-plugin</artifactId>
  <version><!-- exact version --></version>
  <executions>
    <execution>
      <goals>
        <goal>prepare-agent</goal>
      </goals>
    </execution>
    <execution>
      <id>check-coverage</id>
      <!-- After the unit tests and before the integration tests. -->
      <phase>prepare-package</phase>
      <goals>
        <goal>report</goal>
        <goal>check</goal>
      </goals>
      <configuration>
        <rules>
          <rule>
            <element>BUNDLE</element>
            <limits>
              <limit>
                <counter>LINE</counter>
                <value>COVEREDRATIO</value>
                <minimum>0.75</minimum>
              </limit>
            </limits>
          </rule>
        </rules>
      </configuration>
    </execution>
  </executions>
</plugin>
```

With Gradle, set the same limit in `jacocoTestCoverageVerification`, and make `check` depend on it, because it does not by default.

## Verification and hooks

Bind the `check` goals of Spotless, Checkstyle and SpotBugs to the build, so that `./mvnw verify` runs everything. The coverage check above is already bound.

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
- JaCoCo skips the check, without failing, when there is no execution data. This happens in a module without tests, or when `argLine` in the Surefire settings replaces the value set by JaCoCo. In that case, start it with `@{argLine}`.
- JaCoCo adds to the data of earlier runs, including integration tests. Use `./mvnw clean verify` when the coverage looks wrong, and always when proving that the check fails.
- In a project with several modules, the minimum applies to each module.
