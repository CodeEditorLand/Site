---
title: "Maintain - Deep Dive"
navTitle: "Maintain"
section: "Deep Dive"
order: 5
description: "The Maintain source tree: the 19 contexts, the PascalCase CLI, the
    build/run/eliminate pipeline, and the verification matrix."
---

<a id="maintain---deep-dive"></a>

[Maintain](https://github.com/CodeEditorLand/Maintain) is the Rust maintenance
toolkit for [Land](https://github.com/CodeEditorLand/Land). Its source is
atomic: one independent definition per file, addressed by
`Source/[Context]/[Operation]/[Relation...]/Subject.rs`, with the kind named by
the export.

Every file's `//!` doc states its contract; the path grammar and the module
docs are the architecture.

## Contexts

| Context          | Owns                                                                                                              |
| ---------------- | ----------------------------------------------------------------------------------------------------------------- |
| `Runtime/`       | The `Error` enum, the one process seam (`Command`), `Root/Resolve`.                                               |
| `Configuration/` | `LandConfig`, `Profile`, `Templates`, `Workbench`, the CLI config, `Load`, `Parse`, `Output/Format`.              |
| `Policy/`        | The resolved policy, its sections, `Fallback`, `Load`, `Describe`, `Scope/Show`.                                  |
| `Manifest/`      | Declared dependency files, entries, `Kind`, `Lock`/`Bare`/`Cargo`/`NPM`, `Write`.                                 |
| `Update/`        | `Verb`, `Run`/`Plan`/`Apply`/`Install`/`Pin`/`Verify`/`Tools`/`Refuse`/`Workspace`/`Ecosystem`/`Show`, `Require`. |
| `Repository/`    | `Verb`, `Struct`, `Change`, `Report`, `Submodule`, the git operations.                                            |
| `Format/`        | `Kind`, `Target`, `Outcome`, `Report`, the six passes.                                                            |
| `Codegen/`       | `Verb`, `Emit`, `Product`, `Identity`, `Route`, the four generators.                                              |
| `Script/`        | `Verb`, `Action`, the six scripts.                                                                                |
| `Release/`       | `Struct`, `Member`, `Plan`/`Bump`/`Notes`.                                                                        |
| `Integration/`   | `Plan`.                                                                                                           |
| `Inventory/`     | `Row`, `Manifests`.                                                                                               |
| `Test/`          | `Run`.                                                                                                            |
| `Transfer/`      | `Struct`, `File`, `Copy`.                                                                                         |
| `Debug/`         | `Dump`.                                                                                                           |
| `Build/`         | `Run`, `Argument`, `Fallback`, `Error`, `Log`, `Process/`, `Rhai/`, `Edit/`, `Target/`, `Text/`.                  |
| `Run/`           | `Execute`, `Argument`, `Fallback`, `Error`, `Log`, `Process/`, `Environment/`, `Profile/`.                        |
| `Eliminate/`     | `Run`, `Options`, `Fallback`, `Error`, `Log`, `Process/`, `Transform/`.                                           |
| `CLI/`           | The one PascalCase parser and dispatch.                                                                           |

## CLI

Every command, long flag and value-enum spelling is PascalCase. The build/run
verbs keep their subcommands (`Build`, `ListProfiles`, `ShowProfile`,
`ValidateProfile`, `Resolve`) and the global flags (`Profile`, `Config`,
`Workbench`, `NodeVersion`, `Environment`, `Dependency`, `Env`, `DryRun`,
`Verbose`, `MergeEnv`, `HotReload`, `Watch`, `LiveReloadPort`).

```bash
Maintain Policy
Maintain Scopes
Maintain Repository Status --DryRun
Maintain Update --Mode Outdated --Ecosystem Cargo --DryRun
Maintain Format --Only Rust,Markdown --DryRun
Maintain Codegen Route --DryRun
Maintain Script Profile List
Maintain Release --Version 0.0.2 --DryRun
Maintain Integration
Maintain List
Maintain Test --Check
Maintain Transfer --Source A --Destination B --DryRun
Maintain Debug
Maintain Build --Profile debug-mountain
Maintain Run --Profile debug-mountain
Maintain Eliminate --Path ./Source --Glob '**/*.rs' --DryRun
```

External contracts are pinned, not renamed: `Policy.json` keys, environment
variables, external tool arguments and file paths keep their shipped spelling.

## Verification

```sh
cargo fmt -p Maintain -- --check
cargo check -p Maintain --all-targets
cargo test -p Maintain
cargo clippy -p Maintain --all-targets -- -D warnings
```

## Related Documentation

- [Maintain element overview](/Doc/maintain)
- [Land architecture](/Doc/architecture)
