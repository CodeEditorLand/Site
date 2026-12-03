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

The tree has sixteen element directories, and the site files a record for every one of
them. Sixteen have a dedicated page in this manual, and fourteen have a deep dive; Cache and
Output are the two whose page is filed under the element's own name rather than under a
deep dive. Cache's record is [`/Element/cache`](/Element/cache), and its manual row in the
architecture band points at [`/Doc/cache`](/Doc/cache).

## How to Read an Edge 🔗

| Edge kind       | Evidence                                                      | Meaning                                       |
| --------------- | ------------------------------------------------------------- | --------------------------------------------- |
| Build (Rust)    | A `Cargo.toml` `[dependencies]` entry with `workspace = true` | The crate is compiled against the other crate |
| Build (pnpm)    | A `package.json` dependency on `@codeeditorland/<name>`       | The package is installed from the workspace   |
| Runtime (gRPC)  | A service in `Vine.proto` or `Air.proto`                      | One process calls the other over TCP          |
| Runtime (Tauri) | A command or event in the workbench                           | The webview calls the native host in-process  |

"Build" and "runtime" are different questions. A crate can be a build dependency and still
never run as a separate process (`Common`, `Vine`, `Cache`); a process can talk to another
with no package dependency at all (`Mountain` and `Cocoon` are separate runtimes joined by
gRPC).

## The Build Graph 🏗️

### Rust (Cargo)

The workspace members are declared in `Land/Cargo.toml`: `Common`, `Echo`, `Maintain`,
`Mountain`, `Air`, `Cache`, `Grove`, `Mist`, `Rest`, `SideCar` and `Vine`. The internal
edges in their `[dependencies]` sections are:

| Element  | Depends on (build)                   | Source                        |
| -------- | ------------------------------------ | ----------------------------- |
| Air      | Common, Mist, Vine                   | `Element/Air/Cargo.toml`      |
| Cache    | -                                    | `Element/Cache/Cargo.toml`    |
| Common   | -                                    | `Element/Common/Cargo.toml`   |
| Echo     | Common                               | `Element/Echo/Cargo.toml`     |
| Grove    | Common; Mist (optional)              | `Element/Grove/Cargo.toml`    |
| Maintain | -                                    | `Element/Maintain/Cargo.toml` |
| Mist     | Common                               | `Element/Mist/Cargo.toml`     |
| Mountain | Common, Echo, Air, Cache, Mist, Vine | `Element/Mountain/Cargo.toml` |
| Rest     | Common                               | `Element/Rest/Cargo.toml`     |
| SideCar  | Common, Mist                         | `Element/SideCar/Cargo.toml`  |
| Vine     | -                                    | `Element/Vine/Cargo.toml`     |

Grove's Mist edge is feature-gated (`optional = true`); it is a dependency of the feature,
not of every build. Mountain's Vine edge enables the `multiplexer` feature.

### TypeScript (pnpm)

The pnpm workspace covers `Element/**` (`Land/pnpm-workspace.yaml`). The internal edges in
the element `package.json` files are:

| Package | Depends on (build)                                             | Source                        |
| ------- | -------------------------------------------------------------- | ----------------------------- |
| Cocoon  | `@codeeditorland/output`                                       | `Element/Cocoon/package.json` |
| Echo    | `@codeeditorland/common`                                       | `Element/Echo/package.json`   |
| Output  | `@codeeditorland/rest` (optional)                              | `Element/Output/package.json` |
| Rest    | its four platform packages (optional)                          | `Element/Rest/package.json`   |
| Sky     | `@codeeditorland/cocoon`, `common`, `output`, `wind`, `worker` | `Element/Sky/package.json`    |
| Wind    | `@codeeditorland/output`                                       | `Element/Wind/package.json`   |
| Worker  | -                                                              | `Element/Worker/package.json` |

Output's Rest edge and Rest's platform packages are optional dependencies: the compiler is
an optional replacement, and a build that does not install it still builds.

## The Runtime Graph ⚙️

| From              | To       | Protocol                        | Evidence                                                    |
| ----------------- | -------- | ------------------------------- | ----------------------------------------------------------- |
| Mountain          | Cocoon   | Vine gRPC, port 50052           | `Vine.proto`, `service CocoonService`                       |
| Cocoon            | Mountain | Vine gRPC, port 50051           | `Vine.proto`, `service MountainService`                     |
| Mountain          | Air      | Air gRPC, `[::1]:50053`         | `Element/Air/Proto/Air.proto`; `DEFAULT_AIR_SERVER_ADDRESS` |
| Wind / Sky        | Mountain | Tauri commands and events       | `@tauri-apps/api` `invoke()`; Architecture, IPC matrix      |
| Cocoon extensions | Mountain | Vine gRPC via Cocoon            | `Vine.proto`; Architecture, IPC matrix                      |
| Land components   | Mist     | Private DNS for `*.editor.land` | `Element/Mist/Source/Library.rs`                            |

Mist resolves every `*.editor.land` query to `127.0.0.1` and is authoritative for the
private zone; it is the name-resolution layer, not a message bus. Air is a persistent
daemon that Mountain spawns and manages. Maintain is build orchestration and has no runtime
edge. SideCar manages the Node.js runtime binaries bundled into the app. Worker is the
service worker implementation for asset caching and offline support. Grove is the
work-in-progress WASM extension host; it depends on Common and, optionally, Mist.

## The Sixteen, and Where Each Is Documented 📚

| Element  | Build system | Role                                                   | Page                      | Deep dive                            |
| -------- | ------------ | ------------------------------------------------------ | ------------------------- | ------------------------------------ |
| Air      | Rust         | Persistent background daemon                           | [Air](/Doc/air)           | [Deep Dive](/Doc/deep-dive-air)      |
| Cache    | Rust         | Memory-mapped asset cache and canonical-path cache     | [Cache](/Doc/cache)       | -                                    |
| Cocoon   | pnpm         | Node.js extension host sidecar                         | [Cocoon](/Doc/cocoon)     | [Deep Dive](/Doc/deep-dive-cocoon)   |
| Common   | Rust + pnpm  | Abstract core traits, `ActionEffect`, DTOs             | [Common](/Doc/common)     | [Deep Dive](/Doc/deep-dive-common)   |
| Echo     | Rust + pnpm  | Bounded work-stealing task scheduler                   | [Echo](/Doc/echo)         | [Deep Dive](/Doc/deep-dive-echo)     |
| Grove    | Rust         | WASM extension host (work in progress)                 | [Grove](/Doc/grove)       | [Deep Dive](/Doc/deep-dive-grove)    |
| Maintain | Rust         | Build orchestration                                    | [Maintain](/Doc/maintain) | [Deep Dive](/Doc/deep-dive-maintain) |
| Mist     | Rust         | Private DNS for `*.editor.land`                        | [Mist](/Doc/mist)         | [Deep Dive](/Doc/deep-dive-mist)     |
| Mountain | Rust         | Tauri application, gRPC server, OS capabilities        | [Mountain](/Doc/mountain) | [Deep Dive](/Doc/deep-dive-mountain) |
| Output   | pnpm         | Build artifact management for `@codeeditorland/output` | [Output](/Doc/output)     | -                                    |
| Rest     | Rust + pnpm  | OXC-based TypeScript compiler                          | [Rest](/Doc/rest)         | [Deep Dive](/Doc/deep-dive-rest)     |
| SideCar  | Rust         | Node.js runtime binary management                      | [SideCar](/Doc/sidecar)   | [Deep Dive](/Doc/deep-dive-sidecar)  |
| Sky      | pnpm         | Astro UI component layer                               | [Sky](/Doc/sky)           | [Deep Dive](/Doc/deep-dive-sky)      |
| Vine     | Rust         | gRPC protocol definitions                              | [Vine](/Doc/vine)         | [Deep Dive](/Doc/deep-dive-vine)     |
| Wind     | pnpm         | Effect-TS UI service layer                             | [Wind](/Doc/wind)         | [Deep Dive](/Doc/deep-dive-wind)     |
| Worker   | pnpm         | Service worker for asset caching                       | [Worker](/Doc/worker)     | [Deep Dive](/Doc/deep-dive-worker)   |

The element repositories are named in `Element/.gitmodules`: each is an independent Git
repository on its own `Current` branch.

## Source 📐

Read for this page:

- `Land/Cargo.toml` - the Rust workspace members
- `Land/pnpm-workspace.yaml` - the pnpm workspace globs
- `Land/Element/*/Cargo.toml` - the Rust build edges above
- `Land/Element/*/package.json` - the pnpm build edges above
- `Land/Element/.gitmodules` - the sixteen element repositories
- `Land/Element/Vine/Proto/Vine.proto` - the Mountain and Cocoon gRPC services
- `Land/Element/Air/Proto/Air.proto` - the Air service
- `Land/Element/Mist/Source/Library.rs` - the private DNS zone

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
