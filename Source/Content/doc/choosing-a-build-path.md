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

| If this is your situation                                               | Open                                    | What it gives you                                                            |
| ----------------------------------------------------------------------- | --------------------------------------- | ---------------------------------------------------------------------------- |
| First build; you want the expected result and the recovery at each step | [Getting Started](/Doc/getting-started) | The guided walkthrough, with checkpoints and failure recovery                |
| You know the repository and want one copyable sequence                  | [Quickstart](/Doc/quickstart)           | The same flow as condensed commands                                          |
| You need the authoritative environment, checkout and artifact reference | [Installation](/Doc/installation)       | Prerequisites, the element clone, build steps, the artifact tree and signing |
| You are not sure the platform you are on is supported                   | this page, then Installation            | The distribution record above, then the requirements table                   |

Platform is the first prerequisite. macOS is the only platform the Download record marks
`SOURCE ACTIVE`; Windows and Linux are in `RELEASE PREPARATION`, and
[Installation](/Doc/installation)'s System Requirements table is the one place their floor
is stated. If the platform is not macOS, read that table before following any path.

All three paths end at the same build: one `Maintain Build --Profile <name>` invocation
(or `--Variant` / `--Flavor`). Maintain resolves the route, compiles Wind, runs Rest
Server's OXC compile over the vendored VS Code source, compiles Cocoon when the route
spawns the extension host, builds Sky pages, and builds and packages Mountain/Tauri.
They differ in how much they explain, not in what they produce.

A profile name is not owned by a shell script. `Maintain Build --Profile <name>` accepts
the **48 base route profiles** mapped onto **23 presets**, plus the generated
**`-reactor` variation** of each — **96 generated builds** in total (48 base + 48
`-reactor`). The same catalog has **10 shell variants**, **6 flavor entries** (Default
plus `RustOnly`, `NodeFirst`, `Full`, `Bundled`, `Reactor`) and **7 icon variants**.
`--Variant` selects a shell or flavor expression; `--Flavor` composes overlays with `+`.
The old `Maintain/Debug/Build.sh` and `Maintain/Release/Build.sh` scripts no longer exist.

Generated Cargo aliases cover the Rust-only path: `cargo land-<route>` builds Mountain and
`cargo land-check-<route>` checks it; append `-reactor` for the Reactor variation. The
192 aliases (96 build + 96 check) are emitted by `Maintain Codegen Profiles` into
`.config/land/generated/aliases.toml`, optionally included by the root
`.cargo/config.toml`. They do not run the full application pipeline or Tauri packaging —
that remains `Maintain Build`.

## What Every Path Assumes 🧰

| Requirement   | Value                                                             | Source                                                    |
| ------------- | ----------------------------------------------------------------- | --------------------------------------------------------- |
| Rust          | 1.85.0+ (workspace MSRV); nightly pinned by `rust-toolchain.toml` | `Cargo.toml`; `rust-toolchain.toml`                       |
| Node.js       | 24; root `.nvmrc` pins `24.22.3`, Editor submodule pins `24.23.0` | `.nvmrc`; `Dependency/Microsoft/Dependency/Editor/.nvmrc` |
| pnpm          | `12.30.1`, pinned in root `packageManager`                        | `package.json`                                            |
| Git           | With LFS support                                                  | `Documentation/GitHub/Building.md`                        |
| Network       | Required on a fresh checkout for dependency restore               | Build prerequisites                                       |
| Offline build | No documented offline path today                                  | Build prerequisites                                       |

The source build is a browser-sized TypeScript tree plus a Rust workspace; the toolchain
above is what the scripts expect, and the build guide is where each command is stated. Do
not pull the submodules recursively - each element is managed independently on its own
`Current` branch.

## Where the Path Ends 🏁

Every path ends at the same artifact set: the native Tauri application under
`Element/Mountain/Target/<level>/` (`Mountain` on macOS/Linux, `Mountain.exe` on Windows,
with bundles under `bundle/`), the compiled VS Code tree under
`Element/Rest/Target/Microsoft/VSCode/`, and the compiled extension host and workbench
assets inside their own element directories. The shared Cargo workspace target directory is
`Target/` at the Land root, per `.cargo/config.toml`. Signing, notarization and the updater
manifest are separate `Maintain Script` operations, not part of `Maintain Build`.

The first launch is a sequence of its own; [First Launch Checkpoints](/Doc/first-launch-checkpoints)
states what to observe, in order, and where to look when one checkpoint does not happen.

## Related Documentation 📖

- [Installation](/Doc/installation) - the authoritative prerequisites, checkout, build steps and artifact tree
- [Getting Started](/Doc/getting-started) - the build walked step by step, with checkpoints and recovery
- [Quickstart](/Doc/quickstart) - the build commands alone
- [First Launch Checkpoints](/Doc/first-launch-checkpoints) - what to observe after the build
- [Project Structure](/Doc/project-structure) - the element layout the build produces
- [Build Matrix](/Doc/build-matrix) - environment-file cascade, profiles, variables and per-element variants
- [Build Pipeline](/Doc/build-pipeline) - stages, generated Cargo config and artifact layout
- [Reactor and Proactor](/Doc/reactor) - opt-in execution cores and the `Reactor` flavor
- [Substrate](/Doc/substrate) - shared domain-neutral Rust layer
- [Reactor Build](/Doc/reactor-build) - build-script gate, caches and timings

---

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Land) |
[Report an Issue](https://github.com/CodeEditorLand/Land/issues)
