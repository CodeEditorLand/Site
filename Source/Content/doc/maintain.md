---
title: Maintain
section: "Elements"
order: 5
description:
    "Maintain is the Rust maintenance toolkit for Land: an atomic source tree of
    one definition per file, and a PascalCase CLI for policy, update, format,
    codegen, release, build, run and eliminate."
---

<a id="maintain-build-orchestrator"></a>

[Maintain](https://github.com/CodeEditorLand/Maintain) is the Rust maintenance
toolkit for the [Land](https://github.com/CodeEditorLand/Land) project. It is
the single entry point for the policy, the repositories, the manifests, the
dependency update, format, codegen, script, release, integration, inventory,
test, transfer, debug, build, run and eliminate passes.

The source tree is **atomic**: one independent definition per file, addressed by
`Source/[Context]/[Operation]/[Relation...]/Subject.rs`, with the kind named by
the export (`Fn`, `Struct`, `Enum`, `Const`, `Trait`, `Type`). Every file's
`//!` doc states its contract, so the path grammar and the module docs are the
architecture.

## CLI

Every command, long flag and value-enum spelling is **PascalCase**. The verbs:

| Verb                              | What it does                                                                                                                                 |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `Policy`                          | Print the resolved policy.                                                                                                                   |
| `Scopes`                          | List the manifests the policy lets the pass see.                                                                                             |
| `Repository <Operation>`          | Inspect or repair the tree's git repositories (`Status`, `Hooks`, `Sync`, `Absorb`, `Garbage`, `CommitGraph`, `PruneRemote`).                |
| `Update [Operation]`              | Plan, apply or inspect the dependency update (`Plan`, `Apply`, `Install`, `Pin`, `Verify`, `Tools`, `Scopes`).                               |
| `Format [--Only]`                 | Format the tree: line endings, Markdown tables and the four language passes (`Shell`, `Rust`, `Prettier`, `Python`, `Markdown`, `Dos2Unix`). |
| `Codegen <Operation>`             | Run a generator (`Product`, `Identity`, `Route`, `Sync`).                                                                                    |
| `Script <Operation> [Action]`     | Run an environment or release script (`Profile`, `Environment`, `Marker`, `Clean`, `Capture`, `Sign`).                                       |
| `Release --Version`               | Plan or write a release.                                                                                                                     |
| `Integration [--Apply]`           | Print the branch state every integration decision reads.                                                                                     |
| `List`                            | List every crate and package.                                                                                                                |
| `Test [--Check]`                  | Run the crate's tests, or check it, through cargo.                                                                                           |
| `Transfer --Source --Destination` | Copy one tree into another, only the files that differ.                                                                                      |
| `Debug`                           | Print the resolved policy, the repositories and the manifests.                                                                               |
| `Build <Command>`                 | Run the configuration-driven build (`Build`, `ListProfiles`, `ShowProfile`, `ValidateProfile`, `Resolve`).                                   |
| `Run <Command>`                   | Run the configuration-driven development server.                                                                                             |
| `Eliminate`                       | Inline single-use Rust `let` bindings across a file or tree.                                                                                 |

```bash
# Format the tree; print the per-pass counts and change nothing.
Maintain Format --DryRun

# Update every ecosystem from the policy.
Maintain Update --Mode Outdated --Ecosystem Cargo --DryRun

# Build the debug-mountain profile.
Maintain Build --Profile debug-mountain

# Start the development server.
Maintain Run --Profile debug-mountain

# Inline single-use bindings in one tree.
Maintain Eliminate --Path ./Source --Glob '**/*.rs' --DryRun
```

The `package.json` scripts `Format` and `Update` call `Maintain Format` and
`Maintain Update`, so `dum Format` / `dum Update` (or `pnpm run Format` /
`pnpm run Update`) use the same PascalCase surface.

## Architecture

`Source/Library.rs` is the crate root (a schema index over the contexts);
`Source/Main.rs` is the binary entry point. The 19 contexts are:

`Build`, `CLI`, `Codegen`, `Configuration`, `Debug`, `Eliminate`, `Format`,
`Integration`, `Inventory`, `Manifest`, `Policy`, `Release`, `Repository`,
`Run`, `Runtime`, `Script`, `Test`, `Transfer`, `Update`.

The build/run/eliminate trio:

| Context             | Role                                                                                                                    |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Source/Build/`     | The configuration-driven build: profiles, Tauri invocation, TOML/JSON/plist editing, the Rhai engine, target detection. |
| `Source/Run/`       | The development run: the dev server, environment merge, profile resolution, process handling.                           |
| `Source/Eliminate/` | The AST inliner: `syn` + `prettyplease`, the span-splice path and the safety predicates.                                |

The `Configuration` context owns `.vscode/land-config.json` (the profile,
workbench, feature and environment model); `Policy` owns `Policy.json`; the
`Update` context owns the plan/apply/refuse decision.

## Verification

From `Land/`:

```sh
cargo fmt -p Maintain -- --check
cargo check -p Maintain --all-targets
cargo test -p Maintain
cargo clippy -p Maintain --all-targets -- -D warnings
```

## Related

- [Maintain - Deep Dive](/Doc/deep-dive-maintain) - the contexts and the data flow.
- [Land architecture](/Doc/architecture) - how Maintain fits the ecosystem.
