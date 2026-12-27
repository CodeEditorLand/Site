---
title: Maintain
section: "Elements"
order: 5
description:
    "Maintain is the Rust maintenance toolkit for Land: an atomic source tree of
    one definition per file, and a PascalCase CLI for policy, update, format,
    codegen, manual, icon, release, build, run and eliminate."
---

<a id="maintain-build-orchestrator"></a>

[Maintain](https://github.com/CodeEditorLand/Maintain) is the Rust maintenance
toolkit for the [Land](https://github.com/CodeEditorLand/Land) project. It is
the single entry point for the policy, the repositories, the manifests, the
dependency update, format, codegen, documentation, script, release, integration,
inventory, test, transfer, debug, build, run and eliminate passes.

The source tree is **atomic**: one independent definition per file, with the
kind named by the export (`Fn`, `Struct`, `Enum`, `Const`, `Trait`, `Type`).
Every file's `//!` doc states its contract, so the module docs are the
architecture. The library root is `Configuration/Source/Library.rs`; the binary
entry is `Configuration/Source/Main.rs`.

## CLI

Every command, long flag and value-enum spelling is **PascalCase**; most long
flags also carry lowercase or hyphenated aliases. The root parser has one
optional verb and no global flag table. At the current checkout the CLI has
**66 verbs**, including `Policy`, `Scopes`, `Repository`, `Update`, `Format`,
`Icon`, `Codegen`, `Documentation`, `Template`, `Manual`, `Derive`,
`Implementation`, `Script`, `Release`, `Integration`, `List`, `Test`,
`Knowledge`, `Verify`, `Reconcile`, `Build`, `Run`, `Eliminate`, `Container` and
`Legacy`. The build, codegen, docs and elimination surfaces are:

| Verb / surface                                                            | Current contract                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Build <Command>`                                                         | Five subcommands: `Build --Profile/-p <name> [--DryRun]`, `ListProfiles [--Verbose                                                                                                                                                                                                                                                                                                                                                       | -v]`, `ShowProfile <Profile>`, `ValidateProfile <Profile>`, `Resolve --Profile/-p <name> [--Format/-f <Table\|…>]`(default`Table`). Also works without a subcommand as `Maintain Build --Profile <name>`or`--Variant <name>`. Global flags: `--Profile/-p`, `--Config/-c`, `--Variant`, `--Flavor`(overlays joined with`+`), `--Workbench/-w`, `--NodeVersion/-n`, `--Environment/-e`, `--Dependency/-d`, repeatable `--Env KEY=VALUE`, `--DryRun`, `--Verbose/-v`, `--MergeEnv`(default`true`), and trailing `-- <BuildArgs…>`. |
| `Run <Command>`                                                           | Five subcommands: `Run --Profile/-p <name> [--HotReload] [--DryRun]`, `ListProfiles`, `ShowProfile`, `ValidateProfile`, `Resolve`. Shares `Profile`, `Config`, `Workbench`, `NodeVersion`, `Environment`, `Dependency`, `Env`, `DryRun`, `Verbose`, `MergeEnv`; it does **not** define `--Variant` or `--Flavor`. Run-only flags: `--HotReload` (default `true`), `--Watch` (default `true`), `--LiveReloadPort <u16>` (default `3001`). |
| `Codegen <Operation>`                                                     | Twelve operations: `Product`, `Identity`, `Sync`, `Contract`, `Reconcile`, `Tier`, `SwallowRules`, `Reverse`, `Services`, `Transport`, `DTO`, `Profiles`. Flags `--DryRun` and `--Check`. There is no `Route` operation; `Profiles` emits the per-route Cargo profiles, pairings and aliases.                                                                                                                                            |
| `Manual [--DryRun] [--Check]`                                             | Builds the manual catalog from live route tables, `.vscode/land-config.json`, `.config/land/profiles.toml`, `.env.Land*` and icon recipes; renders `Documentation/Manual/` Markdown (index, per-profile, per-flavor, per-shell, `Presets.md`, `Reactor.md`), writes `index.json` (`schema: land.build-manual/v1`, `generatedBy: Maintain Manual`) and publishes icon copies. `--Check` compares instead of writing; `--DryRun` plans.    |
| `Icon [--Variant] [--Flavor] [--Profile] [--Output] [--DryRun] [--Check]` | Generates the desktop icon set for the resolved identity from `Element/Mountain/app-icon.svg` or `app-icon-reactor.svg`; `--Check` fails when target files differ from what the source renders. Example: `Maintain Icon --Flavor Reactor --Check`.                                                                                                                                                                                       |
| `Eliminate [flags]`                                                       | Inline single-use bindings. Flags: `--Path/-p` (default `.`), `--Glob/-g` (default `**/*.{rs,ts,tsx,js,jsx,mjs,cjs}`), `--DryRun/-d`, `--MaxSize` (default `1000`), `--InlineComments`, `--Verbose/-v`, `--Reformat/-r`.                                                                                                                                                                                                                 |

Most long flags accept lowercase/hyphenated aliases: `--DryRun` → `dryrun`, `dry-run`; `--MergeEnv` → `mergeenv`, `merge-env`; `--NodeVersion` → `nodeversion`, `node-version`; `--LiveReloadPort` → `livereloadport`, `live-reload-port`; `--Glob` → `glob`; `--MaxSize` → `maxsize`, `max-size`; `--InlineComments` → `inlinecomments`, `inline-comments`.

```bash
# Format the tree; print the per-pass counts and change nothing.
Maintain Format --DryRun

# Update every ecosystem from the policy.
Maintain Update --Mode Outdated --Ecosystem Cargo --DryRun

# Build a route profile, or its generated Reactor variation.
Maintain Build --Profile debug-mountain
Maintain Build --Profile debug-electron-reactor

# Inspect and validate a profile.
Maintain Build ListProfiles --Verbose
Maintain Build ShowProfile debug-electron-reactor
Maintain Build ValidateProfile debug-electron-reactor
Maintain Build Resolve --Profile debug-mountain --Format Table

# Start the development server.
Maintain Run --Profile debug-mountain

# Regenerate and verify generated contracts and docs.
Maintain Codegen Profiles --Check
Maintain Manual --Check
Maintain Icon --Flavor Reactor --Check

# Inline single-use bindings in one tree.
Maintain Eliminate --Path ./Source --Glob '**/*.rs' --DryRun
```

The `package.json` scripts `Format` and `Update` call `cargo run -p Maintain -- Format` and `cargo run -p Maintain -- Update`; there is no separate `dum` alias in the repository. `FormatCheck` (Prettier) and `MatrixCheck` (`node Script/CheckCoverageMatrix.mjs`) are also package scripts. CI workflows added in wave 10 (`Rust.yml`, `JavaScript.yml`, `Python.yml`) were removed by user request; only `Auto.yml`, `GitHub.yml` and `Dependabot.yml` remain, so these checks are local, not an active CI gate.

## Architecture

`Configuration/Source/Library.rs` is the crate root (a schema index over the contexts); `Configuration/Source/Main.rs` is the binary entry point. The source is organised by context under `Configuration/Source/` — including `Build`, `CLI`, `Codegen`, `Configuration`, `Derive`, `Documentation`, `Format`, `Icon`, `Integration`, `Inventory`, `Knowledge`, `Manual`, `Policy`, `Query`, `Release`, `Repository`, `Run`, `Runtime`, `Script`, `Template`, `Test`, `Transfer`, `Update`, `Verify` and `Viewer` — rather than the old flat `Source/` layout.

| Context                                     | Role                                                                                                                                                              |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Configuration/Source/Build/`               | Configuration-driven build: route/profile resolution, Tauri invocation, TOML/JSON/plist editing, caches, target detection.                                        |
| `Configuration/Source/Run/`                 | Development run: dev server, environment merge, profile resolution, process orchestration, hot-reload watcher.                                                    |
| `Configuration/Source/CLI/Eliminate*`       | Maintain's filesystem layer and clap arguments for elimination (`Format`, `Process`, `Run`, `Stats`). The AST inliner itself lives in `Land/Substrate/Eliminate`. |
| `Configuration/Source/Manual/`              | Manual catalog, templates, rendering and `index.json` output.                                                                                                     |
| `Configuration/Source/Query/` and `Derive/` | Optional demand/import-closure analysis (`Query` feature) and editor derivation.                                                                                  |
| `Configuration/Source/Runtime/Command/`     | Process seam, streaming commands and hot-reload child supervision.                                                                                                |

`Build` resolves generated profiles from `.config/land/profiles.toml` and the generated `.config/land/generated/{profiles,pairings.toml,aliases.toml}`. `Maintain Codegen Profiles` emits **96 generated builds** (48 base route profiles + 48 `-reactor` variations), 96 pairings and 192 Cargo aliases; `-reactor` profiles add `ReactorBackend` and the Reactor icon while base profiles stay unchanged. `LAND_REACTOR_BUILD` defaults on with falsy opt-out and is independent of the Reactor gates.

## Eliminate: Safety and Cache

`Maintain Eliminate` is the CLI and filesystem layer; the transform lives in the workspace crate `Substrate/Eliminate`. The inliner rewrites only single-use Rust `let` bindings that are not mutated and not captured by a closure; it refuses ambiguous cases rather than guessing. Recent hardening commits `bf79c262` and `e8a8bd99` fixed shadow detection across typed/mut/destructured `let`, `if let`/`while let`/`match`/`for` patterns, typed closure params and block items; restricted format-capture rewriting to bare single-segment paths; and parenthesized generated splice blocks only in operand positions. Commit `c9ed3d0f` dogfooded the inliner across Substrate crates. These are analysis/refactoring changes; they are not a proof that every file was compile-verified by the sweep.

The content-addressed emit cache (`Substrate/Eliminate/Source/Stage/Emit/Cache.rs`) is enabled by default under `LAND_REACTOR_BUILD` (falsy values opt out) and caches only `Stage::Emit::Write` (`Write_Checked` always runs). A hit requires the recorded input digest to match and the existing output's SHA-256 to equal the recorded digest; otherwise the normal `Form`/`Save` path runs. Cache I/O failure degrades to a miss. Growth is bounded: default 4,096 entries, 30 days and 512 MiB of referenced output files, with `0` disabling a cap; commits use an advisory lock and bounded wait; counters are exposed; collection never deletes emitted outputs or foreign files. The Eliminate library suite was recorded at **199 passed, 0 failed** at the wave-10 closeout (`cargo test -p Eliminate --lib`).

## Query Closure and Hot-Reload Supervision

- **Query import closure** is behind the optional `Query` Cargo feature (`Query = ["dep:salsa", "dep:Intake"]`), so it is not compiled into a default build. In the current checkout it resolves named, default and namespace bindings, named/star/default re-export chains, package specifiers under `src/`, cycle back-edge names, out-of-line default exports, qualified type names and demanded-type deduplication. Limits recorded in the wave-10 notes: aliased imports/re-exports, default-of-imported-symbol, dynamic namespace access and cyclic fixpoint re-projection are not handled; broader Query families are pilot-only.
- **Hot-reload supervision** (`Configuration/Source/Runtime/Command/Supervise.rs` and `Decision`/`Policy`/`Tests`, wired through the run orchestration only when `HotReload`/`Watch` is enabled) restarts a console-owning child only when the watcher generation advances. A child that exits on its own is never restarted; bursts coalesce in a 300 ms debounce; poll is 50 ms, cooldown 500 ms, stop timeout 2 s, and restarts are capped at 16. A guard kills the direct child when the supervisor leaves scope or unwinds. It does not kill grandchildren and has no native filesystem event source beyond the generation counter.
- Maintain recorded **14 new tests** for the query/watch work and a default library result of **97 passed, 0 failed** (`cargo test -p Maintain --offline --lib`). The notes' expected 101 with the `Query` feature is an expectation, not a recorded run.

## Manual Generation Status

`Maintain Manual` is implemented by `Configuration/Source/Manual.rs`, `Manual/Run.rs`, `Manual/Write.rs`, `Manual/Catalog.rs`, `Manual/Render.rs`, `Manual/JSON.rs` and the authored `Manual/Text/` templates. The generator source now renders **96** build profiles (48 base + 48 `-reactor` variations) and includes `-reactor` profile templates. The committed `Documentation/Manual` snapshot was last regenerated in root commit `522eae3a`, before Maintain commit `5ab1d140` changed the generator; it still lists 48 profiles and has no `*-reactor.md` pages. `Manual/Reactor.md` and `Manual/Flavors/Reactor.md` were hand-patched afterwards for the default-on `LAND_REACTOR_BUILD` wording. Run `Maintain Manual` (or `--Check`) to regenerate from the current generator; do not assume the committed snapshot already contains the 48 new pages.

## Verification

From `Land/`:

```sh
cargo fmt -p Maintain -- --check
cargo check -p Maintain --all-targets
cargo test -p Maintain
cargo clippy -p Maintain --all-targets -- -D warnings
```

Recorded at the wave-10 closeout: `cargo test -p Maintain --offline --lib` → **97 passed, 0 failed**; `cargo build -p Maintain --offline` succeeded; `Maintain.exe Codegen DTO` exited 0; `Implementation --DryRun --Check` was current. No `Query`-feature test count and no `Maintain Manual --Check` result were recorded. The Maintain working tree also contains unrelated uncommitted edits under `Configuration/Source/Knowledge/Workaround/` from other work; CLI, Manual and Build sources are committed.

## Related

- [Maintain - Deep Dive](/Doc/deep-dive-maintain) - The contexts, CLI surface and data flow.
- [Land architecture](/Doc/architecture) - How Maintain fits the ecosystem.
- [ReactorBuild](/Doc/reactor-build) - Generated profiles, aliases and caches.
