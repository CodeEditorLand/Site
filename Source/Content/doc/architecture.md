---
title: "Architecture"
section: "Deep Dive"
order: 3
description:
    "The complete system architecture of the Land code editor - process model,
    inter-component communication patterns, component responsibilities, and the
    layered design that enables multi-process operation on macOS, Windows and
    Linux."
---

<a id="land-system-architecture"></a>

## Process Model 🏗️

**Land** is one application made of processes, and the boundary between them is
the architecture: the interface a reader types into is rendered by one process,
the extensions they install run in a second, and the machine - the files, the
terminals, the windows - is owned by a third. The interface is not the
implementation; it is one of the three.

**Land** operates as a multi-process application with three concurrent
processes:

| Process        | Element        | Language                 | Purpose                                                                    |
| -------------- | -------------- | ------------------------ | -------------------------------------------------------------------------- |
| Native Backend | `Mountain`     | `Rust` (`Tauri`)         | Application lifecycle, OS operations, `gRPC` server, sidecar orchestration |
| Extension Host | `Cocoon`       | `TypeScript` (`Node.js`) | VS Code extension execution, `vscode` API shim                             |
| UI Renderer    | `Wind` + `Sky` | `TypeScript` (WebView)   | Editor UI rendering, workbench services, `Astro` page composition          |

A fourth optional process, the background daemon (`Air`), runs as a persistent
sidecar for updates and indexing.

> [!NOTE]
> The `TierIPC` environment variable controls whether `Wind`/`Output` route IPC
> through `Mountain` (default), fall back to `Cocoon` on miss (`NodeDeferred`),
> or bypass `Mountain` entirely (`Node`). Per-subsystem overrides (`TierTerminal`,
> `TierSCM`, `TierAuth`, etc.) allow independent routing per channel. See
> [EnvironmentVariables.md](/Doc/build-matrix).

<img src="/Mermaid/34a85ab8cb121c5d.svg" alt="Mermaid diagram" />

---

## Follow One Operation 🔎

Opening a file is the shortest path through the system. It starts in the
renderer's typed service, crosses the one boundary between the renderer and the
native host, and lands on the capability contract the host implements. Read
once, it places every component the rest of this page describes.

| Step | Where it happens                                                                    | What it carries                                                                                                                                                                |
| ---- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 01   | `Element/Wind/Source/FileSystem/Implementation/FileSystemProviderImplementation.ts` | The file service the workbench calls; a read picks its wire string from `MountainCommands.READ`                                                                                |
| 02   | `Element/Wind/Source/Preload.ts`                                                    | `invoke(channel, ...args)` over `@tauri-apps/api/core` - the request leaves the renderer                                                                                       |
| 03   | `Element/Mountain/Source/IPC/WindAirCommands/RegisterWindAirCommands.rs`            | The native host's command table, registered with `tauri::generate_handler!`                                                                                                    |
| 04   | `Element/Common/Source/FileSystem/FileSystemReader.rs`                              | The capability contract the handler requires and calls - `ReadFile`, `StatFile`, `ReadDirectory` (`Element/Mountain/Source/Track/Effect/CreateEffectForRequest/FileSystem.rs`) |

A change that originates in the host travels the other way: `Mountain` emits a
`Tauri` event on a `sky://` channel, and `Sky`'s bridge
(`Element/Sky/Source/Function/Sky/Bridge.ts`, module `Function/SkyBridge`)
subscribes to every one of them and routes it to a workbench command - so
`sky://editor/openDocument` opens a document in the interface that asked for it.

An extension reaches the same capabilities through the extension host instead of
the renderer. `Cocoon` binds its Vine server on port `50052`
(`Element/Cocoon/Source/Service/Effect/RPCServer.ts`), `Mountain` serves the
protocol on `50051` (`Element/Vine/Source/Server/Constants.rs`), and the contract
both sides compile against is `Element/Vine/Proto/Vine.proto`. Which path a call
takes is a runtime decision rather than a build one - `TierIPC Routing` below is
that switch - so the same workbench can run with every handler in `Mountain`,
every handler in `Cocoon`, or `Mountain` first with a `Cocoon` fallback.

### Request Flow for UI Operations

All requests from the user interface follow a consistent flow through the
system:

<img src="/Mermaid/8cee2b513c583966.svg" alt="Mermaid diagram" />

---

## Component Map 🗺️

**Land** comprises **17 Elements**, each vendored under `Land/Element/` as a
submodule and also published under the `CodeEditorLand` organisation: `Air`,
`Cache`, `Cocoon`, `Common`, `Echo`, `Exchange`, `Grove`, `Maintain`, `Mist`,
`Mountain`, `Rest`, `SideCar`, `Sky`, `Vine`, `Water`, `Wind` and `Worker`.
`Output` is no longer an Element: `Rest` owns the compiled `VS Code` tree that
`Cocoon`, `Sky` and `Wind` consume.

The Cargo workspace is larger than the Elements. `Land/Cargo.toml` declares
**63** members: **25** under `Substrate/` and **38** under `Element/`. The
extra Element member paths are subcrates such as the `Water` crates,
`Maintain/Grammar`, `Maintain/Intake` and `Mountain/Lower`. The 17 Element
directories are the product identities; the workspace is the `Rust` build
graph.

### Rust Components (Native)

| Component    | Crate Type           | Role                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------ | -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Common**   | Library              | Shared contract layer: async trait contracts, DTOs, error types and the `EffectSmol` async-result helpers. Service interfaces (`FileSystem::Reader`, `Configuration::Provider`, etc.) are declared here; concrete hosts implement them. Additive December 2026 DTO and diagnostic-query extensions are recorded on [Common](/Doc/common).                                                                                                                                                                  |
| **Cache**    | Library              | Process-wide caching primitives: `AssetMemoryMap` maps workbench asset files into memory (`memmap2`); `PathCanon` memoises canonical path resolution. Consumed by `Mountain`.                                                                                                                                                                                                                                                                                                                              |
| **Echo**     | Library              | Priority-aware work-stealing task scheduler (`High`/`Normal`/`Low`) with lock-free `crossbeam-deque` injectors and per-worker FIFO deques. Workers are cooperative Tokio tasks, not dedicated OS threads. The injector and worker deques are **unbounded**; named-queue semaphores gate concurrency, not queue length. Default scheduler for `Mountain`'s `ApplicationRunTime` and IPC fallback; the opt-in `ReactorLanes` slice can admit awaiting work to bounded lanes on Tokio. See [Echo](/Doc/echo). |
| **Mountain** | Binary (`Tauri`)     | Primary native application. Implements `Common` contracts, hosts the `Vine` `gRPC` server, manages `AppState`, dispatches `Tauri` commands, orchestrates sidecar lifecycle and owns OS-level capabilities (file system, terminal PTY, clipboard, dialogs). Also carries the opt-in `Reactor*`-gated state and proactor slices described below.                                                                                                                                                             |
| **Mist**     | Library              | Library-only loopback DNS for the explicit `editor.land` zone. `DNS` and `WebSocket` features are off by default; `MistDNS=Enabled` gates the runtime server. Serves SOA/NS/A records (TTL 300); in-zone names without a record get `NXDOMAIN`, out-of-zone names get `REFUSED`, AXFR is denied, and there is no DNSSEC or forwarding. Used optionally by `Mountain` and `Air`.                                                                                                                            |
| **Air**      | Binary               | Background daemon spawned by `Mountain`'s `AirStart` when `AirIntegration` is enabled. Handles update downloads and verification, file indexing and search, cryptographic signing and authentication, background asset downloading, health monitoring and metrics collection. Communicates via `gRPC` on port `50053`.                                                                                                                                                                                     |
| **Rest**     | Binary + Library     | `OXC` `TypeScript` compiler and output-transform Element. Owns the compiled `VS Code` tree (`Target/Microsoft/VSCode`) consumed by `Cocoon`, `Sky` and `Wind`; compiles the workbench, extensions and server, and rewrites upstream URL and protocol seams. A separate Rest Cargo feature, `RestReactorBuild`, selects its single-parse AST rebase lane. See [Rest](/Doc/rest) and [ReactorBuild](/Doc/reactor-build).                                                                                     |
| **Exchange** | Binary + Library     | Element-agnostic construction and export plane. Scans each Element's Composite assembly as source, projects `Export` records, resolves `Requires`/`Provides` and publishes the `Store::Interface::Export` family; never imports another Element's crate. See [Exchange](/Doc/exchange).                                                                                                                                                                                                                    |
| **Grove**    | Library + Binary     | Native `Rust`/`WASM` extension host. Provides a `Wasmtime` sandbox for `WASM`-compiled `VS Code` extensions and shares the `VS Code` API surface with `Cocoon`. Supports `gRPC`, IPC and `WASM` host-function transport strategies.                                                                                                                                                                                                                                                                        |
| **SideCar**  | Library + 3 Binaries | Vendored runtime binary management with three binaries (`Download`, `SideCar`, `SideCarServe`). Packages exact `Node.js` binaries per target triple, with download, caching, version resolution and `Git LFS` management. Consumed at `Mountain` build time.                                                                                                                                                                                                                                               |
| **Water**    | Library + Binary     | `VS Code` parity ledger and probe: maps declared API surfaces to generated tiles, observes a live run and reconciles gaps into deterministic ledgers. Emits generated trees for `Mountain` and the `Vine`/`Cocoon` `Configuration/Generated` trees. See [Water](/Doc/water).                                                                                                                                                                                                                               |
| **Vine**     | Protocol Library     | `gRPC` protocol definitions for all inter-process communication. `Vine.proto` carries the service contracts between `Mountain` (port 50051) and `Cocoon` (port 50052), and between `Mountain` and `Air` (port 50053). Loopback by default with a per-session token and optional TLS. Compiled stubs are consumed by every Element that speaks `gRPC`.                                                                                                                                                      |
| **Maintain** | Binary + Library     | `Rust` CLI for build, update, format, codegen, documentation/manual, icon, repository maintenance and elimination. Builds select one shell variant through `Maintain Build --Variant <name>` or one profile through `Maintain Build --Profile <name>`; the CLI exposes 66 PascalCase verbs and 12 `Codegen` operations including `Profiles`. A workspace member, but it runs at build time and never inside the editor. See [Maintain](/Doc/maintain).                                                     |

### TypeScript Components (Web / Node.js)

| Component  | Framework                                              | Role                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ---------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Cocoon** | `Node.js` + `Rest` (`Compile` OXC / `Bundle` Rolldown) | `Node.js` extension host sidecar. The default single-process path hosts the vanilla `VS Code` `extensionHostProcess.js` from `Rest` in-process; the `Child`, `Worker` and `Stdio` hosting variants remain. `MainContext` methods are relayed to `Mountain`'s `Vine.CocoonService/ProcessMountainRequest`; `Element/Cocoon/Source/Protocol/Reverse.ts` dispatches reverse calls. Extension dependencies are activated in topological order with a cycle guard. |
| **Wind**   | `TypeScript` + `Rest Compile`                          | Renderer-side `Electron` → `Tauri` compatibility layer: installs `window.vscode` (`Element/Wind/Source/Preload.ts`), implements `IMainProcessService`/`IChannel` over `MountainIPCInvoke`, routes channel prefixes by tier (`Mountain`, `Node`/`NodeDeferred` via `cocoon:request`, `WebSocket`) and owns the route manifest consumed by `Sky` via `@codeeditorland/wind`. The optional shim layer (`TierShim`) defaults to `None`.                           |
| **Sky**    | `Astro` + `Vite`                                       | UI component layer. Renders the editor interface (editor, sidebar, activity bar, status bar, panels) using `Astro` pages. Loads the `VS Code` workbench from `@codeeditorland/rest` and bridges `Tauri` events through `SkyBridge` (per-domain installers in `Element/Sky/Source/Function/Sky/Bridge/`). Ten shells share one CSP; the bridge's generated `SkyChannels.ts` carries 182 `sky://` channels.                                                     |
| **Worker** | `Rest Compile`                                         | Service worker implementation. Provides asset caching (network-first for navigation, cache-first for static assets), offline support and dynamic CSS loading. Intercepts JS imports of CSS files and responds with JS modules that trigger `<link>` tag injection.                                                                                                                                                                                            |

The 13 `Rust` rows and 4 `TypeScript` rows are the **17 Elements**. `Rest` is a
`Rust` Element that also produces the JavaScript packages the web and Node
Elements consume; there is no separate `Output` Element. The workspace's 63
members are 25 `Substrate` crates and 38 `Element` member paths, not 17 crates.

### Shared Substrate Layer

`Substrate/` is the domain-neutral foundation the Elements build on. Its **25**
workspace member paths are:

```
Composite, Compositional, Connective, Console, Constructive, Eliminate,
Evidential, Fact, Factory, Factory/Lexeme, Hosted, Identity, Kernel, Lexical,
Operational, Projective, Pulse, Rail, Reactive, Reactor, Spatial, Store,
Style, Syntactic, Tabular
```

They hold shared assembly, validation, generation and transformation
mechanisms, plus runtime primitives; none is a product process. `Substrate/Eliminate`
is the single-use-binding inliner `Maintain` drives, and `Substrate/Reactor`
is the execution crate described next. See [Substrate](/Doc/substrate).

### Opt-In Reactor and Proactor Execution Layer

The **Reactor** and **Proactor** cores are Land's opt-in `Rust` execution layer.
They live in `Substrate/Reactor` and the `Reactor*`-gated `Mountain`
integration. They are off by default and are not a replacement for the process
model or for the default scheduler.

- **Reactor — state ownership.** A reactor owns one aggregate: a typed command
  enum and its state run on Tokio. Commands drain in FIFO batches of at most
  64, each batch's outbox events are emitted in order, and readers observe
  immutable snapshots through handles such as `ReactorHandle` and `Latest<T>`.
- **Proactor — completion-driven operations.** A proactor owns in-flight work
  rather than domain state. It receives typed completions and settles each
  operation once; the operation runtime around it owns retries, cancellation,
  deadlines, correlation, outcomes and metrics (`Operations`, `Completion`,
  `Outcome`, `RetryPolicy`, `OperationHandle`, `OperationError`).

The shared crate supplies bounded `Ring<T>` and `ByteRing`, bounded `Port<T>`,
the byte-budgeted/credit `BytePort<T>`, coalescing `Latest<T>`, generational
`RequestSlab<T>`, a safe `Scratch` arena, and `Supervisor<T>` over a Tokio
`JoinSet`. Reactor state is in-process and non-durable; capacities are fixed at
construction.

**Feature gates.** `Mountain` declares **44** `Reactor*` Cargo features: the
`ReactorBackend` umbrella plus **43 leaves** (42 runtime slices and the
build-script-only `ReactorBuild`). Every leaf is off by default; the default
feature set and all 48 base generated profiles exclude Reactor, while all 48
generated `-reactor` profiles include `ReactorBackend`. When a leaf is off the
legacy implementation remains in place. `RestReactorBuild` is a separate Rest
Cargo feature for its single-parse AST rebase path, not a `Mountain` runtime
gate. `LAND_REACTOR_BUILD` is a default-on build cache/timing switch (falsy
values opt out); it is not a Cargo feature and does not compile or activate any
Reactor slice.

**Enable it** with the `Reactor` feature overlay
(`Maintain Build --Flavor RustOnly+Reactor`, or another base identity plus
`Reactor`), a generated `-reactor` profile such as
`Maintain Build --Profile debug-electron-reactor`, or a direct Cargo opt-in
(`--features ReactorBackend` / `cargo land-<route>-reactor`). See
[Reactor](/Doc/reactor) and [ReactorBuild](/Doc/reactor-build).

**It complements Tokio and Echo.** Tokio remains the I/O runtime: it owns
async I/O, timers and the Reactor/Proactor tasks themselves. Echo remains
`Mountain`'s default task scheduler. With the opt-in `ReactorLanes` slice off,
`ApplicationRunTime` submits effects to Echo at `Normal` priority (or applies
them inline on an Echo worker). With `ReactorLanes` on, awaiting effect and
IPC work is admitted to three bounded lanes — `Interactive` 64, `Normal` 128
and `Background` 32 permits by default — and then spawned directly on Tokio;
lane priority orders admission only. Reactor adds state ownership, completion
tracking and bounded primitives; it does not replace Tokio or remove Echo.

---

## IPC Architecture 🔌

### Inter-Process Communication Matrix

| Source              | Sink         | Protocol              | Transport        | Port    |
| ------------------- | ------------ | --------------------- | ---------------- | ------- |
| `Mountain`          | `Cocoon`     | `gRPC` (`Vine.proto`) | TCP (localhost)  | `50052` |
| `Cocoon`            | `Mountain`   | `gRPC` (`Vine.proto`) | TCP (localhost)  | `50051` |
| `Mountain`          | `Air`        | `gRPC`                | TCP (localhost)  | `50053` |
| `Wind`/`Sky`        | `Mountain`   | `Tauri` Commands      | IPC (in-process) | N/A     |
| `Mountain`          | `Wind`/`Sky` | `Tauri` Events        | IPC (in-process) | N/A     |
| `Cocoon` extensions | `Mountain`   | `gRPC` (via `Cocoon`) | TCP (localhost)  | `50051` |

### Protocol Layers

**Land**'s IPC uses three distinct protocol layers:

1. **`Tauri` Commands (request-response):** `Wind` invokes `Mountain` handlers
   through `@tauri-apps/api` `invoke()`. Each command maps to a registered
   `Rust` handler in `Mountain`.
    - Used for: file read/write, configuration get/set, dialog open, terminal
      operations

2. **`Tauri` Events (push from Mountain):** `Mountain` emits events that `Wind`
   listens to.
    - Used for: configuration change notifications, extension activation
      signals, terminal output streaming

3. **`gRPC` (bidirectional streaming):** `Mountain` and `Cocoon` communicate via
   protocol buffers over `gRPC`. The service contracts are defined in
   `Vine.proto`.
    - Used for: extension host initialization, command execution, language
      feature requests (hover, completion, definition), webview panel
      communication

### TierIPC Routing

`Wind` and `Output` both support three routing modes, selected by the `TierIPC`
environment variable:

| Value          | Behaviour                                                                                      |
| -------------- | ---------------------------------------------------------------------------------------------- |
| `Mountain`     | All IPC calls route to `Mountain` Tauri backend (default)                                      |
| `NodeDeferred` | `Mountain` first; falls back to `Cocoon` `cocoon:request` bridge on miss or `undefined` return |
| `Node`         | All calls route to `Cocoon` Node.js process via `cocoon:request` bridge                        |

Per-subsystem tier variables (`TierTerminal`, `TierSCM`, `TierDebug`,
`TierLanguageFeatures`, `TierAuth`, `TierTasks`, etc.) override `TierIPC` for
individual channel prefixes. For example, `TierTasks=Node` and `TierAuth=Node`
are the defaults even when the global `TierIPC=Mountain`, because those handlers
live in Cocoon's extension host.

This is a runtime switch - no rebuild required. Set in `.env.Land` as
`TierIPC=NodeDeferred` to enable gradual migration of handlers to `Cocoon`.

---

## Service Layer Design 🧩

### Common Trait Architecture (Rust side)

The `Common` crate defines application capabilities as abstract async traits, one
domain per module under `Common/Source/`. Each trait represents a capability the
native host serves:

```
Common/Source
    +-- FileSystem            FileSystemReader (ReadFile, StatFile, ReadDirectory)
    |                         FileSystemWriter (WriteFile, CreateFile, CreateDirectory,
    |                         Rename, Copy, Delete)
    |                         FileWatcherProvider (RegisterWatcher, UnregisterWatcher)
    +-- Configuration         ConfigurationProvider (GetConfigurationValue,
    |                         UpdateConfigurationValue), ConfigurationInspector
    +-- Terminal              TerminalProvider (CreateTerminal, SendTextToTerminal,
    |                         ResizeTerminal, ShowTerminal, HideTerminal, DisposeTerminal)
    +-- Command               RegisterCommand, UnregisterCommand, ExecuteCommand, GetAllCommands
    +-- Document              OpenDocument, SaveDocument, SaveAllDocuments, ApplyDocumentChanges
    +-- LanguageFeature       hover, completion, definition, symbols, references, rename
    +-- ExtensionManagement   scan, install, uninstall, list
    +-- Search, Secret, Storage, SourceControlManagement
    +-- StatusBar, TreeView, UserInterface, Webview, CustomEditor
    +-- Debug, Diagnostic, Output, Telemetry
```

`Mountain` implements them with concrete `Rust` implementations. `Cocoon` and
`Wind` never implement these traits directly -- they call `Mountain`'s
implementations through IPC.

Some operations reach the machine without a `Common` trait at all: clipboard,
dialog, window and process operations are dispatched by `Mountain`'s native-host
handlers (`Mountain/Source/IPC/WindServiceHandlers/NativeHost/`,
`.../NativeDialog/`), because they are `Tauri` capabilities rather than service
contracts.

### Wind: TypeScript Renderer Compatibility and IPC Layer

`Wind` (`@codeeditorland/wind`) is the renderer-side `Electron` → `Tauri`
compatibility and IPC layer. It is plain `TypeScript` compiled by `Rest`, and
its package dependencies are `@codeeditorland/rest`, `@tauri-apps/api` and
`typescript`; it declares **no `effect` or `@effect/*` dependency**.

| Area                     | What Wind owns                                                                                                                                                                                                                                                                                                    |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Preload**              | `Source/Preload.ts` installs the renderer compatibility globals (`window.vscode`, `context`, `ipcRenderer`, `ipcMessagePort`, `process`, `webFrame`, `webUtils`) only when the host is `Tauri`; on another host it records the host instead.                                                                      |
| **Main-process service** | Implements `IMainProcessService`/`IChannel` over `MountainIPCInvoke`, selecting a renderer transport per route (`TauriMainProcessService` for `TauriIPC`/`TauriChannel`, `TauriChannelClient` for vanilla workbench routes, and the browser/Node transports for `ServerWS`, `WebSocketDirect` and `VineGRPCWeb`). |
| **Channel routing**      | Routes channel prefixes by tier: `Mountain` (native `Tauri` invoke), `Node`/`NodeDeferred` via the `cocoon:request` bridge, or `WebSocket`; generated `Channel`, `ChannelRouteMap` and `ChannelStubMap` mirrors keep the routing table aligned.                                                                   |
| **Route manifest**       | Owns `Source/Configuration/{Route,RouteCatalog}.ts`; `Sky` consumes the resolved route records through `@codeeditorland/wind`.                                                                                                                                                                                    |
| **Shim**                 | Optional `TierShim` layer (`Source/Shim/`: `SwallowMap`, `RedirectBus`, `IPCInterceptor`, `EventInterceptor`, `AsyncProxy`, `QuickInputRedirect`, `ServiceRedirects`); defaults to `None`.                                                                                                                        |

> [!NOTE]
> Earlier revisions of this page described Wind as an `Effect-TS` service-layer
> stack (`TauriLiveLayer`, `ElectronLiveLayer`, `TestLayer`). That architecture
> is historical. The current package has no `Effect-TS` dependency and the
> layer-stack description no longer applies.

### Cocoon Bootstrap and Extension Architecture

`Cocoon`'s bootstrap is lean async - plain `async`/`await` functions with no
`Effect-TS` dependency or runtime overhead. The stages run sequentially in a fixed order, and
the order is the architectural constraint: `Cocoon` binds its own gRPC server on
port 50052 **before** it attempts to connect to `Mountain`, because `Mountain`
allows 30 seconds for the handshake and that budget must not be spent waiting for
a port that is still unbound. Extension dependencies are then activated in
topological order with an `InProgress` set cycle guard, so a circular dependency
cannot deadlock the host.

The stage-by-stage sequence, its payloads and its failure modes are
[Application Startup and Handshake](/Doc/workflow-startup)'s subject.

The `vscode` API shim in `Cocoon/Source/Services/Handler/VscodeAPI/` uses a
two-track dispatch model:

- **Track A - Stock Node:** Loads unmodified VS Code `extHost*.ts` sources. The
  `ExtHostContext`/`MainContext` RPC glue is provided by `Cocoon`'s shim
  alongside stock extension host code. Maximizes compatibility.
- **Track B - Rust Native:** For I/O-heavy APIs, `Cocoon`'s `vscode` shim sends
  `gRPC` requests to `Mountain` which performs the operation natively
  (filesystem, process, terminal, search, git). Faster than bouncing through
  `Node.js`.

The per-call tier router in `Cocoon/Source/Services/Handler/VscodeAPI/` selects
the track at runtime.

---

## Tier-Gated Implementation ⚙️

**Land** uses a configuration-driven selection mechanism for capabilities that
have multiple implementation strategies. Each capability is assigned a tier
value in `.env.Land`:

| Capability            | Tier Values                                                            | Purpose                                                          |
| --------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `FileSystem`          | `Layer2` (gRPC), `Layer3` (native in-language), `Layer4` (pure Rust)   | File system access strategy                                      |
| `RemoteProcedureCall` | `gRPC`, `SharedMemory`                                                 | IPC transport mechanism                                          |
| `FileWatcher`         | `Layer4`, `Layer5` (OS-level integration)                              | File system change notification                                  |
| `Glob`                | JavaScript, Native (`globset` Rust)                                    | Glob pattern compilation                                         |
| `Telemetry`           | `OTLP` only, dev-opt-in (`Emit`/`Capture`); compiled out of production | Single OTLP telemetry pipe; the former PostHog bridge is retired |
| `HTTPProxy`           | `Hyper`, `Standard`                                                    | HTTP client implementation                                       |

The tier selection propagates through every Element's build system
simultaneously. See
[Tier-Gated Implementation Selection](/Doc/workflow-tier-gated-implementation-selection)
for the full propagation workflow.

---

## Data Flow Patterns 📊

### Read Request (File Open)

<img src="/Mermaid/fcd9b18a6e360b3d.svg" alt="Mermaid diagram" />

### Extension Feature Request (Hover)

<img src="/Mermaid/6b5ac0ec8a41c400.svg" alt="Mermaid diagram" />

### Configuration Change

<img src="/Mermaid/3ac3d18466d160b6.svg" alt="Mermaid diagram" />

---

## Sources and Limits 🧭

What this page is read from, and what it does not claim:

- The component map's 13 `Rust` rows and 4 `TypeScript` rows are the 17
  top-level Elements under `Land/Element/` (the current Element checkout lists
  17 submodules; `Output` was removed and `Rest` owns the compiled tree). The
  Cargo workspace at `Land/Cargo.toml` is larger: 63 members = 25 `Substrate`
  paths + 38 `Element` member paths.
- The diagrams are figures of a process, not captures: they show the order a
  request takes. The paths in `Follow One Operation` and the tables beside each
  figure are what a reader can check for themselves.
- Not every operation takes the same path. The trace above is a file read through
  the renderer; a language-feature request goes to the extension host, and a
  configuration change is pushed back as a `Tauri` event rather than answered.
- A system WebView is not one engine. On Windows the renderer can be a
  Chromium-based `WebView2`, so a statement about the renderer's engine is a
  statement about a platform, not about `Land`.
- `Cache` is optional: both caches are optional primitives, and a build without
  them is slower, not incorrect.
- `TierIPC` and its per-subsystem variables are read at runtime, so a build's
  routing is a fact about the environment it started with, not about the binary.
  `Land/.env.Land` is the authority for the values a profile sets.
- Reactor gates are compile-time and off by default: `Mountain` declares 44
  `Reactor*` features (the `ReactorBackend` umbrella and 43 leaves), none in
  its default feature set and none in the 48 base generated profiles.
  `LAND_REACTOR_BUILD` is a separate default-on cache/timing switch, not a
  Cargo gate. Reactor state is in-process and non-durable. Conformance covers
  core state and helpers; it is not proof of full `VS Code` API parity.

---

## Related Documentation 📋

- [BuildPipeline](/Doc/build-pipeline) - Full build pipeline from env files to binary artifacts
- [EditorCore](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/EditorCore.md) - Editor workbench adaptation and `Wind` service layer
- [Polyfills](/Doc/polyfills) - Compatibility shims and initialization layers
- [RustInfrastructure](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/RustInfrastructure.md) - `Rust` backend component internals
- [InterComponentProtocol](/Doc/api-reference) - `gRPC` protocol specification
- [Building](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/Building.md) - Build instructions and prerequisites
- [BuildMatrix](/Doc/build-matrix) - Build variant profile reference
- [EnvironmentVariables](/Doc/build-matrix) - Complete env var reference
- [Workflow/](/Doc/workflow-overview) - Detailed component interaction workflows
- [VSCode-API-Coverage-Matrix](/Doc/vscode-api-coverage) - `vscode.*` API implementation status per namespace
- [Reactor](/Doc/reactor) - Opt-in Reactor/Proactor execution layer, gates and verification
- [Substrate](/Doc/substrate) - Shared domain-neutral `Rust` crates
- [ReactorBuild](/Doc/reactor-build) - Reactor build profiles, caches and the Rest single-parse lane
- [Exchange](/Doc/exchange) - Element-agnostic construction and export plane
- [Water](/Doc/water) - `VS Code` parity ledger, generation and probing

<a id="see-also"></a>

- [🟠 Low-Level Shim](/Doc/low-level-shim) - Engine-level prototype hooks
- [🔵 Coverage / Telemetry](/Doc/coverage) - Application-level service routing

---

**Project Maintainers:** Source Open
([Source/Open@editor.land](mailto:Source/Open@editor.land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Land) |
[Report an Issue](https://github.com/CodeEditorLand/Land/issues)
