# Flutter

Suggested tools for the capabilities in [tooling.md](../practices/tooling.md). Keep the equivalent that the project already uses.

| Capability | Suggestion |
| --- | --- |
| Formatter | `dart format`, with `--output=none --set-exit-if-changed` in the verification |
| Linter | `flutter analyze` with `flutter_lints`, which already fails on warnings and infos |
| Type check | `flutter analyze`, the same command |
| Tests | `flutter_test`, run with `flutter test` |
| Test coverage | `flutter test --coverage`, with the minimum in `tool/coverage.dart` |
| Pinned runtime | Exact `flutter` version in `environment` in `pubspec.yaml` |
| Pinned dependencies | `pubspec.lock`, installed with `flutter pub get --enforce-lockfile` |
| Package manager settings | `environment` and `publish_to: none` in `pubspec.yaml` |
| Git hooks | Scripts in `.githooks/` |
| Verification | `./tool/verify.sh` |

## `pubspec.yaml`

```yaml
# Prevents publishing the app to pub.dev by accident.
publish_to: none

environment:
  # Below 3.9, a Flutter version newer than the one pinned is accepted.
  sdk: ^3.9.0
  # Exact version, without "^".
  flutter: 3.47.4
```

Use the versions of the project. `pub` has no file with settings like `.npmrc`, and `flutter pub get` has no option to wait a few days before accepting a new version. Updates only happen with `flutter pub upgrade` or a change in `pubspec.yaml`, so check the publication dates then.

## Test coverage

Flutter has no option for a minimum, and its report leaves out the files that no test loads. This script, in `tool/coverage.dart`, solves both without another dependency:

```dart
import 'dart:io';

const minimum = 75.0;
// Only code that is not written by hand.
final generated = RegExp(r'(\.g|\.freezed|/firebase_options)\.dart$');

Future<void> main() async {
  final package = RegExp(
    r'^name:\s*(\S+)',
    multiLine: true,
  ).firstMatch(File('pubspec.yaml').readAsStringSync())!.group(1);

  // Flutter only reports the files that a test loads, so this test loads all.
  final imports = Directory('lib')
      .listSync(recursive: true)
      .whereType<File>()
      .map((file) => file.path.replaceAll(r'\', '/'))
      .where((path) => path.endsWith('.dart') && !generated.hasMatch(path))
      .where(
        (path) => !RegExp(
          r'^part of ',
          multiLine: true,
        ).hasMatch(File(path).readAsStringSync()),
      )
      .map((path) => "import 'package:$package/${path.substring(4)}';")
      .join('\n');
  const allFiles = '.dart_tool/all_files_test.dart';
  File(allFiles).writeAsStringSync('$imports\n\nvoid main() {}\n');

  final report = File('coverage/lcov.info');
  if (report.existsSync()) report.deleteSync();
  final tests = await Process.start(
    'flutter',
    ['test', '--coverage', 'test/unit', allFiles],
    mode: ProcessStartMode.inheritStdio,
    runInShell: Platform.isWindows,
  );
  final result = await tests.exitCode;
  if (result != 0) exit(result);

  var found = 0, hit = 0, skip = false;
  for (final line in report.readAsLinesSync()) {
    if (line.startsWith('SF:')) {
      skip = generated.hasMatch(line.replaceAll(r'\', '/'));
    }
    if (skip) continue;
    if (line.startsWith('LF:')) found += int.parse(line.substring(3));
    if (line.startsWith('LH:')) hit += int.parse(line.substring(3));
  }
  final percent = found == 0 ? 0.0 : 100 * hit / found;
  stdout.writeln(
    'Coverage: ${percent.toStringAsFixed(2)}% of $found lines '
    '(minimum $minimum%)',
  );
  if (percent < minimum) exit(1);
}
```

It expects the unit and widget tests in `test/unit/`. Add to `generated` only files that are not written by hand.

## Verification and hooks

- `tool/verify.sh`:

  ```sh
  #!/bin/sh
  set -e
  flutter pub get --enforce-lockfile
  dart format --output=none --set-exit-if-changed lib test tool
  flutter analyze --no-pub
  dart run tool/coverage.dart
  flutter test --no-pub test/integration
  ```

  The last line is for projects with tests outside `test/unit/`. List each of their folders, so that they run without counting for the coverage.

- `.githooks/pre-commit`, which checks only the staged files:

  ```sh
  #!/bin/sh
  git diff --cached --name-only -z --diff-filter=ACMR -- '*.dart' |
    xargs -0 -r dart format --output=none --set-exit-if-changed
  ```

- `.githooks/pre-push`:

  ```sh
  #!/bin/sh
  # In a worktree, Git sets GIT_DIR, and Flutter cannot find its own version.
  unset $(git rev-parse --local-env-vars)
  exec ./tool/verify.sh
  ```

Make them executable, and activate the hooks once per clone:

```bash
chmod +x tool/verify.sh .githooks/*
git config core.hooksPath .githooks
```

CI installs the Flutter version in `pubspec.yaml`, and then runs `./tool/verify.sh`.

## Watch out for

- Put the activation command in the setup commands of `AGENTS.md`, because nothing runs it automatically.
- Do not remove the `unset` line from the pre-push hook. Without it, a push from a worktree fails, because Flutter reports its version as `0.0.0-unknown`.
- Test files must end in `_test.dart`. If a folder has none, `flutter test <folder>` runs other tests of the project and passes, without running those in the folder.
- Commit the images of golden tests. Without them, the tests fail in a new clone or worktree. Create them with `flutter test --update-goldens <file>`, and review the images before the commit.
- Raising `sdk` in `pubspec.yaml` may change the style applied by `dart format`. Make a separate commit only with the formatting.
- Add `.dart_tool/`, `build/` and `coverage/` to `.gitignore`, and keep `pubspec.lock` out of it.
- Keep `*.jks`, `*.keystore` and `android/key.properties` out of the repository, because they sign the app.
