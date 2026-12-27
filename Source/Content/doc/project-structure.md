---
title: "Project Structure"
section: "Start"
order: 5
description:
    "The Land workspace layout: the 17 Elements, the shared Substrate crates,
    the Maintain build CLI and the rules that keep the tree navigable."
---

[Land](https://github.com/CodeEditorLand/Land) is a workspace of named
**Elements** under `Element/`, shared **Substrate** crates under `Substrate/`,
and pinned dependencies under `Dependency/`. The Elements are independent Git
repositories managed on `Current`; the Substrate crates are shared workspace
members. The repository root owns the Cargo and pnpm workspace configuration,
environment overlays and the Maintain build CLI.

**Where this sits in the path:** read this page after
[Installation](/Doc/installation) and whichever build page you followed -
[Getting Started](/Doc/getting-started) or [Quickstart](/Doc/quickstart). It is
the map of the tree those pages build, and the naming rules that keep it
navigable.

## Top-Level Layout

```text
Land/
  Element/                 # 17 Element repositories (gitlinks; never git add .)
    Maintain/              # Maintain CLI and its library crates
  Substrate/               # 25 shared Rust workspace member paths
    Reactor/               # Opt-in Reactor/Proactor core
    Eliminate/             # AST inliner used by Maintain Eliminate
    Store/                 # Shared durable families
    ...
  Dependency/              # Pinned dependency submodules
    Microsoft/Dependency/Editor/  # Upstream VS Code source; compiled, never edited
  Documentation/           # INDEX, GitHub guides, generated Manual, Module notes
  .config/land/            # Authored profiles.toml and generated Cargo profiles
  .cargo/config.toml       # Workspace Cargo config; includes generated aliases
  .github/workflows/       # Auto.yml, GitHub.yml, Dependabot.yml
  .env.Land*               # Base environment and flavor overlays
  Cargo.toml               # Rust workspace: 63 members (25 Substrate + 38 Element)
  Cargo.lock               # Rust dependency lockfile
  pnpm-workspace.yaml      # pnpm workspace configuration
  package.json             # Root scripts and workspace metadata
  turbo.json               # Turborepo task and cache configuration
  rust-toolchain.toml      # Pinned toolchain channel and components
  rustfmt.toml             # Workspace Rust formatting rules
```

There is no root `Maintain/` directory. The build tool is the
[`Maintain`](https://github.com/CodeEditorLand/Maintain) Element at
`Element/Maintain`, invoked as `Maintain Build`, `Maintain Run`, `Maintain
Manual`, `Maintain Codegen` or `Maintain Eliminate`. There is no `biome.json`;
formatting is owned by the repository's Rust, Prettier and Site maintenance
scripts.

## Element Map

Land's current `Element/.gitmodules` declares **17 Elements**. Thirteen are Rust
workspace crates and four are TypeScript packages.

### Rust Elements

| Element      | Path               | Role                                                                                                                                                                                               |
| ------------ | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Common**   | `Element/Common`   | Shared async trait contracts, DTOs, error types and typed effect foundations. Declares service interfaces; concrete hosts implement them.                                                          |
| **Cache**    | `Element/Cache`    | Process-wide caching primitives: memory-mapped assets and canonical-path caching.                                                                                                                  |
| **Echo**     | `Element/Echo`     | Work-stealing task scheduler with priority queues. One execution service Mountain uses; the opt-in Reactor/Proactor layer sits beside it rather than replacing Tokio.                              |
| **Vine**     | `Element/Vine`     | gRPC protocol definitions and transport. `Vine.proto` defines the Mountain/Cocoon/Air services on loopback ports 50051-50053.                                                                      |
| **Mountain** | `Element/Mountain` | Primary native Tauri application. Implements Common contracts, hosts the Vine server, dispatches Tauri commands and owns OS capabilities. Its Reactor integration is behind opt-in Cargo features. |
| **Mist**     | `Element/Mist`     | Local DNS for the `*.editor.land` loopback zone.                                                                                                                                                   |
| **Air**      | `Element/Air`      | Optional background daemon: updates, indexing, signing, health and related services, reached over gRPC.                                                                                            |
| **Rest**     | `Element/Rest`     | OXC-based TypeScript compiler, bundler and server pipeline. Owns the compiled VS Code tree and the `RestReactorBuild` single-parse feature.                                                        |
| **Grove**    | `Element/Grove`    | Wasmtime-backed Rust/WASM extension host with capability isolation.                                                                                                                                |
| **SideCar**  | `Element/SideCar`  | Vendored Node.js runtime management: exact binaries per target triple, download, cache and version resolution.                                                                                     |
| **Exchange** | `Element/Exchange` | Element-agnostic construction/export plane: scans declared assemblies and dialects, projects exports, resolves Requires/Provides and writes the shared catalogs.                                   |
| **Water**    | `Element/Water`    | VS Code parity ledger, generator and live probe. Owns the coverage, policy, replay and parity ledgers and emits generated surface tables.                                                          |
| **Maintain** | `Element/Maintain` | PascalCase CLI and library for build, run, codegen, manual, icon, formatting, repository, release, test and eliminate operations.                                                                  |

### TypeScript Elements

| Element    | Path             | Role                                                                                                                      |
| ---------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------- |
| **Cocoon** | `Element/Cocoon` | Node.js extension-host sidecar. Runs VS Code extensions with a lean async bootstrap and talks to Mountain over Vine gRPC. |
| **Wind**   | `Element/Wind`   | Workbench service and compatibility layer inside the WebView.                                                             |
| **Sky**    | `Element/Sky`    | Astro/Vite UI layer: workbench routes, shells and the Tauri event bridge.                                                 |
| **Worker** | `Element/Worker` | Service worker for asset caching, offline support and dynamic CSS module handling.                                        |

**Output is no longer an Element.** The former `Output` repository was removed
from the Element submodule on 2026-12-22; Rest now owns the compiled VS Code
tree. The `/Doc/output` page remains as a retired record for readers arriving
from older links.

### Shared Substrate

`Substrate/` holds 25 workspace member paths used by the Elements and tooling.
They are not additional Element repositories. Current members are:

`Composite`, `Compositional`, `Connective`, `Console`, `Constructive`,
`Eliminate`, `Evidential`, `Fact`, `Factory`, `Factory/Lexeme`, `Hosted`,
`Identity`, `Kernel`, `Lexical`, `Operational`, `Projective`, `Pulse`, `Rail`,
`Reactive`, `Reactor`, `Spatial`, `Store`, `Style`, `Syntactic`, `Tabular`.

[Reactor](/Doc/reactor) is the domain-neutral state and completion core behind
the opt-in Mountain Reactor gates. [Eliminate](/Doc/maintain) is the inliner
crate that Maintain's `Eliminate` command drives. See [Substrate](/Doc/substrate)
for the layer map and [Exchange](/Doc/exchange) and [Water](/Doc/water) for the
catalogs and parity ledgers built across Elements.

### Dependency Submodules

| Dependency           | Path                                     | Role                                                                                                                                  |
| -------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **Editor**           | `Dependency/Microsoft/Dependency/Editor` | Upstream VS Code source. Compiled as an input; never edit `src/vs/**`.                                                                |
| **Tauri and others** | `Dependency/...`                         | Pinned toolchains and libraries consumed by the workspace. Treat as read-only; changes belong upstream or in a deliberate pin update. |

## Build System Architecture

The build has three layers rather than two shell scripts:

1. **Resolve and generate.** `Maintain Build` resolves a route profile and its
   flavor overlays into a build plan, applies environment overlays and drives
   the non-Rust stages (Wind, Rest, Cocoon, Sky, sidecar staging and packaging).
   `Maintain Codegen Profiles` materializes the generated Cargo configs from
   `.config/land/profiles.toml` and the live route tables.
2. **Compile.** Cargo compiles the Rust workspace using a compiler profile and
   real Cargo features. The generated `land-<route>` and
   `land-check-<route>` aliases cover the 48 base routes and their 48
   `-reactor` variations; an alias builds or checks Mountain only, not the
   packaged application.
3. **Package and verify.** Tauri bundling and platform signing belong to the
   full Maintain pipeline. The platform toolchain must be present; a Rust-only
   alias is not a package build.

The route catalog has **48 base profiles** (39 table entries plus 9 configured
extras) which expand to **96 generated builds** with the paired `-reactor`
variations. There are 23 presets, 10 shell variants, six flavor entries
(`Default`, `RustOnly`, `NodeFirst`, `Full`, `Bundled`, `Reactor`) and seven
icon variants. See [Build Matrix](/Doc/build-matrix), [Build Pipeline](/Doc/build-pipeline)
and [Reactor Build](/Doc/reactor-build) for the commands and gates.

Each Element keeps its build output inside its own folder under `Target/` where
it has one. The root workspace also uses `Target/` for Cargo output and bounded
Reactor caches. Never treat generated output as source.

## Naming Conventions

### TypeScript

- PascalCase filenames, one independent definition per file where the Element
  uses the atomic layout.
- `import type` for type-only imports; `await import()` for runtime values where
  the module needs it.
- Tabs for indentation, line width 80.
- Arrow-async functions and `satisfies` for typed literals are the prevailing
  style in the newer Element and Site code.
- Follow the conventions of the Element you are editing rather than importing a
  style from another package.

### Rust

- Edition 2024; workspace `rust-version` is declared in `Cargo.toml` and the
  active toolchain is pinned in `rust-toolchain.toml`.
- PascalCase filenames and modules, one independent definition per file in the
  newer atomic crates.
- `rustfmt` follows the workspace `rustfmt.toml`.
- Follow each crate's existing ownership and export conventions. Shared
  Substrate crates such as `Reactor` publish their public surface from the
  crate root; avoid redundant re-export paths.

### Environment Variables

- PascalCase for Land variables: `CargoFeatures`, `HotReload`, `TierFileSystem`,
  `LAND_REACTOR_BUILD` (the explicit `LAND_*` namespace is used for build-system
  switches).
- Upstream casing is preserved for external tools: `TAURI_*`, `CARGO_*`,
  `NODE_*`, `RUST_LOG`.
- Runtime `Tier*` overrides remain available where the routing resolver reads
  them; build-time feature selection and runtime overrides are different axes.

## What Never to Edit

> [!WARNING]
> Editing these paths overwrites generated output or corrupts submodule state.

| Path                                                                                                    | Reason                                                                             |
| ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `Target/` under Land, an Element or a Substrate crate                                                   | Generated Cargo, build, cache or packaged output. Edit the source and rebuild.     |
| `Element/Rest/Generated/**`, `Element/Mountain/Configuration/Generated/**`, `.config/land/generated/**` | Generated facts, catalogs, profiles or aliases. Change their owner and regenerate. |
| `Dependency/Microsoft/Dependency/Editor/src/vs/**`                                                      | Upstream VS Code source. Changes are not owned here and are lost on sync.          |
| `git add .` across submodules                                                                           | Stages gitlink contents as trees and corrupts the index. Stage files by name.      |

## Related Documentation

- [Architecture](/Doc/architecture) - process model, component map and IPC.
- [Substrate](/Doc/substrate) - the shared Rust layer.
- [Exchange](/Doc/exchange) and [Water](/Doc/water) - export catalogs and parity.
- [Build Matrix](/Doc/build-matrix) and [Build Pipeline](/Doc/build-pipeline) -
  profiles, overlays and stages.
- [Maintain](/Doc/maintain) - the CLI that owns build and code generation.
- [CI/CD Pipeline](/Doc/ci-cd-pipeline) - what GitHub actually runs, and what it
  does not.
