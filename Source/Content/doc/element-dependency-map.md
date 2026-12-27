---
title: "Element Dependency Map"
section: "Elements"
order: 15
description:
    "The verified build and runtime relationships between the element directories -
    which element declares which, and which process talks to which."
---

[Project Structure](/Doc/project-structure) maps the Element directory by role. This page
is the other axis: the relationships between the elements, read from the manifests that
declare them and the protocols they speak. A name that suggests a dependency is not one;
every edge below is either a path or workspace entry in a Cargo or pnpm manifest, or a
service contract in a `.proto` file.

The tree has **seventeen Element directories** as of 2026-12-27: Air, Cache, Cocoon,
Common, Echo, Exchange, Grove, Maintain, Mist, Mountain, Rest, SideCar, Sky, Vine, Water,
Wind and Worker. `Element/.gitmodules` lists seventeen repositories on their own `Current`
branches. Output is no longer an Element; Exchange and Water are the two newer planes.
Every Element has a record on the site; this page covers their edges.

> [!NOTE]
> Checkout status: Land root HEAD `d8c80b5f` records `Element` at `cc2ebac2`, while the
> current `Element` checkout is `a0dcb144` (2026-12-27), which pins the seventeen nested
> Element repositories. The dependency edges below come from the current manifests in
> that checkout. `Documentation/GitHub/Architecture.md` and
> `VSCode-API-Coverage-Matrix.md` carry the same seventeen-Element list.

## How to Read an Edge 🔗

| Edge kind       | Evidence                                                      | Meaning                                       |
| --------------- | ------------------------------------------------------------- | --------------------------------------------- |
| Build (Rust)    | A `Cargo.toml` `[dependencies]` entry with `workspace = true` | The crate is compiled against the other crate |
| Build (pnpm)    | A `package.json` dependency on `@codeeditorland/<name>`       | The package is installed from the workspace   |
| Runtime (gRPC)  | A service in `Vine.proto` or `Air.proto`                      | One process calls the other over TCP          |
| Runtime (Tauri) | A command or event in the workbench                           | The webview calls the native host in-process  |

"Build" and "runtime" are different questions. A crate can be a build dependency and still
never run as a separate process (`Common`, `Vine`, `Cache`, `Exchange`, `Water`); a process
can talk to another with no package dependency at all (`Mountain` and `Cocoon` are separate
runtimes joined by gRPC; `Mountain` and `Grove` are joined by a transport without a Cargo
edge).

## The Build Graph 🏗️

### Rust (Cargo)

`Land/Cargo.toml` declares **63 workspace members**: **25 Substrate crates** and **38
Element members**. The Substrate crates are the shared, domain-neutral layer (Composite,
Compositional, Connective, Console, Constructive, Eliminate, Evidential, Fact, Factory,
Lexeme, Hosted, Identity, Kernel, Lexical, Operational, Projective, Pulse, Rail, Reactive,
Reactor, Spatial, Store, Style, Syntactic, Tabular). The 38 Element members are the 17
Element roots plus their nested crates: `Maintain/Grammar`, `Maintain/Intake`,
`Mountain/Lower`, `Water/Addon`, `Water/Compile`, `Water/Core`, `Water/Coverage`,
`Water/Emit`, `Water/Environment`, `Water/Events`, `Water/Example/Passthrough`,
`Water/Example/Record`, `Water/Extension`, `Water/Flow`, `Water/Harness`, `Water/Map`,
`Water/Node`, `Water/Parity`, `Water/Policy`, `Water/Reverse`, `Water/Schema`,
`Water/Script`, `Water/Shock`, `Water/Surface` and `Water/Typecheck`.

Every Element now declares shared Substrate crates as workspace dependencies. The
Element-to-Element edges in their `[dependencies]` sections are:

| Element  | Depends on other Elements (build)                          | Shared Substrate crates (build)                                                                                                                                                                          | Source                        |
| -------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| Air      | Common, Mist (optional), Vine                              | Composite, Compositional, Console, Hosted, Lexeme, Store                                                                                                                                                 | `Element/Air/Cargo.toml`      |
| Cache    | Common                                                     | Composite, Compositional, Lexeme, Store                                                                                                                                                                  | `Element/Cache/Cargo.toml`    |
| Common   | -                                                          | Composite, Compositional, Connective, Console, Hosted, Lexeme, Store                                                                                                                                     | `Element/Common/Cargo.toml`   |
| Echo     | Common                                                     | Composite, Compositional                                                                                                                                                                                 | `Element/Echo/Cargo.toml`     |
| Exchange | -                                                          | Composite, Compositional, Hosted, Store, Syntactic                                                                                                                                                       | `Element/Exchange/Cargo.toml` |
| Grove    | Common, Mist (optional)                                    | Composite, Compositional, Console, Hosted, Lexeme                                                                                                                                                        | `Element/Grove/Cargo.toml`    |
| Maintain | Common, Rest                                               | Composite, Compositional, Connective, Console, Constructive, Eliminate, Evidential, Factory, Hosted, Identity, Kernel, Lexeme, Operational, Projective, Pulse, Spatial, Store, Style, Syntactic, Tabular | `Element/Maintain/Cargo.toml` |
| Mist     | Common                                                     | Composite, Compositional, Lexeme                                                                                                                                                                         | `Element/Mist/Cargo.toml`     |
| Mountain | Air (optional), Cache, Common, Echo, Mist (optional), Vine | Composite, Compositional, Connective, Console, Hosted, Lexeme, Rail, Store, Reactor (optional)                                                                                                           | `Element/Mountain/Cargo.toml` |
| Rest     | Common                                                     | Composite, Compositional, Console (optional), Hosted, Lexeme, Operational, Projective, Store, Style, Syntactic                                                                                           | `Element/Rest/Cargo.toml`     |
| SideCar  | Common                                                     | Composite, Compositional, Hosted, Lexeme                                                                                                                                                                 | `Element/SideCar/Cargo.toml`  |
| Vine     | Common                                                     | Composite, Compositional, Hosted, Lexeme                                                                                                                                                                 | `Element/Vine/Cargo.toml`     |
| Water    | -                                                          | Hosted, Lexical, Spatial, Tabular, plus its Water subcrates                                                                                                                                              | `Element/Water/Cargo.toml`    |

Cocoon, Sky, Wind and Worker are TypeScript/pnpm packages with no Rust manifest. Exchange
and Water are Rust planes with no dependency on another Element root: Exchange reads every
Element's `Configuration/Source/Assembly.rs` as source and records export declarations into
shared `Store` families; Water owns the parity ledgers and generation/probing/reconciliation
subcrates. Neither is imported by the runtime Elements.

Optional edges are feature-gated, not unconditional: Air's `Mist` edge is used by its
`MistDNS` feature; Grove's `Mist` edge is used by its `websocket` feature; Mountain's `Air`
edge is behind `AirIntegration`, its `Mist` edges behind `MistDNS`/`MistWebSocket`, and its
`Reactor` edge behind the opt-in `Reactor*` features. Mountain's `ReactorBackend` umbrella
plus 43 leaves are not in its default features; none of the 48 base route profiles enables
`ReactorBackend`, while the paired `-reactor` profiles do. Reactor is therefore in-tree,
opt-in architecture, not the default backend.

### TypeScript (pnpm)

The pnpm workspace covers `Element/**` (`Land/pnpm-workspace.yaml`, excluding `**/Target/**`).
The internal edges in the Element `package.json` files are:

| Package | Depends on (build)                                                                                               | Source                        |
| ------- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| Cocoon  | `@codeeditorland/rest`, `@codeeditorland/wind`                                                                   | `Element/Cocoon/package.json` |
| Common  | `@codeeditorland/rest` (dev dependency)                                                                          | `Element/Common/package.json` |
| Echo    | `@codeeditorland/common`                                                                                         | `Element/Echo/package.json`   |
| Rest    | its four platform packages `rest-darwin-arm64`, `rest-darwin-x64`, `rest-linux-x64`, `rest-win32-x64` (optional) | `Element/Rest/package.json`   |
| Sky     | `@codeeditorland/common`, `@codeeditorland/rest`, `@codeeditorland/wind`, `@codeeditorland/worker`               | `Element/Sky/package.json`    |
| Wind    | `@codeeditorland/rest`                                                                                           | `Element/Wind/package.json`   |
| Worker  | `@codeeditorland/rest` (dev dependency)                                                                          | `Element/Worker/package.json` |

Cocoon no longer depends on `@codeeditorland/output`; Output is not an Element and has no
row in this graph. Rest's platform packages are optional native compiler artifacts, not
Elements; a build that does not install them still builds.

## The Runtime Graph ⚙️

| From                | To       | Protocol                                            | Evidence                                                                              |
| ------------------- | -------- | --------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Mountain            | Cocoon   | Vine gRPC, port 50052                               | `Proto/Vine.proto`, `service CocoonService`                                           |
| Cocoon              | Mountain | Vine gRPC, port 50051                               | `Proto/Vine.proto`, `service MountainService`                                         |
| Renderer (Sky/Wind) | Mountain | Vine gRPC `RendererService`, port 50051             | `Proto/Vine.proto`, `service RendererService`                                         |
| Mountain            | Air      | Air gRPC, `[::1]:50053`                             | `Element/Air/Proto/Air.proto`; `DEFAULT_AIR_SERVER_ADDRESS`; `AirIntegration` feature |
| Wind / Sky          | Mountain | Tauri commands and events                           | `@tauri-apps/api` `invoke()`; Architecture, IPC matrix                                |
| Cocoon extensions   | Mountain | Vine gRPC via Cocoon                                | `Vine.proto`; Architecture, IPC matrix                                                |
| Grove               | Mountain | gRPC / IPC / WASM / opt-in Mist WebSocket transport | Grove `Transport/Channel/`; Mountain `grove = []` tier gate                           |
| Land components     | Mist     | Private DNS for `editor.land` (opt-in)              | `Element/Mist/Configuration/Source/Function.rs`, `Server/`, `Resolver/`               |

Mist is an opt-in DNS layer, not a message bus: both the DNS server and the WebSocket
transport are off by default Cargo features, and the server starts only when
`MistDNS=Enabled` at runtime. Air is a persistent daemon that Mountain spawns when built
with `AirIntegration`. Maintain is build orchestration and has no runtime edge. SideCar
vendors Node.js binaries for the build/runtime and its `SideCarServe` binary launches a
Rest server tree; it is not a long-running Element process and no longer supplies a DNS
override. Worker is the service worker implementation for asset caching and offline
support. Grove is the Rust/WASM extension host, its own crate and binary; Cocoon remains
the default extension host. Exchange and Water are build/construction and
parity-ledger planes, not runtime processes.

## The Seventeen, and Where Each Is Documented 📚

| Element  | Build system | Role                                                                       | Page                                                   | Deep dive                            |
| -------- | ------------ | -------------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------ |
| Air      | Rust         | Persistent background daemon                                               | [Air](/Doc/air)                                        | [Deep Dive](/Doc/deep-dive-air)      |
| Cache    | Rust         | Memory-mapped asset cache and canonical-path cache                         | [Cache](/Doc/cache)                                    | -                                    |
| Cocoon   | pnpm         | Node.js extension host sidecar                                             | [Cocoon](/Doc/cocoon)                                  | [Deep Dive](/Doc/deep-dive-cocoon)   |
| Common   | Rust + pnpm  | Abstract core traits, `ActionEffect`, DTOs                                 | [Common](/Doc/common)                                  | [Deep Dive](/Doc/deep-dive-common)   |
| Echo     | Rust + pnpm  | Bounded work-stealing task scheduler                                       | [Echo](/Doc/echo)                                      | [Deep Dive](/Doc/deep-dive-echo)     |
| Exchange | Rust         | Construction/export plane: export declarations, resolution and publication | [Exchange](https://github.com/CodeEditorLand/Exchange) | -                                    |
| Grove    | Rust         | WASM extension host                                                        | [Grove](/Doc/grove)                                    | [Deep Dive](/Doc/deep-dive-grove)    |
| Maintain | Rust         | Build orchestration                                                        | [Maintain](/Doc/maintain)                              | [Deep Dive](/Doc/deep-dive-maintain) |
| Mist     | Rust         | Private DNS and local-first networking (opt-in)                            | [Mist](/Doc/mist)                                      | [Deep Dive](/Doc/deep-dive-mist)     |
| Mountain | Rust         | Tauri application, gRPC server, OS capabilities                            | [Mountain](/Doc/mountain)                              | [Deep Dive](/Doc/deep-dive-mountain) |
| Rest     | Rust + pnpm  | OXC-based TypeScript compiler                                              | [Rest](/Doc/rest)                                      | [Deep Dive](/Doc/deep-dive-rest)     |
| SideCar  | Rust         | Node.js runtime vendoring and `SideCarServe` launcher                      | [SideCar](/Doc/sidecar)                                | [Deep Dive](/Doc/deep-dive-sidecar)  |
| Sky      | pnpm         | Astro UI component layer                                                   | [Sky](/Doc/sky)                                        | [Deep Dive](/Doc/deep-dive-sky)      |
| Vine     | Rust         | gRPC protocol definitions                                                  | [Vine](/Doc/vine)                                      | [Deep Dive](/Doc/deep-dive-vine)     |
| Water    | Rust         | Parity ledger, generation, probing and reconciliation                      | [Water](https://github.com/CodeEditorLand/Water)       | -                                    |
| Wind     | pnpm         | Effect-style UI service layer and generic Vine codec                       | [Wind](/Doc/wind)                                      | [Deep Dive](/Doc/deep-dive-wind)     |
| Worker   | pnpm         | Service worker for asset caching                                           | [Worker](/Doc/worker)                                  | [Deep Dive](/Doc/deep-dive-worker)   |

The element repositories are named in `Element/.gitmodules`: each is an independent Git
repository on its own `Current` branch.

## Source 📐

Read for this page:

- `Land/Cargo.toml` - the 63 workspace members and workspace dependency table
- `Land/pnpm-workspace.yaml` - the pnpm workspace globs
- `Land/Element/*/Cargo.toml` - the Rust build edges above
- `Land/Element/*/package.json` - the pnpm build edges above
- `Land/Element/.gitmodules` - the seventeen element repositories
- `Land/Element/Vine/Proto/Vine.proto` - `MountainService`, `CocoonService` and `RendererService`
- `Land/Element/Air/Proto/Air.proto` - the Air service
- `Land/Element/Mist/Configuration/Source/Function.rs`, `Server/Build.rs` - opt-in DNS and the single-zone catalog
- `.notes/docs/reactor-backend-research/migration-wave-10.md` and `facts/reactor.md` - Reactor opt-in status and wave-10 evidence

## Related Documentation 📖

- [Project Structure](/Doc/project-structure) - the element layout, roles and naming rules
- [Architecture](/Doc/architecture) - the process model, component map and IPC matrix
- [Application Startup and Handshake](/Doc/workflow-startup) - the startup sequence these processes run
- [Build Matrix](/Doc/build-matrix) - per-element build variants and environment variables
- [Dependency Management](/Doc/dependency-management) - how the workspace pins and updates dependencies

---

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Land) |
[Report an Issue](https://github.com/CodeEditorLand/Land/issues)
