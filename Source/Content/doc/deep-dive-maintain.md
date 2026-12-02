---
title: "Maintain - Deep Dive"
navTitle: "Maintain"
section: "Deep Dive"
order: 5
description:
    "Architecture overview of the Maintain build orchestrator: Rust binary
    and library, Rhai scripting engine, TOML/JSON5 config editing, data flow,
    integration points, and CLI configuration."
---

<a id="maintain---deep-dive"></a>

[Maintain](https://github.com/CodeEditorLand/Maintain) is the build orchestrator for [Land](https://github.com/CodeEditorLand/Land). It covers the internals of
the [Maintain](https://github.com/CodeEditorLand/Maintain) Rust binary: its architecture, module layout, data flow,
integration with other [Land](https://github.com/CodeEditorLand/Land) elements, and configuration options.

---

## Architecture 🏗

Maintain is a Rust binary and library. The CLI layer accepts subcommands and
delegates to the Rhai scripting engine or direct build functions. Configuration
editing is performed through `toml_edit` and `json5` for structured, non-lossy
modifications to project configuration files.

<img src="/Mermaid/0be4b3c23f1e8a2c.svg" alt="Mermaid diagram" />

---

## Key Modules 🔌

| Path                                                                                                                                           | Description                                                                                                     |
| :--------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------- |
| [`Source/main.rs`](https://github.com/CodeEditorLand/Maintain/tree/Current/Source/main.rs)                                                     | Binary entry point; dispatches to `Build`, `Run`, `Eliminate` or `Architecture`                                 |
| [`Source/Library.rs`](https://github.com/CodeEditorLand/Maintain/tree/Current/Source/Library.rs)                                               | Library root; re-exports the four modules                                                                       |
| [`Source/Architecture.rs`](https://github.com/CodeEditorLand/Maintain/tree/Current/Source/Architecture.rs)                                     | Emits the workspace architecture description                                                                    |
| `Source/Build/CLI/`                                                                                                                            | `clap` CLI: `Cli.rs`, `Commands.rs`, `GetAllProfiles.rs`, `OutputFormat.rs`                                     |
| [`Source/Build/Definition.rs`](https://github.com/CodeEditorLand/Maintain/tree/Current/Source/Build/Definition.rs)                             | Build group definitions: which elements to build, in what order                                                 |
| [`Source/Build/Fn.rs`](https://github.com/CodeEditorLand/Maintain/tree/Current/Source/Build/Fn.rs)                                             | Core build function dispatch: clean, compile, link, post-process                                                |
| `Source/Build/Process/`                                                                                                                        | Child process spawning (`Process.rs`) and plist environment assembly (`BuildPlistEnvironment.rs`)               |
| [`Source/Build/TomlEdit.rs`](https://github.com/CodeEditorLand/Maintain/tree/Current/Source/Build/TomlEdit.rs)                                 | Non-lossy TOML editing for `Cargo.toml` version bumps and dependency changes                                    |
| [`Source/Build/JsonEdit.rs`](https://github.com/CodeEditorLand/Maintain/tree/Current/Source/Build/JsonEdit.rs)                                 | JSON5-aware configuration editing for `package.json` and `.json5` files                                         |
| [`Source/Build/PlistEdit.rs`](https://github.com/CodeEditorLand/Maintain/tree/Current/Source/Build/PlistEdit.rs)                               | Editing of macOS `Info.plist` values during bundling                                                            |
| [`Source/Build/Pascalize.rs`](https://github.com/CodeEditorLand/Maintain/tree/Current/Source/Build/Pascalize.rs)                               | PascalCase ↔ words conversion utilities for naming convention enforcement                                       |
| [`Source/Build/WordsFromPascal.rs`](https://github.com/CodeEditorLand/Maintain/tree/Current/Source/Build/WordsFromPascal.rs)                   | The inverse conversion, used by naming checks                                                                   |
| [`Source/Build/GetTauriTargetTriple.rs`](https://github.com/CodeEditorLand/Maintain/tree/Current/Source/Build/GetTauriTargetTriple.rs)         | Detects current Rust target triple for [SideCar](https://github.com/CodeEditorLand/SideCar) binary selection    |
| `Source/Build/EnvironmentResolver.rs`                                                                                                          | Resolves environment variables with fallbacks for build-time configuration                                      |
| `Source/Build/Constant.rs`                                                                                                                     | Shared build constants                                                                                          |
| [`Source/Build/Logger.rs`](https://github.com/CodeEditorLand/Maintain/tree/Current/Source/Build/Logger.rs)                                     | Colored terminal output using the `colored` crate                                                               |
| [`Source/Build/Error.rs`](https://github.com/CodeEditorLand/Maintain/tree/Current/Source/Build/Error.rs)                                       | Unified error type for build failures                                                                           |
| [`Source/Build/Rhai/ConfigLoader.rs`](https://github.com/CodeEditorLand/Maintain/tree/Current/Source/Build/Rhai/ConfigLoader.rs)               | Loads and parses Rhai build configuration scripts                                                               |
| [`Source/Build/Rhai/ScriptRunner.rs`](https://github.com/CodeEditorLand/Maintain/tree/Current/Source/Build/Rhai/ScriptRunner.rs)               | Executes Rhai scripts within the build context with [Land](https://github.com/CodeEditorLand/Land) API bindings |
| [`Source/Build/Rhai/EnvironmentResolver.rs`](https://github.com/CodeEditorLand/Maintain/tree/Current/Source/Build/Rhai/EnvironmentResolver.rs) | Exposes environment variable resolution to Rhai scripts                                                         |
| `Source/Run/`                                                                                                                                  | The run pipeline: start an element or the editor from a built tree, with its own `CLI.rs` and `Fn.rs`           |
| `Source/Eliminate/`                                                                                                                            | The elimination pass: `Transform/` and the configuration pruning it drives                                      |

---

## Data Flow 🔄

<img src="/Mermaid/5becfbd1ececd232.svg" alt="Mermaid diagram" />

---

## Integration Points 🔗

| Connecting Element                                                                                | Direction     | Mechanism                            | Description                                                                                                                                                     |
| :------------------------------------------------------------------------------------------------ | :------------ | :----------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[Mountain](https://github.com/CodeEditorLand/Mountain)**                                        | Build target  | `cargo build` subprocess             | [Maintain](https://github.com/CodeEditorLand/Maintain) compiles [Mountain](https://github.com/CodeEditorLand/Mountain) as part of the debug/release build group |
| **[Air](https://github.com/CodeEditorLand/Air)**                                                  | Build target  | `cargo build` subprocess             | Air daemon compiled alongside [Mountain](https://github.com/CodeEditorLand/Mountain)                                                                            |
| **[Echo](https://github.com/CodeEditorLand/Echo)**                                                | Build target  | `cargo build` subprocess             | Echo scheduler compiled as a dependency of [Mountain](https://github.com/CodeEditorLand/Mountain)                                                               |
| **[Rest](https://github.com/CodeEditorLand/Rest)**                                                | Build target  | `cargo build` subprocess             | Rest compiler binary built for use by [Output](https://github.com/CodeEditorLand/Output)                                                                        |
| **[SideCar](https://github.com/CodeEditorLand/SideCar)**                                          | Build target  | `cargo build` subprocess             | SideCar Download tool compiled and run as part of setup                                                                                                         |
| **[Output](https://github.com/CodeEditorLand/Output)**                                            | Build trigger | `pnpm run prepublishOnly` subprocess | [Maintain](https://github.com/CodeEditorLand/Maintain) triggers TypeScript builds via pnpm                                                                      |
| **[Wind](https://github.com/CodeEditorLand/Wind) / [Sky](https://github.com/CodeEditorLand/Sky)** | Build trigger | `pnpm run prepublishOnly` subprocess | Frontend packages built through Turborepo via [Maintain](https://github.com/CodeEditorLand/Maintain)                                                            |

---

## Configuration 🛠

| Option         | CLI Flag                       | Description                                              |
| :------------- | :----------------------------- | :------------------------------------------------------- |
| Build mode     | `debug` / `release` subcommand | Controls `--release` flag and optimization level         |
| Target triple  | `--target`                     | Rust target triple for cross-compilation                 |
| Element filter | `--element`                    | Build only a specific element rather than the full group |
| Script path    | `--script`                     | Override the default Rhai build configuration script     |
| Verbosity      | `--verbose`                    | Enable detailed subprocess output logging                |

### Shell Script Entry Points

| Script                                                                                            | Purpose                                                                                |
| :------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------- |
| [`Debug.sh`](https://github.com/CodeEditorLand/Land/tree/Current/Maintain/Debug.sh)               | Full debug build of all elements                                                       |
| [`Dev-Mountain.sh`](https://github.com/CodeEditorLand/Land/tree/Current/Maintain/Dev-Mountain.sh) | Hot-reload development mode for [Mountain](https://github.com/CodeEditorLand/Mountain) |
| [`Release.sh`](https://github.com/CodeEditorLand/Land/tree/Current/Maintain/Release.sh)           | Optimized release build with all elements                                              |
| [`Profile.sh`](https://github.com/CodeEditorLand/Land/tree/Current/Maintain/Profile.sh)           | Release build with profiling instrumentation                                           |
| [`Debug/All.sh`](https://github.com/CodeEditorLand/Land/tree/Current/Maintain/Debug/All.sh)       | Debug all components including frontend                                                |
| `Debug/Wind.sh`                                                                                   | Debug [Wind](https://github.com/CodeEditorLand/Wind) TypeScript service layer only     |

---

## Related Documentation 📖

- [Maintain element overview](/Doc/maintain)
- [Mountain deep dive](/Doc/deep-dive-mountain)
- [Architecture overview](/Doc/architecture)
