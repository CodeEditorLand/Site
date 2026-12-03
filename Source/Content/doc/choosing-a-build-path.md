---
title: "Choosing a Build Path"
section: "Start"
order: 1
description:
    "Which of the manual's three build paths fits your situation - the supported
    distribution, what each path assumes, and where each one goes next."
---

There is no public installer. Building from source is the only supported way to run
[Land](https://github.com/CodeEditorLand/Land) today, and three pages describe that build at
three depths. This page is the decision between them, not a fourth tutorial: it states what
the distribution currently supports, what every path assumes, and which page to open next.

If you already know you want the commands alone, go straight to
[Quickstart](/Doc/quickstart). If you want the authoritative reference for prerequisites,
the checkout and the artifact tree, go to [Installation](/Doc/installation). This page is
for the reader who is not yet sure which of those is theirs.

## The Supported Distribution 📋

| Fact                                 | State                 | Source                                               |
| ------------------------------------ | --------------------- | ---------------------------------------------------- |
| Channel                              | `PUBLIC`              | Download record, `Manifest()`                        |
| Published artifacts                  | None                  | `Content/Artifact/Manifest.ts`, `Published` is empty |
| macOS                                | `SOURCE ACTIVE`       | Download record, `Platforms()`                       |
| Windows                              | `RELEASE PREPARATION` | Download record, `Platforms()`                       |
| Linux                                | `RELEASE PREPARATION` | Download record, `Platforms()`                       |
| Installer, checksum, signature, size | Not published         | `Content/Artifact/Manifest.ts`, `ArtifactStateOf()`  |

A target named in the manifest is not an artifact. The record lists three platforms it is
prepared for; the table of files a reader can download is empty, which is why every install
path below ends at a source build. The state words are the site's own: `SOURCE ACTIVE` for
macOS, `RELEASE PREPARATION` for Windows and Linux, and `UNAVAILABLE` for a field that
exists and is empty. [Reading the Status and Release Records](/Doc/reading-the-status-and-release-records)
states the vocabulary itself.

## Which Path Is Yours 🧭

| If this is your situation                                               | Open                                    | What it gives you                                                                 |
| ----------------------------------------------------------------------- | --------------------------------------- | --------------------------------------------------------------------------------- |
| First build; you want the expected result and the recovery at each step | [Getting Started](/Doc/getting-started) | The guided walkthrough, with checkpoints and failure recovery                     |
| You know the repository and want one copyable sequence                  | [Quickstart](/Doc/quickstart)           | The same flow as condensed commands                                               |
| You need the authoritative environment, checkout and artifact reference | [Installation](/Doc/installation)       | Prerequisites, the element clone, both build steps, the artifact tree and signing |
| You are not sure the platform you are on is supported                   | this page, then Installation            | The distribution record above, then the requirements table                        |

Platform is the first prerequisite. macOS is the only platform the Download record marks
`SOURCE ACTIVE`; Windows and Linux are in `RELEASE PREPARATION`, and
[Installation](/Doc/installation)'s System Requirements table is the one place their floor
is stated. If the platform is not macOS, read that table before following any path.

All three paths build the same two steps in the same order: compile the VS Code Editor
submodule, then build the Land application. They differ in how much they explain, not in
what they produce. A profile name is accepted only by the script that declares it:
`Maintain/Debug/Build.sh` declares the `debug-*` profiles, and `Maintain/Release/Build.sh`
declares `production`, `web-browser` and the `release-*` profiles. A name passed to the
wrong script exits with `Unknown profile`.

## What Every Path Assumes 🧰

| Requirement   | Value                                                    | Source                                           |
| ------------- | -------------------------------------------------------- | ------------------------------------------------ |
| Rust          | 1.95.0+ (workspace MSRV)                                 | `Documentation/GitHub/Building.md`; `Cargo.toml` |
| Node.js       | 24; `24.22.1` pinned in the Editor submodule             | `Dependency/Microsoft/Dependency/Editor/.nvmrc`  |
| pnpm          | Installed globally                                       | `Documentation/GitHub/Building.md`               |
| Git           | With LFS support                                         | `Documentation/GitHub/Building.md`               |
| Network       | Required; both npm install and the extension build fetch | Download record, `SourceAssumptions`             |
| Offline build | No offline path today                                    | Download record, `SourceAssumptions`             |

The source build is a browser-sized TypeScript tree plus a Rust workspace; the toolchain
above is what the scripts expect, and the build guide is where each command is stated. Do
not pull the submodules recursively - each element is managed independently on its own
`Current` branch.

## Where the Path Ends 🏁

Every path ends at the same artifact: the native binary under
`Element/Mountain/Target/debug/`, the `.app` bundle beside it for a macOS profile, and the
compiled extension host and workbench assets inside their own element directories. The
first launch is a sequence of its own; [First Launch Checkpoints](/Doc/first-launch-checkpoints)
states what to observe, in order, and where to look when one checkpoint does not happen.

## Related Documentation 📖

- [Installation](/Doc/installation) - the authoritative prerequisites, checkout, build steps and artifact tree
- [Getting Started](/Doc/getting-started) - the build walked step by step, with checkpoints and recovery
- [Quickstart](/Doc/quickstart) - the build commands alone
- [First Launch Checkpoints](/Doc/first-launch-checkpoints) - what to observe after the build
- [Project Structure](/Doc/project-structure) - the element layout the build produces
- [Build Matrix](/Doc/build-matrix) - every profile, environment variable and per-element variant

---

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Land) |
[Report an Issue](https://github.com/CodeEditorLand/Land/issues)
