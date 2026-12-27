---
title: "Mountain"
section: "Elements"
order: 7
description:
    "The Rust + Tauri native backend for Land: IPC dispatcher, Vine gRPC server,
    Environment providers, and Cocoon process orchestration."
---

<a id="mountain-native-backend"></a>

[`Mountain`](https://github.com/CodeEditorLand/Mountain) is the primary `Tauri` application and native `Rust` backend for the [`Land`](https://github.com/CodeEditorLand/Land) code editor. `Mountain`:

- Implements every abstract trait from [`Common`](https://github.com/CodeEditorLand/Common)
- Hosts the `gRPC` server
- Manages application state
- Dispatches `Tauri` commands
- Orchestrates sidecar processes

---

<img src="/Mermaid/d7d58c57ba37be8c.svg" alt="Mermaid diagram" />

## Overview 📋

[`Mountain`](https://github.com/CodeEditorLand/Mountain) is a `Rust` binary built with `Tauri` v2 and `tonic` `gRPC`:

- It is the single native process that owns all OS-level capabilities:
    - file system
    - terminal PTY
    - clipboard
    - dialogs
- It coordinates the [`Cocoon`](https://github.com/CodeEditorLand/Cocoon) extension host and [`Air`](https://github.com/CodeEditorLand/Air) background daemon

| Attribute    | Value                                                                                                                                                                                                                                                             |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Language     | `Rust` (edition 2024)                                                                                                                                                                                                                                             |
| Framework    | `Tauri` v2                                                                                                                                                                                                                                                        |
| gRPC         | `tonic` + `prost`                                                                                                                                                                                                                                                 |
| Dependencies | [`Common`](https://github.com/CodeEditorLand/Common), [`Echo`](https://github.com/CodeEditorLand/Echo), [`Mist`](https://github.com/CodeEditorLand/Mist), `tauri`, `tauri-plugin-dialog`, `tauri-plugin-fs`, `tonic`, `prost`, `keyring`, `portable-pty`, `tokio` |
| Sidecars     | [`Cocoon`](https://github.com/CodeEditorLand/Cocoon) (`Node.js`), [`Air`](https://github.com/CodeEditorLand/Air) (`Rust` daemon)                                                                                                                                  |

---

## Reactor and Proactor (Opt-In) ⚛️

`Mountain` carries an opt-in `Rust` execution layer beside its default Echo/Tokio path. It is compiled only when a `Reactor*` Cargo feature is enabled; a default build does not compile it and keeps the existing implementation.

| Role         | What it owns                                                                                                                                                                    | Where                                                                                                                        |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Reactor**  | One aggregate per reactor: typed command enum plus state, drained in FIFO batches of at most 64; outbox events emitted in order per batch; immutable snapshots through handles. | `Substrate/Reactor/Source/Actor`; state slices beside their owning `Mountain` state                                          |
| **Proactor** | In-flight work rather than domain state: typed completions settle each operation once; retries, cancellation, deadlines, correlation, outcomes and metrics live in the runtime. | `Substrate/Reactor/Source/Operation`; `ReactorCommands`' `FileProactor`, best-effort lanes, `ReactorRpc`, `ReactorProviders` |

The shared crate also supplies bounded `Ring<T>`/`ByteRing`, bounded `Port<T>`, byte-budgeted `BytePort<T>`, `Latest<T>`, generational `RequestSlab<T>`, `Scratch` and `Supervisor<T>` over a Tokio `JoinSet`. Tokio remains the I/O runtime; Echo remains the default task scheduler. The opt-in `ReactorLanes` slice admits awaiting work to bounded lanes (`Interactive` 64, `Normal` 128, `Background` 32 permits by default) and spawns it directly on Tokio; lane priority orders admission only.

### Gates

- `Mountain` declares **44** `Reactor*` features: `ReactorBackend` (umbrella) plus **43 leaves** — 42 runtime slices and the build-script-only `ReactorBuild`. `ReactorBackend` lists all 43 leaves.
- **All are off by default.** The default feature set (`ExtensionHostCocoon`, `AirIntegration`, `terminals`, `Water_Generated`, `Water_Override`) contains no Reactor gate; none of the 48 base generated profiles contains `ReactorBackend`, while all 48 `-reactor` variations do. When a leaf is off, the legacy path remains in place. When on, that slice is compiled in and there is generally no second runtime switch.
- `ReactorBuild = []` is build-script only and already part of the umbrella. `RestReactorBuild` is a separate Rest feature, not a `Mountain` runtime gate.
- `LAND_REACTOR_BUILD` is a default-on cache/timing switch (set `0`, `false`, `off`, `no` or `disabled` to opt out). It is **not** a Cargo feature and does not compile or activate Reactor.

### Enable It

```sh
# Reactor feature overlay on a base identity
Maintain Build --Variant Mountain --Flavor RustOnly+Reactor --Profile debug-mountain
Maintain Build --Variant Bundled/Workbench --Flavor Full+Reactor+Bundled --Profile debug-bundled

# Generated Reactor variation of a route profile (48 of the 96 generated builds)
Maintain Build --Profile debug-electron-reactor

# Direct feature opt-in, or a Cargo alias for Mountain only
Maintain Build --Profile debug-bundled --Env CargoFeatures=ReactorBackend
cargo land-debug-electron-reactor
cargo check -p Mountain --offline --lib --features ReactorBackend
```

The generated `cargo land-<route>-reactor` and `cargo land-check-<route>-reactor` aliases build or check `Mountain` only; they do not run the full Maintain pipeline or package Tauri. For a focused slice, enable its leaf rather than the umbrella. See [Reactor](/Doc/reactor) and [ReactorBuild](/Doc/reactor-build).

### Verification

Recorded at the wave-10 closeout (2026-12-26/27):

| Check                                                                         | Result                                                                                       |
| ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `cargo test -p Reactor --offline --test Round`                                | **120 passed, 0 failed** (the lib target has 0 tests)                                        |
| `cargo check -p Mountain --offline --lib --features ReactorBackend`           | passed                                                                                       |
| `cargo test -p Mountain --offline --test FeatureGates`                        | feature-gate honesty check                                                                   |
| `cargo test -p Mountain --offline --lib --features ReactorBackend Reactor`    | **400 passed, 0 failed**                                                                     |
| Mountain full lib suite with `ReactorBackend`                                 | **1,033 passed, 6 failed** — known pre-existing platform expectations                        |
| Default-feature `cargo check -p Mountain --offline --lib` and `--lib --tests` | passed                                                                                       |
| Conformance refresh (`LAND_CONFORMANCE_WRITE=1 … ReactorConformance`)         | 7 passed; report 61 suites / 2,645 checks passed / 0 failed; 305 exact certificates of 2,327 |

These are recorded results, not a claim that every feature combination or platform was tested. No Reactor release build or live `ReactorRuntime` Tauri smoke was recorded, and Reactor variants were not packaged at that closeout. The six Mountain full-suite failures were `Debug::ResolvesPendingDapRequestsBySequence`, `TerminalEnvironmentCollection`, `ShowMessageBox` mnemonics and `PathExtraction` ×3. Panic-restart/containment in `Supervisor` and `Operation` relies on unwinding; the dev and release profiles set `panic = "abort"`, so those contracts are exercised by unwinding tests, not guaranteed in abort builds. Reactor is not full `VS Code` parity: conformance grants `Exact` only to behavioural suites.

---

## Application Lifecycle 🔄

### Startup Sequence 🚀

```
fn main()
    |
    v
1. Tauri::Builder::default() created
    |
    v
2. .setup(|app| {
    a. Create AppState (thread-safe state container)
    b. Create MountainEnvironment (implements all Common traits)
    c. Create AppRuntime (Echo-backed by default; opt-in ReactorLanes admits to bounded lanes)
    d. Spawn tokio background task for post-setup init
    e. Return Ok(())
   })
    |
    v
3. Post-setup background task:
    |
    +---> InitializeConfiguration()
    |       - Read settings.json files from disk
    |       - Populate AppState with configuration values
    |
    +---> ExtensionManagement::scan()
    |       - Walk extension directories
    |       - Load and validate extension manifests
    |       - Populate AppState extension registry
    |
    +---> Vine::server::Initialize()
    |       - Start gRPC server on NetworkMountainPort (default: 50051)
    |
    +---> InitializeCocoon()
    |       - Spawn Node.js bootstrap-fork.js
    |       - Wait for $initialHandshake gRPC notification
    |       - Send initExtensionHost with InitData payload
    |
    v
4. System ready for user interaction
```

### Shutdown Sequence 🛑

```
1. Tauri window close requested
2. SIGTERM sent to Cocoon sidecar (graceful, 5s timeout)
3. SIGTERM sent to Air sidecar (if running)
4. AppState persisted (settings, window state)
5. gRPC server gracefully drained (in-flight requests complete)
6. Echo scheduler shutdown (drains queued tasks; waits at most 5 s per worker, then abandons stragglers)
7. Tokio runtime shutdown
8. Process exits
```

---

## Module Architecture 🗺️

```
Element/Mountain/Configuration/Source/
+-- Binary/
|   +-- Main/
|   |   +-- Entry.rs          - fn main(), Tauri builder
|   |   +-- Setup.rs          - .setup() hook
|   |   +-- Shutdown.rs       - Graceful shutdown
|   |   +-- Tray.rs           - System tray icon
|   |   +-- IPC/              - IPC handler registration
|   |   +-- Register/         - Command registration
|   |   +-- Initialize/       - Startup initialization
|   |   +-- Debug/            - Debug build utilities
|   |   +-- Service/          - Service layer initialization

+-- ApplicationState/
|   +-- State.rs              - Central state struct
|   +-- Internal/             - Internal state management
|   +-- DTO/                  - State transfer objects

+-- Environment/
|   +-- MountainEnvironment.rs - Common trait implementations
|   +-- CommandProvider.rs     - Command execution provider
|   +-- ConfigurationProvider/ - Configuration provider
|   +-- FileSystemProvider/    - File system provider
|   +-- TerminalProvider.rs    - Terminal PTY provider
|   +-- ... (24+ providers)

+-- Vine/ (gRPC)
|   +-- Server/               - gRPC server (tonic)

+-- ProcessManagement/
|   +-- CocoonManagement.rs    - Cocoon sidecar lifecycle
|   +-- InitializationData.rs  - Startup payload construction
|   +-- NodeResolver/          - Node.js binary resolution

+-- IPC/ (Tauri)
|   +-- TauriIPCServer.rs      - Tauri IPC server
|   +-- WindServiceHandlers/   - Wind-specific handlers
|   +-- WindAdvancedSync/      - Sync handlers
|   +-- DevLog/                - Developer logging

+-- RPC/ (Internal dispatch)
|   +-- CocoonService/         - Cocoon gRPC service implementation

+-- RunTime/
|   +-- ApplicationRunTime/    - Effect execution engine
|   +-- Execute/               - Effect execution
|   +-- Shutdown/              - Runtime shutdown

+-- Command/                   - Command implementation
+-- Track/                     - Request tracking
+-- ExtensionManagement/       - Extension lifecycle
+-- FileSystem/                - File system operations
+-- Workspace/                 - Workspace management
+-- LandFixTier.rs             - Runtime tier banner
+-- Library.rs                 - Library root
```

---

## ApplicationState 📦

The central state container managed by `Tauri`:

```rust
pub struct AppState {
    configuration: RwLock<ConfigurationMap>,
    extensions: RwLock<ExtensionRegistry>,
    workspaces: RwLock<WorkspaceManager>,
    // ... additional state domains
}
```

| State Domain   | Access Pattern                      | Persistence              |
| -------------- | ----------------------------------- | ------------------------ |
| Configuration  | `RwLock<HashMap>`                   | `settings.json` on disk  |
| Extensions     | `RwLock<Vec<Manifest>>`             | Scan on startup          |
| Workspaces     | `RwLock<Vec<Workspace>>`            | Window state on shutdown |
| Active editors | `RwLock<HashMap<URI, EditorState>>` | Transient                |

- State is accessed through `Tauri`'s `State<AppState>` managed type
- Available in every command handler

---

## Environment and Providers 🧩

`MountainEnvironment` implements every trait from [`Common`](https://github.com/CodeEditorLand/Common). Each capability has
a dedicated Provider:

| Provider                     | Common Trait                 | Implementation                                                   |
| ---------------------------- | ---------------------------- | ---------------------------------------------------------------- |
| `FileSystemProvider`         | `FileSystem`                 | tokio::fs native operations                                      |
| `ConfigurationProvider`      | `Configuration`              | JSON file read/write with merge                                  |
| `TerminalProvider`           | `Terminal`                   | portable-pty PTY management                                      |
| `UserInterfaceProvider`      | `UserInterface`              | tauri-plugin-dialog                                              |
| `CommandProvider`            | `CommandExecutor`            | Command registry + dispatch                                      |
| `DocumentProvider`           | `Document`                   | Text model management                                            |
| `ExtensionManagementService` | `ExtensionManagementService` | VSIX install + manifest scan                                     |
| `SearchProvider`             | `Search`                     | ripgrep-based search                                             |
| `SecretProvider`             | `Secret`                     | OS keyring (keyring crate)                                       |
| `StorageProvider`            | `Storage`                    | JSON file key-value                                              |
| `WorkspaceProvider`          | `Workspace`                  | Folder management                                                |
| `IPCProvider`                | `IPC`                        | gRPC proxy to [Cocoon](https://github.com/CodeEditorLand/Cocoon) |

### Provider Registration 📝

```rust
impl MountainEnvironment {
    pub fn new(app_state: AppState) -> Self {
        Self {
            file_system: Arc::new(FileSystemProvider::new(app_state.clone())),
            configuration: Arc::new(ConfigurationProvider::new(app_state.clone())),
            terminal: Arc::new(TerminalProvider::new()),
            // ... all 24+ providers
        }
    }
}
```

---

## Tauri Command System ⌨️

[`Mountain`](https://github.com/CodeEditorLand/Mountain) registers `Tauri` commands as typed `Rust` handlers:

```rust
#[tauri::command]
async fn read_file(
    path: String,
    state: State<'_, AppState>,
) -> Result<Vec<u8>, String> {
    let fs = state.file_system();
    fs.read_file(Path::new(&path))
        .await
        .map_err(|e| e.to_string())
}
```

### Registered Command Categories

| Category      | Example Commands                                 | Handler                    |
| ------------- | ------------------------------------------------ | -------------------------- |
| File System   | read_file, write_file, stat, readdir             | FileSystemProvider         |
| Configuration | get_configuration, set_configuration             | ConfigurationProvider      |
| Terminal      | create_terminal, write_terminal, resize_terminal | TerminalProvider           |
| Dialog        | open_dialog, save_dialog, show_message           | UserInterfaceProvider      |
| Clipboard     | get_clipboard, set_clipboard                     | Clipboard                  |
| Extension     | install_extension, list_extensions               | ExtensionManagementService |
| Search        | search_files, search_text                        | SearchProvider             |
| Window        | set_window_size, focus_window                    | Window management          |
| Lifecycle     | quit, restart                                    | Process management         |

---

## gRPC Service (Vine) 🌐

[`Mountain`](https://github.com/CodeEditorLand/Mountain) hosts the [`Vine`](https://github.com/CodeEditorLand/Vine) `gRPC` server for [`Cocoon`](https://github.com/CodeEditorLand/Cocoon) and [`Air`](https://github.com/CodeEditorLand/Air) communication.

### Server Configuration ⚙️

```rust
// Server listens on NetworkMountainPort (default: 50051)
let addr = format!("127.0.0.1:{}", config.network_mountain_port)
    .parse()
    .expect("Invalid gRPC address");

Server::builder()
    .add_service(ExtensionHostServer::new(service_impl))
    .serve(addr)
    .await?;
```

> [!NOTE]
> `Mountain`'s `Vine` server listens on `50051` by default; `Air`'s `AirService` server listens on `50053`, in its own process. The two ports are configured independently.

### Service Handlers 📋

| Service       | RPC                | Handler Module                                                                                                                                      |
| ------------- | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| ExtensionHost | Initialize         | [`ProcessManagement/InitializationData.rs`](https://github.com/CodeEditorLand/Mountain/tree/Current/Source/ProcessManagement/InitializationData.rs) |
| ExtensionHost | ExecuteCommand     | `RPC/CocoonService/Command/`                                                                                                                        |
| ExtensionHost | ProvideHover       | `RPC/CocoonService/Provider/`                                                                                                                       |
| ExtensionHost | CreateWebviewPanel | `RPC/CocoonService/Window/`                                                                                                                         |
| ExtensionHost | HealthCheck        | `Vine/Server/`                                                                                                                                      |

---

## Process Management ⚙️

### Cocoon Management 🔄

The `CocoonManagement` module handles the [`Cocoon`](https://github.com/CodeEditorLand/Cocoon) sidecar lifecycle:

1. **Environment construction**: Sets `PATH`, `VSCODE_PARENT_PID`, tier env vars
2. **Process spawn**: `std::process::Command` spawns `node bootstrap-fork.js`
3. **Health monitoring**: `gRPC` heartbeat (5s interval, 3 miss timeout)
4. **Crash recovery**: Up to 3 automatic restarts with exponential backoff
5. **Graceful shutdown**: `SIGTERM`, 5s timeout, `SIGKILL` on timeout

### Air Management 🔄

The `AirManagement` module handles [`Air`](https://github.com/CodeEditorLand/Air) sidecar lifecycle:

1. **Process spawn**: Spawns [`Air`](https://github.com/CodeEditorLand/Air) binary with configured data directory
2. **gRPC connection**: Connects to `Air` on port 50053
3. **Service registration**: `Air` reports available services (updater, indexer,
   etc.)
4. **Health monitoring**: Bidirectional heartbeat
5. **Coordination**: [`Mountain`](https://github.com/CodeEditorLand/Mountain) dispatches background work via `PerformAction`

---

## IPC and Event System 📡

[`Mountain`](https://github.com/CodeEditorLand/Mountain) pushes events to [`Wind`](https://github.com/CodeEditorLand/Wind)/[`Sky`](https://github.com/CodeEditorLand/Sky) via `Tauri`'s event system:

```rust
// Emit configuration change event
app_handle.emit("configuration-changed", serde_json::json!({
    "keys": ["editor.fontSize", "workbench.colorTheme"]
})).ok();
```

### Event Catalog

| Event                   | Payload                          | Trigger              |
| ----------------------- | -------------------------------- | -------------------- |
| `configuration-changed` | `{ keys: string[] }`             | Configuration save   |
| `extension-activated`   | `{ id: string }`                 | Extension activation |
| `terminal-data`         | `{ id: number, data: string }`   | PTY output           |
| `file-changed`          | `{ path: string, type: string }` | File watcher         |
| `theme-changed`         | `{ theme: string }`              | Theme switch         |
| `window-state-changed`  | `{ state: string }`              | Window resize/move   |

---

## Cache System 💾

`Mountain` implements two caching subsystems:

| Cache            | Purpose                     | Implementation                        |
| ---------------- | --------------------------- | ------------------------------------- |
| `AssetMemoryMap` | Asset file mmap caching     | Memory-mapped files with LRU eviction |
| `PathCanon`      | Path canonicalization cache | LRU cache of `realpath()` results     |

---

## Extension Management 🧩

| Operation | Implementation                                             |
| --------- | ---------------------------------------------------------- |
| Scan      | Walk extension directories, parse `package.json` manifests |
| Install   | VSIX extraction to extension directory                     |
| Uninstall | Remove extension directory                                 |
| List      | Read extension registry from `AppState`                    |

---

## Related Documentation 📚

- [Common](https://github.com/CodeEditorLand/Common/tree/Current/Documentation/GitHub/Architecture.md) -
  Abstract trait definitions
- [Echo](https://github.com/CodeEditorLand/Echo/tree/Current/Documentation/GitHub/Architecture.md) -
  Task scheduler integration
- [Mist](https://github.com/CodeEditorLand/Mist/tree/Current/Documentation/GitHub/Architecture.md) -
  DNS isolation
- [Air](https://github.com/CodeEditorLand/Air/tree/Current/Documentation/GitHub/Architecture.md) -
  Background daemon
- [Vine](https://github.com/CodeEditorLand/Vine/tree/Current/Documentation/GitHub/Architecture.md) -
  `gRPC` protocol definitions
- [BuildPipeline](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/BuildPipeline.md) -
  Build pipeline
- [InterComponentProtocol](https://github.com/CodeEditorLand/Land/tree/Current/Documentation/GitHub/InterComponentProtocol.md) -
  Protocol specification
- [Reactor](/Doc/reactor) - Reactor/Proactor gates, flavor and verification
- [ReactorBuild](/Doc/reactor-build) - Build profiles, caches and Rest's single-parse lane
- [Mountain deep dive](/Doc/deep-dive-mountain) - Concrete execution layer and conformance limits

<a id="see-also"></a>

- [🟠 Low-Level Shim](/Doc/low-level-shim) - Engine-level prototype hooks
- [🔵 Coverage / Telemetry](/Doc/coverage) - Application-level service routing

---

**Project Maintainers:** Source Open
([Source/Open@Editor.Land](mailto:Source/Open@Editor.Land)) |
[GitHub Repository](https://github.com/CodeEditorLand/Mountain) |
[Report an Issue](https://github.com/CodeEditorLand/Mountain/issues)
